# PConix Development Plan

Nov 4, 2026 · Anjam Javed

PConix relaunches as a PC tools site with two money pillars, Local AI and Mini PC/Homelab. Fresh Semrush US data confirms the plan, with four changes noted below.

## Verdict

The plan holds: tool keywords bring the volume and have weak competition, and the two money pillars have low-difficulty long-tails. Four changes came out of the data.

1. **Drop the PSU calculator as a lead tool.** "psu calculator" has 40,500 searches, but Newegg, Seasonic, be quiet!, Cooler Master and Corsair own the top 5. Build the **PSU tier list** instead: 12,100 searches, difficulty 26, and the top 10 is forums, GitHub and one small tool site.
2. **The sensitivity converter is bigger than expected.** "sens converter" has 33,100 searches. Game-to-game pages are an easy programmatic win, for example "0.1 roblox sens to valorant" (2,400, KD 11) and "cs2 to valorant sens" (1,300, KD 20).
3. **Local AI demand is in software terms, not hardware terms.** "llm vram calculator" has only 170 searches and "best gpu for local llm" 140. Real demand is "ollama vs lm studio" (1,900, KD 30), "install local llm on windows" (1,300, KD 36) and "best local llm for coding" (880, KD 36). The pillar becomes Local AI (software and hardware). The VRAM calculator stays as a conversion tool, not a traffic tool.
4. **Affiliate commissions are low (2 to 2.5%).** Revenue depends on high order values (mini PCs, GPUs) and on ad income from tool traffic. Both are needed; neither works alone.

Semrush volumes lag for brand-new AI terms, so treat Local AI numbers as a floor.

## Demand validation

All four clusters have enough low-difficulty demand to start; Tools carries the volume, Mini PC and Local AI carry the money. Figures are US monthly searches and Semrush Keyword Difficulty (KD, 0–100).

| Cluster | Strongest keywords (searches / KD) | Who ranks now | Role | Verdict |
| --- | --- | --- | --- | --- |
| Tools and data | sens converter 33,100 / 47 · bottleneck calculator 27,100 / 50 · psu tier list 12,100 / 26 · fps calculator 12,100 / 19 · can my pc run it 12,100 / 38 · raid calculator 9,900 / 41 · dead pixel test 8,100 / 26 · edpi calculator 3,600 / 19 | Single-tool sites, Reddit, forums, GitHub. One fps calculator result is a synonym-checker site | Traffic, links, ad income | Build first |
| Sensitivity pairs (programmatic) | 0.1 roblox sens to valorant 2,400 / 11 · aimlabs sens converter 2,400 / 24 · valorant to cs2 sens 1,600 / 25 · cs2 to valorant sens 1,300 / 20 · fortnite to valorant sens 720 / 14 | Specialist tool sites (mouse-sensitivity.com, KovaaK's, aim trainers) | Traffic at scale, one template | Build with the converter |
| Mini PC and Homelab | Minisforum 22,200 · GEEKOM 9,900 · GMKtec 8,100 · jellyfin vs plex 5,400 / 27 · minisforum ms-01 3,600 / 39 · n150 mini pc 880 / 21 · n100 vs n150 720 / 27 · proxmox vs unraid 260 / 7 · mini pc for plex 140 / 11 | Reddit, forums, Facebook, CPU spec-comparison sites | Affiliate money | Money pillar 1 |
| Local AI | ollama 110,000 / 77 · lm studio 40,500 / 48 · dgx spark 27,100 / 48 · local llm 6,600 / 48 (CPC $4.94) · ollama vs lm studio 1,900 / 30 · install local llm on windows 1,300 / 36 · best local llm for coding 880 / 36 · best gpu for ai 720 / 19 | Reddit, Medium, Substack, small blogs; Corsair and SitePoint on some | Affiliate money, highest ad CPC | Money pillar 2 (software-led) |
| Avoid | psu calculator 40,500 / 54 · keyboard tester 49,500 / 69 · mic test 90,500 / 71 · gpu hierarchy 3,600 / 61 · best gaming pc 27,100 / 50 | Manufacturers, retailers, Tom's Hardware, PC Gamer | — | Skip for now |

Brand-name searches (Minisforum, GEEKOM, Ollama) are mostly navigational. Target their long-tails (reviews, "vs" pages, setup guides), not the brand name itself.

## Site architecture

Four hubs sit one level under the home page, with Tools as the entry point for most visitors.

```
pconix.com/
├── tools/                      (hub)
│   ├── bottleneck-calculator/
│   ├── fps-calculator/
│   ├── sens-converter/
│   │   └── [pair]/             e.g. valorant-to-cs2/
│   ├── edpi-calculator/
│   ├── raid-calculator/
│   ├── llm-vram-calculator/
│   └── dead-pixel-test/ …
├── mini-pc/                    (hub)
│   ├── n150-mini-pc/
│   ├── n100-vs-n150/
│   ├── for-plex/
│   ├── for-home-assistant/
│   ├── jellyfin-vs-plex/
│   ├── proxmox-vs-unraid/
│   └── reviews/[model]/
├── local-ai/                   (hub)
│   ├── ollama-vs-lm-studio/
│   ├── install-on-windows/
│   ├── best-llm-for-coding/
│   ├── how-much-vram/
│   ├── best-gpu-for-ai/
│   ├── ryzen-ai-max-395/
│   └── dgx-spark/
├── data/                       (hub; datasets mirrored on GitHub)
│   ├── psu-tier-list/
│   ├── mini-pc-database/
│   ├── gpu-ai-specs/
│   ├── llm-model-sizes/
│   └── game-sens-values/
└── Footer on every page: about, methodology, author, affiliate-disclosure, privacy, contact
```

Every tool links to its matching guide, and every guide links back to a tool.

- Keep URLs flat: `/hub/page/`, lowercase, hyphens, trailing slash. No dates in URLs, so pages can be refreshed without moving.
- Sensitivity pairs are generated from one data file: `/tools/sens-converter/valorant-to-cs2/` and so on. Publish only pairs with search demand.
- Affiliate links go through `/go/<product>/` redirects, marked `rel="sponsored nofollow"`.
- Old WordPress URLs: 301 the ones with backlinks to the closest new page; return 410 for the rest.

All 55 pages use five layouts: home, hub, tool, buying guide and data table. See the `templates/` folder.

## First 40 pages

These 40 pages target about 160,000 combined US monthly searches, and 27 of them sit at KD 30 or below. Build them in phase order; every keyword below was checked in Semrush on Nov 4, 2026.

| # | Page | Target keyword | Searches | KD | Type | Phase |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | PSU tier list | psu tier list | 12,100 | 26 | Data page | 1 |
| 2 | Sensitivity converter | sens converter | 33,100 | 47 | Tool | 1 |
| 3 | Roblox to Valorant sens | 0.1 roblox sens to valorant | 2,400 | 11 | Programmatic | 1 |
| 4 | Aim Lab sens converter | aimlabs sens converter | 2,400 | 24 | Programmatic | 1 |
| 5 | Valorant to CS2 sens | valorant to cs2 sens | 1,600 | 25 | Programmatic | 1 |
| 6 | CS2 to Valorant sens | cs2 to valorant sens | 1,300 | 20 | Programmatic | 1 |
| 7 | Fortnite to Valorant sens | fortnite to valorant sens | 720 | 14 | Programmatic | 1 |
| 8 | eDPI calculator | edpi calculator | 3,600 | 19 | Tool | 1 |
| 9 | FPS calculator | fps calculator | 12,100 | 19 | Tool | 1 |
| 10 | Bottleneck calculator | bottleneck calculator | 27,100 | 50 | Tool | 1 |
| 11 | Dead pixel test | dead pixel test | 8,100 | 26 | Tool | 1 |
| 12 | Refresh rate test | refresh rate test | 2,400 | 24 | Tool | 1 |
| 13 | Double click test | double click test | 2,900 | 24 | Tool | 1 |
| 14 | Jellyfin vs Plex | jellyfin vs plex | 5,400 | 27 | Comparison | 1 |
| 15 | Ollama vs LM Studio | ollama vs lm studio | 1,900 | 30 | Comparison | 1 |
| 16 | N100 vs N150 | n100 vs n150 | 720 | 27 | Comparison | 1 |
| 17 | Proxmox vs Unraid | proxmox vs unraid | 260 | 7 | Comparison | 1 |
| 18 | RAID calculator | raid calculator | 9,900 | 41 | Tool | 2 |
| 19 | LLM VRAM calculator | llm vram calculator | 170 | 16 | Tool | 2 |
| 20 | How much VRAM do I need | how much vram do i need | 390 | 20 | Guide | 2 |
| 21 | Can my PC run it | can my pc run it | 12,100 | 38 | Tool | 2 |
| 22 | PPI calculator | ppi calculator | 2,900 | 36 | Tool | 2 |
| 23 | PC and mini PC power cost calculator | electricity cost calculator | 3,600 | 37 | Tool | 2 |
| 24 | Install a local LLM on Windows | install local llm on windows | 1,300 | 36 | Guide | 2 |
| 25 | Best local LLM for coding | best local llm for coding | 880 | 36 | Guide | 2 |
| 26 | Best local LLMs | best local llm | 880 | 36 | Guide | 2 |
| 27 | Best open-source LLMs to run locally | best open source llms for local running | 1,900 | 41 | Guide | 2 |
| 28 | Best GPU for AI | best gpu for ai | 720 | 19 | Buying guide | 2 |
| 29 | Best budget GPU for AI | best budget gpu for ai | 90 | 4 | Buying guide | 2 |
| 30 | N150 mini PC guide | n150 mini pc | 880 | 21 | Buying guide | 2 |
| 31 | Best mini PC for Home Assistant | best mini pc for home assistant | 210 | 17 | Buying guide | 2 |
| 32 | Mini PC for Plex | mini pc for plex | 140 | 11 | Buying guide | 2 |
| 33 | Mini PC for a Jellyfin server | mini pc for jellyfin server | 210 | 9 | Buying guide | 2 |
| 34 | Best mini PC for a home server | mini pc home server | 390 | 32 | Buying guide | 2 |
| 35 | Mini PC for emulation | mini pc for emulation | 260 | 19 | Buying guide | 2 |
| 36 | Proxmox hardware requirements | proxmox hardware requirements | 210 | 17 | Guide | 2 |
| 37 | Ryzen AI Max+ 395 for local AI | ryzen ai max 395 | 1,600 | 33 | Guide | 3 |
| 38 | Minisforum MS-01 review | minisforum ms-01 | 3,600 | 39 | Review | 3 |
| 39 | Homelab ideas | homelab ideas | 210 | 7 | Guide | 3 |
| 40 | TrueNAS hardware guide | truenas hardware | 170 | 15 | Guide | 3 |

Each page also targets its close variants. For example, the bottleneck calculator page also ranks for "pc bottleneck calculator" (3,600, KD 30) and "cpu bottleneck calculator" (1,300, KD 34). The keyword for #27 includes a year in most searches, so refresh its title every January.

## Batch 4 (pages 56–80)

The next 25 pages, chosen from Semrush data checked on 2026-12-04, are in [PLAN_BATCH_4.md](PLAN_BATCH_4.md).

## Hubs, data and core pages (41–55)

The full launch site is 55 pages: the 40 above, 4 hubs, 4 data pages, the home page and 6 trust pages. Hubs are the pillar pages; the data pages earn links and power the tools, not search traffic.

| # | Page | Target keyword | Searches | KD | Role | Phase |
| --- | --- | --- | --- | --- | --- | --- |
| 41 | Mini PC and Homelab hub (/mini-pc/) | homelab | 6,600 | 26 | Pillar | 1 |
| 42 | Local AI hub (/local-ai/) | local ai | 2,900 | 40 | Pillar | 1 |
| 43 | Tools hub (/tools/) | pc tools | 320 | 44 | Pillar, tool index | 1 |
| 44 | Data hub (/data/) | — | — | — | Index of datasets, GitHub links | 2 |
| 45 | GPU AI specs table | gpu specs | 320 | 37 | Data page, feeds VRAM calculator and GPU guides | 2 |
| 46 | Mini PC database | mini pc specs | 20 | — | Data page, feeds mini PC guides and reviews | 2 |
| 47 | LLM model sizes | llm model sizes | 30 | — | Data page, feeds VRAM calculator | 2 |
| 48 | Game sensitivity values | — | — | — | Data page, feeds sens converter | 2 |
| 49 | Home | pconix | — | — | Entry point to the hubs | 0 |
| 50–55 | About, Methodology, Author, Affiliate disclosure, Privacy, Contact | — | — | — | Trust pages, needed for AdSense | 0 |

What every hub page carries:

- 800–1,500 words of overview that answers the hub keyword, for example what a homelab is and what hardware it needs
- A "Start here" path of 3–5 pages in reading order
- A grid of every tool and guide in the hub, grouped by intent (learn, compare, buy)
- One summary table of top picks with affiliate links, updated monthly
- Links to the two other money hubs where topics overlap, such as mini PCs for local AI

"mini pc" (49,500 searches, KD 74) is the long-term target for the Mini PC hub once the site has authority. Start with "homelab". The local AI hub also targets "local ai models" (1,300, KD 40).

## Tool specs

Every tool runs fully in the browser from a JSON data file, so it loads fast, costs nothing to host and can be checked against a cited source. Each tool page carries 600–1,000 words: how it works, the data source with an update date, worked examples, an FAQ and links to the matching guide.

| Tool | What the user gets | Data behind it | Links to |
| --- | --- | --- | --- |
| PSU tier list | Sortable, filterable table of power supply models by tier, wattage, efficiency and platform | Compiled from published reviews and community tier lists, each entry cited | Bottleneck and FPS calculators, GPU guides |
| Sensitivity converter + pair pages | Convert sens between games, with cm/360 and eDPI shown | Yaw value per game (degrees per count) | eDPI calculator, mouse guides |
| eDPI calculator | DPI × in-game sens, compared with pro averages per game | DPI and sens inputs, pro settings list | Sens converter |
| FPS calculator | Estimated FPS for a CPU + GPU + game + resolution | Benchmark tables per GPU and game, with sources | Bottleneck calculator, GPU guides |
| Bottleneck calculator | Which part limits performance at a given resolution, in plain words | Same benchmark tables as the FPS calculator (no made-up formula) | FPS calculator, upgrade guides |
| Screen tests (dead pixel, refresh rate, double click) | Full-screen color cycles, refresh detection, click timing | None, pure browser code | Monitor and mouse guides |
| RAID calculator | Usable capacity, fault tolerance and rebuild notes per RAID or ZFS level | Formulas per level | TrueNAS, Unraid and NAS guides |
| LLM VRAM calculator | VRAM needed for a model size and quantization, plus GPUs and Macs that fit | Model sizes, quantization bytes per parameter, GPU and Mac memory specs | Best GPU for AI, How much VRAM, Mini PC for AI |
| Can my PC run it | Pass or fail against a game's minimum and recommended specs | Game requirement table, starting with the top 200 PC games | FPS calculator, upgrade guides |
| PPI calculator | Pixel density and viewing-distance guidance | Formula | Monitor guides |
| Power cost calculator | Yearly electricity cost for a PC, mini PC or home server | Wattage presets per device type plus the user's rate | Mini PC and home server guides |

The FPS calculator, bottleneck calculator and Can my PC run it share one benchmark dataset. Build that dataset once, carefully, before any of the three.

## Monetization

Hardware affiliate rates are 2–2.5%, so a sale earns roughly $10–25. Income comes from three layers: display ads on tool traffic, affiliate links on buying guides, and a few higher-rate software programs.

| Program | Rate | Cookie | Use on | Note |
| --- | --- | --- | --- | --- |
| [Amazon Associates](https://affiliate-program.amazon.com/welcome/compensation) | 2.5% (PC and PC components) | 24 hours | All buying guides, GPU and mini PC picks | Default link everywhere; account needs qualifying sales soon after approval |
| [Minisforum](https://store.minisforum.com/en-ca/pages/affiliate) | 2% | Up to 30 days | MS-01 review, home server and AI mini PC guides | Minisforum states an average order of $1,000+ |
| [Beelink](https://ui.awin.com/merchant-profile/34449) | About 2% | 30 days (Awin) | N150, Plex and Home Assistant guides | Also on Webgains and Impact |
| [GEEKOM](https://www.geekompc.com/affiliate-program/) | Set per store | Varies | Mini PC guides | Separate program per regional store |
| [GMKtec](https://www.affilitizer.com/programs/gmktec.com) | Not public | — | Budget mini PC guides | US program on Awin |
| [Newegg](https://geniuslink.com/blog/newegg-affiliate-program/) | Under 1% | 7 days | Only where Amazon is out of stock | Low rate; low priority |
| [RunPod](https://docs.runpod.io/accounts-billing/referrals) | 3–5% in credits; 10% cash after 25 paying referrals | — | "Rent a GPU vs buy one" sections in Local AI guides | Recurring for 6 months per referral |

- **Ads:** apply to AdSense once about 25 pages are live: the 17 Phase 1 pages, the six trust pages and the first Phase 2 pages. Move to a premium ad network once traffic meets its entry requirement.
- **Ad placement:** keep the tool area itself ad-free. Put ads in the explanation text below the tool, so the tool stays fast and usable.
- **Disclosure:** an affiliate disclosure line above the first link on every page with links, plus a full disclosure page.
- **Payouts from Pakistan:** confirm that each program pays to your country and method (bank wire, Payoneer or gift card) before you build pages around it.

## Tech stack and SEO setup

Use Astro on Cloudflare Pages, deployed from GitHub. Tools ship as small interactive islands; everything else is static HTML.

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | Astro + TypeScript | Static HTML by default, JavaScript only where a tool needs it |
| Content | Markdown/MDX files in `src/content/` with typed frontmatter | Every guide is a file in Git, easy to edit and review |
| Data | JSON files in `src/data/`: games, psus, gpus, benchmarks, minipcs, llm-models | One update refreshes every tool, table and page that uses it |
| Programmatic pages | `getStaticPaths` over the data files | Sens pairs, mini PC spec pages and similar are generated at build |
| Styling | Tailwind or plain CSS with design tokens | Fast, consistent, no theme bloat |
| Hosting | Cloudflare Pages + `_redirects` for 301s, 410s and `/go/` links | Free tier, global CDN, simple redirects |
| Search | Pagefind | Static site search, no server |
| Analytics | Google Search Console, Bing Webmaster Tools, Cloudflare Web Analytics | Events on tool use and affiliate clicks |

SEO checklist for every page:

- [ ] One target keyword in the title, H1, URL and first paragraph
- [ ] Unique meta description and Open Graph image
- [ ] Schema: `WebApplication` on tools, `Article` on guides, `BreadcrumbList` everywhere. Add `Review` only for products you actually tested
- [ ] Canonical URL, sitemap entry, internal links to at least one tool and one guide
- [ ] Author box linking to an author page, and a "last updated" date
- [ ] Core Web Vitals in the green: compressed images, no layout shift from ads

Trust pages (About, Methodology, Author, Affiliate disclosure, Privacy, Contact) go live before the AdSense application. The Methodology page explains where each dataset comes from and how often it is updated.

## Roadmap

The build runs in four phases over six months, publishing 2–3 pages a week once setup is done.

| Phase | When | Work | Pages |
| --- | --- | --- | --- |
| 0 · Setup | Weeks 1–2 | Astro repo on GitHub, Cloudflare Pages, trust pages, Search Console and Bing, old URL redirect map, data file schemas | Home + 6 trust pages |
| 1 · Tools | Weeks 3–8 | PSU tier list, sens converter + 5 pairs, eDPI, FPS, bottleneck, 3 screen tests, 4 comparison posts, 3 hubs | Pages 1–17, 41–43 |
| 2 · Pillars | Months 3–4 | RAID + VRAM tools, power cost and PPI tools, Can my PC run it, 14 pillar guides, data pages, affiliate sign-ups | Pages 18–36, 44–48 |
| 3 · Scale | Months 5–6 | Refresh top pages, more sens pairs, datasets on GitHub, Reddit and forum answers, creator outreach | Pages 37–40 |

- **Gate 1:** about 25 pages live → apply to AdSense.
- **Gate 2:** month 6 review → scale or pivot (see KPIs).

Phase 1 is the riskiest stretch: the tools must be genuinely better than the single-tool sites ranking now, or nothing else works. Start Phase 0:

- [ ] Check pconix.com in Search Console for manual actions and list old URLs with backlinks
- [ ] Create the Astro repo and connect it to Cloudflare Pages
- [ ] Write the About, Methodology, Author, Affiliate disclosure, Privacy and Contact pages
- [ ] Define the JSON schemas for games, PSUs, GPUs, benchmarks, mini PCs and LLM models
- [ ] Start compiling the PSU tier list and the game sensitivity values

## KPIs and kill criteria

Judge the site at month 3 and month 6 against these targets, using Google Search Console data. They are planning targets, not forecasts.

| Checkpoint | Pages live | Search Console | Links | Money |
| --- | --- | --- | --- | --- |
| Month 1 | 10+ | Site verified, sitemap indexed, no manual actions | — | — |
| Month 3 | 25+ | 500+ impressions a day; tools ranking in the top 30 | 5+ referring domains | AdSense approved |
| Month 6 | 45+ | 3,000+ clicks a month; 5+ pages in the top 10 | 20+ referring domains | First affiliate sales; Amazon account kept active |
| Month 12 | 80+ | 15,000+ clicks a month | 50+ referring domains | Ad network upgrade |

**Kill or pivot rule:** if at month 6 clicks are under 1,000 a month and no tool has earned a link, stop adding pages. Audit what did rank, double down on that cluster, and drop the rest.

Weekly habit: check Search Console queries every Monday. A page getting impressions for a query it does not answer well gets a new section or a new page that week.

## Sources

- Keyword volumes, difficulty and top-10 results: Semrush US database, pulled Nov 4, 2026 (keyword overview, related keywords and organic results reports)
- [Amazon Associates commission rates](https://affiliate-program.amazon.com/welcome/compensation)
- [Minisforum affiliate program](https://store.minisforum.com/en-ca/pages/affiliate)
- [Beelink on Awin](https://ui.awin.com/merchant-profile/34449) and [Beelink program listings](https://affi.io/m/beelink)
- [GEEKOM affiliate program](https://www.geekompc.com/affiliate-program/)
- [GMKtec program listings](https://www.affilitizer.com/programs/gmktec.com)
- [Newegg affiliate program overview (Geniuslink)](https://geniuslink.com/blog/newegg-affiliate-program/)
- [RunPod referral and affiliate programs](https://docs.runpod.io/accounts-billing/referrals)
