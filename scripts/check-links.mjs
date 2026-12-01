// Checks every internal link in dist/ points at a built page or file. Run after `npm run build`.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const files = [];
const walk = (d) => readdirSync(d).forEach((f) => { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && files.push(p); });
walk(dist);

const ignore = (href) => /^(https?:|mailto:|tel:|#|javascript:)/.test(href) || href.startsWith('/go/') || href.startsWith('/pagefind/');
let broken = 0;
for (const file of files) {
  if (file.includes('/demo/')) continue;
  const html = readFileSync(file, 'utf8');
  for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
    if (ignore(href)) continue;
    const path = href.split('#')[0].split('?')[0];
    if (!path.startsWith('/')) continue;
    const target = join(dist, path);
    const ok = existsSync(target) && (statSync(target).isFile() || existsSync(join(target, 'index.html')));
    if (!ok) { broken++; console.log(`${file.replace(dist, '/')} -> ${href}`); }
  }
}
console.log(broken ? `\n${broken} broken internal link(s) in ${files.length} pages` : `No broken internal links in ${files.length} pages`);
process.exit(broken ? 1 : 0);
