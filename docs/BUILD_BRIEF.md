# PConix Build Brief

The technical spec for building pconix.com. Read this first, then `DEVELOPMENT_PLAN.md` for keywords and page priorities, then the files in `templates/` for the look.

If this brief and another file disagree, this brief wins. If something is not covered, ask before guessing.

---

## 1. What you are building

A fast static website of free PC tools (calculators, testers, data tables) plus buying guides for mini PCs, home servers and local AI. It earns money from display ads and affiliate links.

- **Domain:** pconix.com (currently an old WordPress site that this build replaces)
- **Owner:** Anjam Javed
- **Launch scope:** 55 pages (full list in `DEVELOPMENT_PLAN.md`, sections "First 40 pages" and "Hubs, data and core pages")
- **Not in scope:** user accounts, comments, a CMS, a database, server code

## 2. Stack

| Layer | Use |
| --- | --- |
| Framework | Astro 7 + TypeScript, static output (Node 22.23.4+, pinned in `.nvmrc`) |
| Interactivity | Astro islands with plain TypeScript or Preact, only on tool pages |
| Content | Markdown/MDX in Astro content collections (`src/content/`), defined in `src/content.config.ts` |
| Data | JSON files in `src/data/`, validated with Zod schemas |
| Styling | Plain CSS with the design tokens in section 4 (Tailwind allowed if tokens are mapped 1:1) |
| Search | Pagefind |
| Hosting | Cloudflare Pages, deployed from the GitHub repo's `main` branch |
| Redirects | `public/_redirects` |

No jQuery, no UI kits, no WordPress. Keep JavaScript off every page that does not need it.

## 3. Repository layout

```
/
├── RECORD_REGISTER.md        project log (append every session)
├── STATUS.md                 current state (rewrite every session)
├── docs/                     this brief, the plan, the HTML templates
├── public/
│   ├── _redirects
│   ├── robots.txt
│   └── images/
├── src/
│   ├── styles/tokens.css     design tokens (section 4)
│   ├── styles/global.css
│   ├── layouts/              BaseLayout, HomeLayout, HubLayout, ToolLayout, GuideLayout, DataLayout
│   ├── components/           Header, Footer, Breadcrumbs, AuthorBox, AdSlot, AffiliateButton,
│   │                         ProductCard, QuickPicks, CompareTable, FaqList, Toc, ToolCallout,
│   │                         RelatedLinks, DisclosureNote, TierBadge, Chip
│   ├── tools/                one folder per tool: logic.ts (pure functions) + Widget (island)
│   ├── content/
│   │   ├── guides/           .mdx guides, comparisons, buying guides, reviews
│   │   ├── hubs/             .mdx hub overviews
│   │   └── pages/            trust pages
│   ├── data/                 games.json, psus.json, gpus.json, benchmarks.json, minipcs.json, llm-models.json, game-requirements.json
│   └── pages/                routes (section 6)
└── tests/                    unit tests for every tools/*/logic.ts
```

## 4. Design system

Match the five files in `templates/` (home, hub, tool, guide, data). They are the approved layouts. Text in `[BRACKETS]` is placeholder content to replace with real content, never to ship.

```css
:root {
  --color-primary: #B81B47;        /* buttons, links, active states */
  --color-primary-hover: #921539;
  --color-primary-on-dark: #F27499;
  --color-primary-tint: #FBE8EE;   /* selected chip background */
  --color-text: #111418;
  --color-text-muted: #535A64;
  --color-text-body: #2B3038;
  --color-bg: #F5F6F8;
  --color-surface: #FFFFFF;
  --color-border: #DDE1E6;
  --color-border-strong: #B8BFC8;
  --color-dark: #111418;           /* dark panels */
  --color-footer: #000000;
  --font-heading: 'Poppins', sans-serif;               /* 500–700 */
  --font-body: 'Source Sans 3', 'Source Sans Pro', system-ui, sans-serif;
  --font-mono: 'IBM Plex Mono', monospace;             /* numbers, results, data */
  --radius-sm: 8px; --radius-md: 12px; --radius-lg: 16px;
  --max-width: 1200px;
}
```

- The three fonts are self-hosted through the `@fontsource` npm packages, imported in `BaseLayout.astro` (no calls to Google's servers).
- Logo: text wordmark "PConix" in Poppins 700 with a crimson bar, until the owner supplies a logo file.
- Menu: Tools · Mini PC & Homelab · Local AI · Data · Search.
- Touch targets at least 44px. Text contrast at least 4.5:1.
- Every layout must work at 360px width with no sideways scrolling.

**Known template issue:** in `templates/home.html` the Mini PC hub title block sits inside the home hero. This came from a canvas edit and is waiting for the owner's decision. Until told otherwise, build the home page without that block and keep it at the top of the Mini PC hub.

## 5. Layouts → templates

| Layout | Template | Used by |
| --- | --- | --- |
| HomeLayout | `home.html` | Home |
| HubLayout | `hub.html` | 4 hubs |
| ToolLayout | `tool.html` | 12 tools, 5 sens pair pages |
| GuideLayout | `guide.html` | guides, comparisons, buying guides, reviews, trust pages (without product parts) |
| DataLayout | `data.html` | PSU tier list and 4 data pages |

## 6. Routes

Flat, lowercase, hyphenated, trailing slash. No dates in URLs.

```
/                                   home
/tools/                             hub
/tools/<tool-slug>/                 tool pages
/tools/sens-converter/<a>-to-<b>/   generated from games.json (only listed pairs)
/mini-pc/                           hub
/mini-pc/<slug>/                    guides; reviews at /mini-pc/reviews/<model>/
/local-ai/                          hub
/local-ai/<slug>/
/data/                              hub
/data/<dataset-slug>/
/about/ /methodology/ /author/anjam-javed/ /affiliate-disclosure/ /privacy/ /contact/
/go/<product>/                      affiliate redirects via _redirects (302)
```

## 7. Content collection frontmatter

```yaml
title: "Ollama vs LM Studio: Which Local AI App Should You Use?"
description: "155 characters max, includes the target keyword."
keyword: "ollama vs lm studio"
hub: "local-ai"             # tools | mini-pc | local-ai | data
type: "comparison"          # guide | comparison | buying-guide | review | hub | trust
published: 2026-12-01
updated: 2026-12-01
author: "anjam-javed"
tested: false               # true only if the product was used hands-on
related: ["local-ai/how-much-vram", "tools/llm-vram-calculator"]
faq:
  - q: "..."
    a: "..."
```

## 8. Data files

Every record carries a `source` URL and a `checked` date. No value is invented. If a value cannot be sourced, leave the record out.

```ts
// games.json — powers the sens converter, eDPI calculator and pair pages
{ id: "valorant", name: "Valorant", yaw: 0.07, sensType: "linear", source: "https://...", checked: "2026-12-01" }
// psus.json — PSU tier list (D-019: tier is derived by src/tools/psu-tier-list/logic.ts, never stored)
{ id, brand, model, wattage: 850, formFactor: "ATX"|"SFX"|"SFX-L", avgEfficiency115, holdUpMs,
  pwrOkHoldUpMs, ripple12vMv, atx31Excursion: true, reportId?, reportDate, source: "<Cybenetics report URL>", checked }
// gpus.json — VRAM calculator, GPU guides, GPU AI specs page
{ id, name, vendor, vramGB, memoryBandwidthGBs, tdpW, source, checked }
// benchmarks.json — FPS calculator, bottleneck calculator, Can my PC run it
{ gpu, cpu, game, resolution: "1080p"|"1440p"|"4k", preset, avgFps, source, checked }
// minipcs.json — mini PC guides, database, reviews
{ id, brand, model, cpu, maxRamGB, driveSlots, lan: ["2.5GbE"], idleW, idleWSource, priceUSD, priceChecked, source, checked }
// game-requirements.json — Can my PC run it (D-022): per game min/rec { cpu, ramGB, gpuText, gpus[], storageGB }, Steam store page as source
// llm-models.json — VRAM calculator, LLM model sizes page
{ id, name, paramsB, contextK, license, source, checked }
```

The FPS calculator, bottleneck calculator and Can my PC run it share `benchmarks.json`. Build and source that dataset before any of the three.

## 9. Tool logic

Put each formula in `src/tools/<tool>/logic.ts` as a pure function with unit tests. Show the formula and worked example on the page.

| Tool | Formula |
| --- | --- |
| Sens converter | `newSens = oldSens × yaw(from) ÷ yaw(to)`. Only for games with linear sensitivity; games with non-linear or percentage scales (Fortnite, Roblox) need their own verified conversion, sourced before publishing |
| cm/360 | `360 ÷ (dpi × sens × yaw) × 2.54` |
| eDPI | `dpi × sens` |
| PPI | `√(widthPx² + heightPx²) ÷ diagonalInches` |
| RAID / ZFS usable capacity | RAID 0: n×s · RAID 1: s · RAID 5 / RAIDZ1: (n−1)×s · RAID 6 / RAIDZ2: (n−2)×s · RAIDZ3: (n−3)×s · RAID 10: n×s÷2 (n = drives, s = smallest drive) |
| Power cost | `watts × hoursPerDay × 365 ÷ 1000 × pricePerKWh` |
| LLM VRAM (estimate) | `paramsB × bitsPerWeight ÷ 8` GB for weights, plus KV cache for the chosen context, plus runtime overhead. Document the exact method and its sources on the Methodology page and label results as estimates |
| FPS / bottleneck | Look up `benchmarks.json`. Never use a made-up "bottleneck percentage" formula |

The template converter in `templates/tool.html` uses Valorant 0.07, CS2 0.022, Apex 0.022 and Overwatch 2 0.0066. Verify each against a cited source before shipping.

## 10. SEO requirements (every page)

- One target keyword (from the plan) in the title tag, H1, URL and first paragraph
- Unique meta description, canonical URL, Open Graph and Twitter tags, OG image
- JSON-LD: `WebApplication` on tools, `Article` on guides, `BreadcrumbList` everywhere, `FAQPage` where an FAQ exists. `Review` schema only when `tested: true`
- XML sitemap (`@astrojs/sitemap`), `robots.txt`
- Internal links: every tool links to at least one guide, every guide links to at least one tool, every page links to its hub
- Author box and "Updated" date on every guide
- Core Web Vitals green: LCP under 2.5s, CLS under 0.1, no layout shift from ad slots (reserve their height)

## 11. Ads and affiliate rules

- Ad slots: below the tool, never inside it; in-content and sidebar on guides. Use the `AdSlot` component with reserved height. Leave the ad code empty until AdSense is approved
- Affiliate links: always `/go/<product>/` (defined in `_redirects`), with `rel="sponsored nofollow"`
- A disclosure line above the first affiliate link on every page that has one, plus the `/affiliate-disclosure/` page
- Footer: "As an Amazon Associate, PConix earns from qualifying purchases."

## 12. Content rules

- Never invent prices, specs, benchmark numbers, test results, quotes or reviews. Use `[PLACEHOLDER]` and list what is missing
- Never write "we tested" unless `tested: true` and the owner confirms it
- Cite a source for every number
- Plain, direct English. Answer the question in the first two sentences
- Tool pages: 600–1,000 words below the tool (how it works, data source, examples, FAQ). Hubs: 800–1,500 words

## 13. Redirects from the old site

Get the old URL list from the owner (Search Console export). 301 URLs with backlinks to the closest new page; send the rest to 410 Gone. Old URLs include `/category/all-products/gaming-laptops/`, `/category/reviews/`, `/blog/` and product posts.

## 14. Records (every session, no exceptions)

At the end of every working session:

1. Add an entry at the top of the log in `RECORD_REGISTER.md` using its template. Next session ID follows the last one (R-007 after R-006). Never edit past entries.
2. Add any new decisions to the decision log with the next `D-###` ID.
3. Rewrite `STATUS.md` so it shows the current state, what is waiting and what is next.
4. Commit both files with the code changes and push to GitHub.

## 15. Git

- Repo URL will be provided by the owner. Work on short-lived branches, merge to `main` when the build passes
- Commit messages: `type: summary` (feat, fix, content, data, docs, chore)
- Never commit secrets, API keys or `.env` files
- `main` must always build (`npm run build` passes, tests pass)

## 16. Pre-launch guards

- `SITE.noindex` in `src/lib/site.ts` is `true` until launch, so no page can be indexed early. Set it to `false` in the launch session.
- `src/pages/demo/` holds layout review pages (noindex, excluded from the sitemap). Delete the folder before launch.

## 17. Definition of done for each page

- [ ] Matches its template at 360px, 768px and 1280px
- [ ] Builds with no errors or warnings
- [ ] No `[PLACEHOLDER]` text left, or each one listed in STATUS.md as waiting on the owner
- [ ] SEO checklist (section 10) passes
- [ ] Tool logic has unit tests that pass
- [ ] Lighthouse: Performance 90+, Accessibility 95+, SEO 100
- [ ] Records updated (section 14)
