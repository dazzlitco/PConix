// SEO audit over dist/: metadata, headings, images, schema, internal links.
// Usage: node scripts/seo-audit.mjs  (after npm run build). Exits 1 on errors.
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = 'dist';
const SITE = 'https://pconix.com';
const files = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) { if (!['pagefind', '_astro'].includes(f)) walk(p); }
    else if (f === 'index.html' || f === '404.html') files.push(p);
  }
})(DIST);

const pathOf = (f) => '/' + relative(DIST, f).replace(/index\.html$/, '').replace(/\\/g, '/');
const attr = (tag, name) => (tag.match(new RegExp(`\\s${name}="([^"]*)"`)) || [])[1];
const decode = (s) => s?.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const strip = (s) => decode(s.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();

const errors = [], warns = [];
const err = (p, m) => errors.push(`${p}: ${m}`);
const warn = (p, m) => warns.push(`${p}: ${m}`);
const titles = new Map(), descs = new Map(), inbound = new Map(), outCount = new Map();
const pages = files.map((f) => ({ f, p: pathOf(f), html: readFileSync(f, 'utf8') }));
const isIndexable = (html) => !/<meta name="robots" content="[^"]*noindex/.test(html);

for (const { p, html } of pages) {
  if (p === '/404.html') continue;
  const idx = isIndexable(html);
  const title = decode((html.match(/<title>([^<]*)<\/title>/) || [])[1]);
  const desc = decode(attr((html.match(/<meta name="description"[^>]*>/) || [''])[0], 'content'));
  const canon = attr((html.match(/<link rel="canonical"[^>]*>/) || [''])[0], 'href');
  if (!title) err(p, 'missing <title>');
  else {
    if (title.length > 60) warn(p, `title ${title.length} chars: "${title}"`);
    if (title.length < 25) warn(p, `title short (${title.length}): "${title}"`);
    if (idx) titles.set(title, [...(titles.get(title) || []), p]);
  }
  if (!desc) err(p, 'missing meta description');
  else {
    if (desc.length > 160) warn(p, `description ${desc.length} chars`);
    if (desc.length < 70) warn(p, `description short (${desc.length})`);
    if (idx) descs.set(desc, [...(descs.get(desc) || []), p]);
  }
  if (idx) {
    if (!canon) err(p, 'missing canonical');
    else if (canon !== SITE + p) err(p, `canonical ${canon} ≠ ${SITE + p}`);
  }
  for (const k of ['og:title', 'og:description', 'og:image', 'og:url']) if (!html.includes(`property="${k}"`)) warn(p, `missing ${k}`);
  const ogImg = attr((html.match(/<meta property="og:image"[^>]*>/) || [''])[0], 'content');
  if (ogImg && ogImg.startsWith(SITE) && !existsSync(join(DIST, ogImg.slice(SITE.length)))) err(p, `og:image file missing: ${ogImg}`);
  if (!/<html[^>]*lang="/.test(html)) err(p, 'missing <html lang>');
  if (!html.includes('name="viewport"')) err(p, 'missing viewport');

  const h1s = html.match(/<h1[\s>]/g) || [];
  if (h1s.length !== 1) err(p, `${h1s.length} H1 tags`);
  const levels = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]);
  for (let i = 1; i < levels.length; i++) if (levels[i] > levels[i - 1] + 1) { warn(p, `heading jumps h${levels[i - 1]} → h${levels[i]}`); break; }

  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    const t = m[0];
    if (!/\salt="/.test(t)) err(p, `img without alt: ${t.slice(0, 80)}`);
    if (!attr(t, 'width') || !attr(t, 'height')) warn(p, `img without width/height: ${attr(t, 'src')}`);
    const src = attr(t, 'src');
    if (src?.startsWith('/') && !existsSync(join(DIST, src))) err(p, `img missing: ${src}`);
  }
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch { err(p, 'invalid JSON-LD'); }
  }
  for (const m of html.matchAll(/<a\b[^>]*>/g)) {
    const t = m[0], href = attr(t, 'href');
    if (!href) continue;
    if (/target="_blank"/.test(t) && !/rel="[^"]*noopener/.test(t)) warn(p, `target=_blank without noopener: ${href}`);
    if (!href.startsWith('/') || href.startsWith('//')) continue;
    const clean = href.split('#')[0].split('?')[0];
    if (!clean || clean === p) continue;
    inbound.set(clean, new Set([...(inbound.get(clean) || []), p]));
    outCount.set(p, (outCount.get(p) || 0) + 1);
  }
  for (const m of html.matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/g)) {
    const text = strip(m[1]);
    if (!text && !/aria-label="/.test(m[0]) && !/<img[^>]*alt="[^"]+"/.test(m[1])) warn(p, `link with no text: ${attr(m[0], 'href')}`);
    if (/^(click here|here|read more|more)$/i.test(text)) warn(p, `vague link text "${text}"`);
  }
}
for (const [t, ps] of titles) if (ps.length > 1) err(ps.join(', '), `duplicate title "${t}"`);
for (const [d, ps] of descs) if (ps.length > 1) err(ps.join(', '), `duplicate description "${d.slice(0, 60)}…"`);

// Inbound links from pages other than header/footer: count distinct linking pages.
const linkReport = pages
  .filter(({ p, html }) => p !== '/404.html' && isIndexable(html))
  .map(({ p }) => ({ p, in: (inbound.get(p) || new Set()).size, out: outCount.get(p) || 0 }))
  .sort((a, b) => a.in - b.in);

console.log(`\n${pages.length} pages · ${errors.length} errors · ${warns.length} warnings\n`);
if (errors.length) console.log('ERRORS\n' + errors.map((e) => '  ' + e).join('\n'));
if (warns.length) console.log('\nWARNINGS\n' + warns.map((w) => '  ' + w).join('\n'));
console.log('\nLEAST-LINKED PAGES (distinct pages linking in)\n' + linkReport.slice(0, 15).map((r) => `  ${String(r.in).padStart(3)}  ${r.p}`).join('\n'));
process.exit(errors.length ? 1 : 0);
