# PConix Record Register

A permanent, append-only log of every working session and update on the PConix relaunch.
Add a new entry at the top of the log after every session. Never edit or delete past entries; if something changes, add a new entry that says what changed and why.

- **Project:** PConix (pconix.com) relaunch
- **Owner:** Anjam Javed
- **Companion file:** [STATUS.md](STATUS.md) (current state; overwritten each session)
- **Entry IDs:** `R-###` for sessions, `D-###` for decisions

---

## Index

| ID | Date | Session | Summary |
| --- | --- | --- | --- |
| R-064 | 2026-12-05 | Draft: page #80 RTX 5060 Ti vs 5070 Ti for local AI | Same 16 GB, twice the bandwidth: llama.cpp and Ollama results, what fits, speed per dollar; branch `draft/80-rtx-5060-ti-vs-5070-ti`, not merged. All Batch 4 pages (#56–#80) now drafted |
| R-039 | 2026-12-04 | Competitor research + Batch 4 remap | 10 competitors analysed in Semrush; Batch 4 rebuilt with every keyword at KD ≤ 20 (D-031) |
| R-038 | 2026-12-04 | Keyword research for Batch 4 | 25 new pages planned (56–80) from Semrush data; 6 quick wins on existing pages (D-030) |
| R-037 | 2026-12-04 | Backlink audit + disavow file | 2,031 referring domains reviewed in Semrush; 2,030 spam domains in a disavow file (D-029); 1 real link kept |
| R-036 | 2026-12-02 | Domain live on Cloudflare | pconix.com serves the new site; indexing confirmed on (no noindex) |
| R-035 | 2026-12-02 | Full-site SEO, speed and device audit | og image added, titles ≤ 60 chars (D-028), internal links, tap targets, font CLS fix; new `check:seo` script |
| R-034 | 2026-12-02 | Logo and favicon | Anjam's icon traced to SVG; favicon set; WebP logo in header/footer |
| R-033 | 2026-12-02 | Roblox to Valorant page (cm/360 method) | Live without a Roblox yaw; exact converter added after the measurement test (D-027). All 55 pages live |
| R-032 | 2026-12-01 | Roblox test kit | AutoHotkey count-injection script + instructions for Anjam's measurement |
| R-031 | 2026-12-01 | Aimlabs how-to page | /tools/sens-converter/aimlabs/: steps from Aimlabs' guide + cm/360 check tool (D-026) |
| R-030 | 2026-12-01 | Bottleneck calculator live | Measures the user's own PC: FPS + PresentMon GPU Busy (D-025); all catalog pages now live |
| R-029 | 2026-12-01 | Launch: indexing on | Demo pages removed, SITE.noindex false; AdSense deferred until search traffic (D-024) |
| R-028 | 2026-12-01 | Phase 3 pages | Ryzen AI Max+ 395, Minisforum MS-01 overview, TrueNAS hardware, homelab ideas |
| R-027 | 2026-12-01 | Can my PC run it; Phase 2 complete | 7 games from Steam; GPU check via one Tom's legacy table (82 cards); Phase 2 done |
| R-026 | 2026-12-01 | Mini PC database + 7 mini PC guides | 6 mini PCs sourced; N150, Home Assistant, Plex, Jellyfin, home server, emulation, Proxmox requirements |
| R-025 | 2026-12-01 | 3 LLM guides | Best local LLMs (by memory), best for coding, best open-source LLMs |
| R-024 | 2026-12-01 | 2 GPU buying guides | Best GPU for AI; Best budget GPU for AI; launch prices added to GPU data |
| R-023 | 2026-12-01 | GPU AI specs data page | 25 GPUs from NVIDIA/AMD/Intel spec pages; largest model that fits per card |
| R-022 | 2026-12-01 | 2 Local AI guides | How much VRAM; Install a local LLM on Windows |
| R-021 | 2026-12-01 | Data hub + 2 data pages | /data/ hub live; game sens values and LLM model sizes pages with CSV |
| R-020 | 2026-12-01 | LLM VRAM calculator | 8 models from Hugging Face configs; weights + KV cache estimate from cited formulas |
| R-019 | 2026-12-01 | PPI + electricity cost calculators | Two formula tools live; viewing distance cited (AAO EyeWiki) |
| R-018 | 2026-12-01 | Phase 2 start: RAID calculator | RAID 0/1/5/6/10 + RAIDZ1-3, cited (Dell, OpenZFS); bottleneck data-source options sent |
| R-017 | 2026-12-01 | FPS calculator + benchmark dataset | 48 GPUs × 3 resolutions from Tom's Hardware; bottleneck calculator held (no CPU FPS source) |
| R-016 | 2026-12-01 | PSU tier list live | 20 PSUs from Cybenetics reports, tiers from measured results against Intel's ATX limits; CSV download |
| R-015 | 2026-12-01 | Author bio live | Bio from Anjam's answers on the Author page and author box |
| R-014 | 2026-12-01 | Cloudflare live + author LinkedIn | pconix.pages.dev deployed; preview kept noindex; LinkedIn on author page |
| R-013 | 2026-12-01 | Owner inputs + old URL map | Contact email live; 164 old URLs mapped from the sitemap; 4 redirects |
| R-012 | 2026-12-01 | Phase 1C part 1: Fortnite sens | Fortnite added to the converter with 2 agreeing sources; Fortnite to Valorant pair page; Roblox and Aimlabs findings |
| R-011 | 2026-12-01 | Phase 1B: comparisons + 2 hubs | 4 cited comparisons; Mini PC & Homelab and Local AI hubs; guide route |
| R-010 | 2026-12-01 | Phase 1A: first tools | Sens converter + 2 pair pages, eDPI, 3 screen tests, Tools hub, link checker |
| R-009 | 2026-12-01 | Phase 0 complete | Trust pages, search, 404, sourced game data, Amazon disclosure fix |
| R-008 | 2026-12-01 | Phase 0: project setup + layouts | Astro 7 project in the GitHub repo; 5 layouts, 17 components, home page, sens converter widget |
| R-007 | 2026-11-28 | Niche scope review | Reviewed a Mini PC & Homelab-only micro-niche; kept the current three-part plan |
| R-006 | 2026-11-17 | Handoff pack | Packaged the plan, templates, brief and prompts for another AI to build the site |
| R-005 | 2026-11-04 | Project records | Created this register and STATUS.md |
| R-004 | 2026-11-04 | Brand alignment | Restyled the 5 templates to the existing PConix brand |
| R-003 | 2026-11-04 | Page inventory + templates | Plan extended to 55 pages; 5 page templates designed |
| R-002 | 2026-11-04 | Demand validation + plan | Keyword clusters validated; development plan written |
| R-001 | 2026-10-28 | Niche selection | Chose PC tools + Local AI + Mini PC/Homelab |

---

## Log

### R-064 · 2026-12-05 · Draft: page #80 RTX 5060 Ti vs 5070 Ti for local AI

**Asked:** draft page #80 with a competitor review, review link, image keywords and anything needed from Anjam. Publishing stays on hold.

**Competitor review** (SERPs for "5060ti vs 5070ti", "5060 ti vs 5070 ti local llm")

| Page | Words | Images | Strength | Weakness |
| --- | --- | --- | --- | --- |
| computingforgeeks.com (updated Nov 22, 2026) | ~2,500–3,000 | 2 product photos | Own Ollama tests on rented cards; prices on one date | Three models, one prompt; no prompt-processing results; no FAQ; affiliate-heavy |
| compute-market.com (Apr/Oct 2026) | ~3,000–3,500 | product thumbnails | Wide coverage incl. image generation | Mostly unsourced or community figures; contradicts its own value table; date confusion |
| aliteq.com (Dec 5, 2026) | ~1,200–1,400 | stock photos | llama.cpp scoreboard cited | One small model; prices from October; pen name |
| runaihome, craftrigs, toolhalla, others | varies | – | – | Mostly 5070 vs 5060 Ti or general lists |

Gap PConix fills: both public benchmark sets side by side (llama.cpp scoreboard with prompt processing and generation, flash attention on and off; ComputingForGeeks Ollama results), specs from NVIDIA, launch and December 2026 street prices with dates, a "what fits in 16 GB" table computed with our own LLM VRAM calculator logic, speed per dollar and per rated watt (the 5070 Ti is slightly better per dollar at both launch and current prices), buying advice and a 7-question FAQ.

**Built** (branch `draft/80-rtx-5060-ti-vs-5070-ti`, not merged)
- `src/content/guides/rtx-5060-ti-vs-5070-ti.mdx`: comparison, Local AI hub; about 1,570 words on the page, 5 tables, 9 sources.
- Unsourced claims removed during checks (cause of high prices; power draw below rating; reading-speed claim; "cheapest NVIDIA 16 GB card"); gaming claim sourced to Tom's Hardware data already in `benchmarks.json`.
- Tried adding the 5060 Ti's 448 GB/s bandwidth to `gpus.json` with a TechSpot source; reverted because the data test requires Wikipedia bandwidth sources (convention kept). The article cites TechSpot for that figure.
- Catalog entry (compare intent, Local AI tag); related links from best GPU for AI, best budget GPU for AI (plus an inline link) and how much VRAM.
- Checks: build 0 errors; 72 tests; 0 broken links; SEO audit 0 errors; no page overflow at 1280 or 375 px.
- Review preview published as a private artifact.

**Open**
- Street prices (gpuprix, Dec 2 and 5, 2026) change daily: recheck before publishing. Anjam's review; images; affiliate links if wanted; publishing on hold. Add the 5060 Ti bandwidth to `gpus.json` from Wikipedia when it can be checked. With #80, every Batch 4 page is drafted; next step is Anjam's reviews, then merging.

---

### R-039 · 2026-12-04 · Competitor research and Batch 4 remap

**Asked:** research the top 10 competitors in Semrush (organic keywords, rankings, pages) and find low-difficulty keywords for PConix. Then remap Batch 4. Anjam set the limit at KD 20.

**Done**
- Semrush's own competitor list for pconix.com comes from the old WordPress site's leftover rankings (Amazon, eBay, YouTube), so it was not used.
- Picked the real competitors from who ranks in the top 10 for PConix target keywords:
  - PC tools: testufo.com, webcammictest.com, mouse-sensitivity.com, pc-builds.com
  - Local AI: hardware-corner.net, apxml.com, computingforgeeks.com
  - Mini PC and homelab: virtualizationhowto.com, starryhope.com, smarthomescene.com
  - minipclab.com was checked first and dropped: it ranks for only 11 keywords.
- Semrush Organic Rankings: read the top 100 keywords by traffic for each competitor and kept those at KD 20 or below. The keyword clusters were then checked in Keyword Magic.
- `docs/PLAN_BATCH_4.md` rewritten:
  - 25 pages (56–80) in three tiers. Every lead and cluster keyword is KD 20 or below.
  - About 71,700 US searches a month across the clusters; totals checked by script.
  - 11 quick wins on existing pages, worth about 39,800 searches. The largest: fps calculator 12,100 searches at KD 20, refresh rate test and hz test, "sense converter" 4,400 at KD 16, edpi calculator 2,900 at KD 18.
  - 5 extra sensitivity pairs (2 ready with current data), a backlog, and the dropped pages with their KD.
- Biggest changes from R-038:
  - New pages: mouse DPI test (cluster 9,300), headphone test (8,260), monitor ghosting test (7,600), cheap thin clients for homelabs (6,930), HexOS (3,600 at KD 7), Minisforum MS-A1 (2,490).
  - Dropped for KD above 20: proxmox helper scripts (30), mouse polling rate test (34), DGX Spark price and specs (30–32), N100 mini PC (28), local llm (44).

**Open**
- Draft the Priority A pages one at a time for Anjam to review. Order: mouse DPI test, headphone test, ghosting test, thin clients, mouse button test, llama.cpp vs Ollama, HexOS, Proxmox Backup Server, MS-A1, scroll test.
- Apply the quick wins, starting with the FPS calculator and the refresh rate test.
- Publishing schedule: decide how scheduled publishing should work. Options: a publish date in front matter plus a daily Cloudflare rebuild.

---

### R-038 · 2026-12-04 · Keyword research for Batch 4

**Asked:** run the pending keyword research for the next article batch, now that Semrush works in the built-in browser.

**Done**
- Semrush Keyword Magic Tool, US database. Seeds: local llm, ollama, dgx spark, mini pc, homelab, proxmox, monitor test, mouse test, gpu tier list. The top 100 rows of each seed were read.
- The bulk Keyword Overview box would not accept a pasted list, so the research used one Keyword Magic search per seed.
- The link to Anjam's computer dropped twice. The data was re-read once it was back.
- `docs/PLAN_BATCH_4.md`: 25 pages (56–80) in three priority tiers, with URL, lead keyword, cluster keywords, searches and KD for each.
  - The clusters add up to about 106,000 US searches a month.
  - 20 of the 25 lead keywords are KD 30 or below.
  - The plan also lists 6 quick wins on existing pages and the keywords left out, with reasons.
- Biggest openings found:
  - proxmox helper scripts: 12,100 searches, KD 30
  - mouse polling rate test: 5,400, KD 34
  - the mouse click and button test cluster: about 11,000, KD 5–37
  - is llama.cpp faster than ollama: 3,600, KD 20
  - dgx spark price: 3,600, KD 30
  - proxmox backup server: 2,900, KD 20
  - n100 mini pc: 2,900, KD 28
- `docs/DEVELOPMENT_PLAN.md` now links the batch.

**Open**
- Build Priority A (pages 56–65) first: 4 mouse tools, the Proxmox scripts and PBS guides, llama.cpp vs Ollama, the DGX Spark guide, the N100 guide and Best Ollama models.
- Apply the 6 quick wins to existing pages.

---

### R-037 · 2026-12-04 · Backlink audit and disavow file

**Asked:** Semrush is back; check the old backlink profile. Anjam: "Make sure old backlinks must not be from spam sites. We will disavow them."

**Done**
- Semrush, through the built-in browser on Anjam's account:
  - Domain Overview: Authority Score 2, 98 organic keywords, 0 organic traffic.
  - Backlink Analytics: 2,031 referring domains and about 2,100 backlinks. The network graph is marked "Suspicious".
- Collected every referring domain (21 report pages) and every backlink (source, anchor, target).
- Findings: the profile is almost entirely spam.
  - 99% of linking domains have Authority Score 0–10.
  - 44% are .shop, .site or .store.
  - Most are DA/PA "checker" and "backlink tool" networks on Cloudflare IPs.
  - Others: paid-link anchors ("High Quality Dofollow Backlinks DA 50…"), casino, pharma, escort and scraper sites.
  - The number of linking domains grew from 13 in January 2026 to 2,031.
- Only one real link: appleworld.today (AS 34, nofollow/UGC, to the old HP news post). It is kept.
- Old post URLs with links: 12, one link each, all from affsignal.com (an affiliate-profile scraper). No new redirects are needed; they stay 404 (D-018).
- `docs/backlinks/disavow-2026-12-04.txt`: 2,030 `domain:` lines. The copy was checked against the browser list with a SHA-1 checksum, so it matches exactly.
- `docs/backlinks/README.md` covers the findings, upload steps and the monthly re-check.
- Google's guidance (support.google.com/webmasters/answer/2648487): Google usually ignores spam links on its own and suggests disavowing when there are many spammy links that could lead to a manual action. Anjam chose to disavow (D-029).

**Open**
- Anjam: upload the file in Search Console's disavow tool. It needs a URL-prefix property for `https://pconix.com/`.
- Re-check new referring domains monthly in Semrush and re-upload the extended list.
- Still pending from earlier: Semrush keyword research for the next article batch (DGX Spark, "local llm" and other gaps).

---

### R-036 · 2026-12-02 · pconix.com live on Cloudflare

**Done**
- Anjam pointed pconix.com to Cloudflare Pages.
- He asked for noindex to be removed. It was already off: `SITE.noindex = false` since launch (R-029), so there was nothing to change.
- Checked the live home page:
  - Title "PConix: Free PC Tools Built on Cited Data"
  - No robots meta tag
  - og:image `/images/og-default.png`, which means the R-035 build is live
- Where noindex still applies, on purpose:
  - `/search/` and the 404 page
  - `*.pages.dev`, through `public/_headers`; the rule matches only the preview host, not pconix.com
- `robots.txt` allows everything and lists `sitemap-index.xml`.

**Open**
- Anjam: submit `https://pconix.com/sitemap-index.xml` in Search Console and Bing Webmaster Tools; use URL Inspection to request indexing of the home page and the top tools.
- Anjam: make sure www.pconix.com redirects to pconix.com (Cloudflare redirect rule), if www is in use.

---

### R-035 · 2026-12-02 · Full-site SEO, speed and device audit

**Asked:** check the whole site for titles, descriptions, alt text, SEO issues, internal linking, image loading, page speed, bugs and different devices.

**Found and fixed**
- New `scripts/seo-audit.mjs` (`npm run check:seo`). It scans every built page for:
  - title and description length, and duplicates
  - canonical URL, og tags and whether the og image file exists
  - `lang` and viewport
  - one H1 per page, and heading jumps
  - img alt, width/height and missing files
  - valid JSON-LD, `target=_blank` without noopener, empty or vague link text
  - inbound links per page
- **Social image (56 errors):** `/images/og-default.png` did not exist, so every share preview was blank. Made a 1200 × 630 card: logo, tagline, three sections, brand colors.
- **Titles:**
  - 22 titles ran past 65 characters with " | PConix".
  - BaseLayout now adds " | PConix" only when the full title stays within 60 characters (D-028).
  - 9 guide, tool and data titles shortened to 60 or less.
  - The About, Contact, Methodology, Privacy and Search titles were lengthened to say what each page is.
- **Descriptions:** the tools hub (197), mini PC database (164) and Roblox (164) descriptions were cut under 160. Contact (66) was expanded.
- **Alt text, headings, schema, canonicals:** no problems found. Every image has alt and size attributes, every page has one H1, and all JSON-LD parses.
- **Internal links:**
  - Before, 8 pages had only 1 inbound link: Ryzen AI Max+ 395, emulation, MS-01, bottleneck, PPI, Aimlabs, Fortnite to Valorant and Roblox.
  - The footer Tools column now lists 8 calculators plus "All tools" (it showed 4).
  - Related-link lists were added across 11 guides and 10 tools.
  - Sens pair pages now cross-link to each other, to Roblox and to Aimlabs.
  - Roblox and Aimlabs were added to the catalog, so they appear on the Tools hub.
  - Every indexable page now has at least 3 linking pages.
- **Page speed:**
  - Mobile CLS was 0.122, caused by the web-font swap.
  - Fixed with metric-matched fallback fonts (`Poppins Fallback`, `Source Sans Fallback` in tokens.css) and preloads for the two main font files.
  - Mobile Lighthouse afterwards on home, sens converter, best GPU for AI and GPU AI specs: performance 99–100; accessibility, best practices and SEO 100; LCP 1.7–1.8 s; CLS 0.
- **Devices:**
  - All 56 pages were checked at 320, 375, 768, 1024 and 1440 px.
  - No horizontal overflow, script errors or broken images.
  - 235 tap targets under 24 px were raised to 24 px or more: byline links, "More from the author", TOC and related lists, FAQ and other `summary` rows, the GPU table's source links, and "All tools". The check now reports 0 issues.
- **Checks:** build 0 errors; 72 tests pass; no broken links in 57 pages; SEO audit 0 errors (1 warning: the noindex /search/ title is short, by design).

**Open**
- Nothing new from this audit. Rerun `npm run check:seo` after adding pages.

---

### R-034 · 2026-12-02 · Logo and favicon from Anjam's icon

**Done**
- Anjam supplied the PConix "P" icon: red `#C03B26` and black `#050807` on a grey background.
- Traced each colour to vector (6× upscale, potrace), dropped the background, and cropped to a square: `docs/brand/pconix-icon.svg`, plus a light variant for dark backgrounds.
- Favicon set:
  - `favicon.svg`: switches the black stroke to white when the browser is in dark mode
  - `favicon.ico`: 16, 32 and 48 px
  - `apple-touch-icon.png`: 180 px on white
  - `icon-192.png` and `icon-512.png`, with `site.webmanifest`
  - BaseLayout head links updated
- Site logo: icon plus "PConix" in Poppins Bold, rendered at 3× (831 × 204) and saved as WebP:
  - `public/images/logo.webp` (9.4 KB, header)
  - `logo-light.webp` (7.7 KB, footer, with white text and stroke)
  - `Logo.astro` is now an `<img>` at 36 px high (147 × 36), alt "PConix"; the old text wordmark is gone
- The home page schema publisher gains `logo: /images/icon-512.png`.
- `docs/brand/README.md` lists the files and their uses.
- Checks: build 0 errors; 72 tests pass; no broken links in 57 pages. Header and footer checked at 390px and 1280px; a footer stretch on mobile was fixed (`align-self: flex-start`). All icon files serve with the correct content types.

**Open**
- The new favicon shows in Google results after Google recrawls the home page, once the domain points to Cloudflare.

---

### R-033 · 2026-12-02 · Roblox to Valorant page, cm/360 method

**Done**
- Anjam does not play Roblox but wants the page kept (2,400 searches a month is worth it for a new site).
- Research:
  - Roblox Creator Docs: `UserGameSettings.MouseSensitivity` is "a float between 0 and 4".
  - Roblox DevForum: developers could not find where Camera Sensitivity is applied in the camera scripts.
  - No published yaw value exists, so publishing a multiplier from code alone would be a guess.
- `/tools/sens-converter/roblox-to-valorant/` (keyword "roblox sens to valorant", 2,400 / KD 11).
  - New tool `Cm360ToSens.astro`: the visitor measures their Roblox cm/360 and enters it with their DPI, and gets the sensitivity with the same cm/360 in Valorant, CS2, Apex, Overwatch 2 or Fortnite.
  - Below the tool: measuring steps, a quick-reference table (Valorant at 800 DPI for 25–50 cm/360), "why no fixed multiplier", FAQ and sources.
- Logic: `sensForCm360()` in `src/tools/sens-converter/logic.ts`, the inverse of `cm360()`. 2 new tests; 72 in total.
- Links added from the sensitivity converter and game sensitivity values pages; Roblox FAQ answers updated on both.
- Checks: build 0 errors; 72 tests pass; no broken links in 57 pages. Renders at 360px and 1280px with no overflow and no placeholders. Widget check: 35 cm/360 at 800 DPI → Valorant 0.467, CS2 1.48.

**Decisions**
- D-027: The Roblox page ships now using a measured-cm/360 method, with no Roblox yaw. An exact Roblox converter is added only after a controlled measurement (kit in `docs/roblox-test/`), labelled as a PConix measurement.

**Open**
- Someone runs the Roblox measurement test: a friend who plays, or a freelancer, using the README. Then add Roblox to games.json and an exact converter.
- Waiting for replies to the bottleneck data permission emails.

---

### R-032 · 2026-12-01 · Roblox measurement test kit

**Done**
- Anjam chose to measure Roblox's sensitivity value directly (first-party test), since no published source exists.
- `docs/roblox-test/roblox-yaw-test.ahk` (AutoHotkey v2) sends exact relative mouse counts with `mouse_event`, in 20-count steps, with hotkeys to adjust the count and to do full and half turns.
- `docs/roblox-test/README.md`: setup (Enhance pointer precision off; first person or Shift Lock), measuring at four or more sensitivity values, alignment checks, a results table, and how yaw is worked out: 360 ÷ (counts × sensitivity).

**Open**
- Anjam runs the test and sends results. Then: if yaw is constant, add Roblox to games.json with source "PConix measurement" and a method page; if not, publish the measured table instead of a formula.

---

### R-031 · 2026-12-01 · Aimlabs how-to page

**Done**
- Anjam sent the bottleneck data permission emails (drafts written this session for TechPowerUp and Gamers Nexus).
- `/tools/sens-converter/aimlabs/` (keyword "aimlabs sens converter", 2,400 / KD 24). A how-to guide with a tool built in:
  - Steps from Aimlabs' PC Sensitivity Guide: Settings → Controls/Sensitivity → Game Profile → DPI (with Advanced Sensitivity Options) → Sensitivity Value → FOV → Master Sensitivity; then switching games by changing the Game Profile.
  - A cm/360 check method, a scoped/ADS note, an FAQ that includes the games the guide names, and sources.
  - The existing sensitivity converter widget is embedded to show cm/360 for sourced games. Aimlabs itself is not added to games.json (no yaw value; it converts internally).
- The sensitivity converter page links to the new page.
- Checks: build 0 errors; 70 tests pass; no broken links in 56 pages; renders at 360px and 1280px with no overflow and no placeholders; widget check: Valorant 0.4 → CS2 1.273, 40.8 cm/360.

**Decisions**
- D-026: Aimlabs gets a how-to page built on Aimlabs' own guide, not a numeric converter (supersedes D-017's FAQ-only answer).

**Open (held pages, one by one)**
- Roblox measurement test (Anjam, about 30–45 min with a script from Claude).
- Waiting for replies to the bottleneck data permission emails.

---

### R-030 · 2026-12-01 · Bottleneck calculator (checker version)

**Done**
- Anjam chose to handle the held pages one by one, starting with the bottleneck checker.
- `/tools/bottleneck-calculator/` (keyword "bottleneck calculator", 27,100 / KD 50).
  - The user enters average FPS and average GPU Busy (ms) from Intel PresentMon, plus an optional frame cap.
  - Output: which part limits the frame rate (graphics card, processor or game, balanced, frame cap, or "check your readings"), a GPU-busy share bar, a rough GPU ceiling (1000 ÷ GPU Busy) and advice.
  - Below the tool: a PresentMon measuring how-to, the decision rules, what to do, sources and FAQ.
- Logic: `src/tools/bottleneck/logic.ts`.
  - GPU Busy ≥ 90% of frame time means the GPU is the limit; ≤ 75% means the CPU or game; in between is balanced.
  - FPS ≥ 97% of the cap means capped.
  - GPU Busy more than 5% above frame time means the readings look wrong.
  - 6 new tests; 70 in total.
- Sources:
  - PresentMon capture README for the metric definitions: Frame Time "total amount of time in between frames on the CPU"; GPU Busy "how long the GPU spent working on this frame"
  - TechSpot for the rule that frame time much longer than GPU Busy means the CPU or something else is the limit, and nearly equal means the GPU
  - Intel's PresentMon page: multi-vendor, Windows 10 and 11
- Catalog: bottleneck live with a new blurb. No unbuilt catalog entries remain. Tools hub description updated.
- Checks: build 0 errors; 70 tests pass; no broken links in 55 pages. Renders at 360px and 1280px with no overflow and no placeholders. Interaction checked: 90 FPS with 6.5 ms → CPU-limited (59%, about 154 FPS ceiling); 10.8 ms → GPU; 144 FPS at a 144 cap → frame cap; no script errors.

**Decisions**
- D-025: The bottleneck page measures the user's own PC (PresentMon FPS and GPU Busy) instead of estimating from part names. The 90% and 75% cut-offs are PConix's own and are stated on the page. A parts-based mode can be added later if a licensed per-CPU FPS source is obtained (D-020).

**Open (held pages, one by one per Anjam)**
- Next: Aimlabs how-to page, the Roblox measurement test, and the bottleneck data permission email.

---

### R-029 · 2026-12-01 · Launch: site opened to search engines

**Done**
- Anjam checked Search Console for pconix.com: no manual actions and no security issues.
- Deleted `src/pages/demo/` (5 layout demo pages).
- `SITE.noindex = false`: no page carries a robots meta tag except /search/, which stays noindex by its page prop.
- Pagefind now indexes 52 pages; the sitemap lists 52 URLs, with no demo or search pages.
- `*.pages.dev` stays noindex through `public/_headers`.
- CLAUDE.md rules updated for the post-launch state.
- Checks: build 0 errors; 64 tests pass; no broken links in 54 pages.

**Owner next steps (Anjam)**
- Point pconix.com DNS to Cloudflare Pages (custom domain on the PConix project).
- Submit `https://pconix.com/sitemap-index.xml` in Google Search Console and Bing Webmaster Tools.
- Set up GA4. This needs the tag added to the site and the Privacy page updated: it currently names only Cloudflare Web Analytics, which is cookieless. GA4 uses cookies, so EU/UK visitors need a consent banner.

**Decisions**
- D-024: Apply to AdSense only once the site has steady search traffic, not straight after launch, to avoid a rejection (Anjam). This replaces the plan's "about 25 pages" trigger.

---

### R-028 · 2026-12-01 · Phase 3 content pages

**Done**
- Anjam: "Build Phase 3".
- `/local-ai/ryzen-ai-max-395/` (keyword "ryzen ai max 395", 1,600 / KD 33). Covers:
  - AMD specs: 16C/32T Zen 5, Radeon 8060S with 40 graphics cores, 256-bit LPDDR5X-8000 up to 128 GB, 55 W default (45–120 W configurable)
  - AMD's Variable Graphics Memory FAQ: 96 GB of graphics memory on 128 GB systems and 48 GB on 64 GB; runs 4-bit models up to 128B or 16-bit up to 32B
  - Bandwidth: 256 GB/s, worked out from the bus width and memory speed and matching Framework's figure
  - A fit table from our estimates, a bandwidth trade-off section, and the Framework Desktop and GMKtec EVO-X2
- `/mini-pc/minisforum-ms-01/` (keyword "minisforum ms-01", 3,600 / KD 39). A spec-based overview from Tom's Hardware specs and ServeTheHome measurements: idle 25–29 W, load 90–95 W, 115 W spike.
- `/mini-pc/truenas-hardware/` (keyword "truenas hardware", 170 / KD 15). From the official TrueNAS hardware guide:
  - minimum: x86-64, 8 GB, 20 GB SSD boot, two matching drives
  - RAM sizing rules
  - ECC is optional
  - avoid hardware RAID, USB-attached drives and SMR drives
  - network advice
- `/mini-pc/homelab-ideas/` (keyword "homelab ideas", 210 / KD 7): 12 self-hosted ideas, each linked to the project's site and to our related guides and tools, plus a suggested order.
- Catalog: all four pages live. Only the bottleneck calculator remains unbuilt among catalog entries.
- Checks: build 0 errors; 64 tests pass; no broken links in 59 pages; the 4 pages plus home and two hubs render at 360px and 1280px with no overflow and no placeholders.

**Decisions**
- D-023: The planned "Minisforum MS-01 review" ships as a spec-based overview at `/mini-pc/minisforum-ms-01/` (not `/reviews/`), labelled "not a hands-on review", per D-021. A real review can replace it if Anjam gets a unit to test.

**Phase 3 status:** content pages 37–40 done. Remaining Phase 3 work is ongoing:
- refresh top pages
- more sensitivity pairs (needs keyword data once Semrush is back)
- datasets on GitHub (already in the repo)
- outreach, which is Anjam's

---

### R-027 · 2026-12-01 · Can my PC run it; Phase 2 complete

**Done**
- Data:
  - `benchmarks.json` gained 82 rows from the Tom's Hardware 2022–2024 GPU hierarchy at 1080p Medium: geometric mean over 8 games on a Core i9-12900K, covering GTX 900 to RTX 40, RX 500 to RX 7000 and Arc A. They are kept apart from the modern suite by the `game` field. The FPS calculator and its test now filter to the 11-game suite, and its table still shows 48 cards.
  - Left out: GTX 1060 3GB and GTX 1050 (Tom's notes they couldn't run all tests, so their scores are skewed), GT 1030, and the RX 550 row (unclear column).
  - `src/data/game-requirements.json`: minimum and recommended specs for 7 games, worded as on each Steam store page: Marvel Rivals, Black Myth: Wukong, Palworld, Forza Horizon 5, Apex Legends, Overwatch 2 and Counter-Strike 2. New `gameReqs` collection.
- Logic: `src/tools/can-my-pc-run-it/logic.ts`.
  - The GPU meets a tier if its score is at least the lowest-scoring listed card that is in the table.
  - The result is "unknown" if no listed card is in the table (Apex minimum, Overwatch 2 minimum, CS2).
  - RAM is checked numerically. The CPU is shown, never auto-judged.
  - 6 new tests, including that every listed card exists in the data; 64 in total.
- `/tools/can-my-pc-run-it/` (keyword "can my pc run it", 12,100 / KD 38).
  - Inputs: GPU dropdown by vendor and RAM chips.
  - Summary: number of games at recommended settings.
  - A card per game with a status badge and minimum and recommended rows, with ✓/✗/? marks, CPU and storage.
  - Below the tool: method, list of games with sources, and FAQ.
- Brief: data files and shapes updated. Tools hub description now names the new tool.
- Checks: build 0 errors; 64 tests pass; no broken links in 55 pages. Renders at 360px and 1280px with no overflow and no placeholders; no script errors.
  - GTX 1660 Super with 16 GB: 3 of 7 recommended, 3 minimum, 1 to check manually.
  - RTX 3060 Ti with 32 GB: 6 of 7 recommended.

**Findings**
- Steam's age gate blocks the store pages of mature-rated games (Cyberpunk 2077, Elden Ring, Baldur's Gate 3, Red Dead Redemption 2). Their Steam News posts didn't include the figures as text, so these games are left out for now. The page says so.
- The legacy table also covers the GPUs needed for a future bottleneck page; per-CPU FPS data is still missing (D-020 stands).

**Decisions**
- D-022: "Can my PC run it" compares GPUs only within one benchmark table. The bar is the weakest listed card that is in the table; "unknown" when none are. CPU is never auto-judged.

**Phase 2 status:** complete. All Phase 2 pages from the plan are live: #18–36 and the data hub and data pages #44–47.

---

### R-026 · 2026-12-01 · Mini PC database and mini PC guides

**Done**
- `src/data/minipcs.json`: 6 mini PCs.
  - Beelink EQ14, GMKtec NucBox G3 Plus, GMKtec NucBox G9 and Beelink ME mini (all Intel N150)
  - Minisforum MS-01 (Core i9/i5)
  - Beelink SER8 (Ryzen 7 8845HS)
- Schema reworked: `ram` text, optional `maxRamGB`, `ramNote`, `drives`, `lanNote`, `extras`, `idleNote` (measured, cited) and `useCases`. `priceUSD` was removed: prices change too often to keep accurate.
- `/data/mini-pc-database/` (keyword "mini pc specs") with CSV. All 5 data pages are now live.
- 7 guides, all with "How we picked" boxes (D-021):
  - `/mini-pc/n150-mini-pc/` (880 / KD 21): four N150 boxes compared.
  - `/mini-pc/mini-pc-for-home-assistant/` (210 / KD 17): Home Assistant x86-64 requirements (64-bit, UEFI, Secure Boot off, 512-byte sectors, 8 GB installer).
  - `/mini-pc/mini-pc-for-plex/` (140 / KD 11): Plex support article covers Quick Sync, Plex Pass, AMD "as is" and the HEVC generation limits.
  - `/mini-pc/mini-pc-for-jellyfin/` (210 / KD 9): Jellyfin Intel docs cover VA-API/QSV support and AV1 on Gen 12 and newer.
  - `/mini-pc/best-mini-pc-home-server/` (390 / KD 32): EQ14, ME mini and MS-01. The MS-01 idles at 25–29 W per ServeTheHome; running cost $47/year at 27 W.
  - `/mini-pc/mini-pc-for-emulation/` (260 / KD 19): RPCS3 and PCSX2 requirements against the 8845HS (AMD: 8C/16T Zen 4, AVX2 and AVX-512, Radeon 780M).
  - `/mini-pc/proxmox-hardware-requirements/` (210 / KD 17): Proxmox wiki minimum and recommended specs, with a worked memory example.
- Test: minipcs.json integrity; 58 tests in total.
- Checks: build 0 errors; no broken links in 54 pages; all 9 pages render at 360px and 1280px with no overflow and no placeholders.

**Findings**
- Maker claims are kept, but flagged where they conflict:
  - GMKtec lists 32 GB for the N150-based G3 Plus; Intel lists 16 GB.
  - Beelink lists 256 GB for the SER8; AMD lists 256 GB for the 8845HS chip, but no review confirms what the box takes.
- TweakTown and TechRadar don't report measured idle power for the N150 boxes, so the idle column shows "—" except for the MS-01.
- Unsourced wording removed before shipping: a dual-channel memory tip, "excellent home servers", and loose wording on Plex generation limits.

**Open**
- Phase 2 left: Can my PC run it (#21).

---

### R-025 · 2026-12-01 · Local LLM guides

**Done**
- `/local-ai/best-local-llm/` (keyword "best local llm", 880 / KD 36). Picks by GPU memory (6–8 GB up to 48 GB or more) from llm-models.json, with memory estimates, context and license.
- `/local-ai/best-local-llm-coding/` (keyword "best local llm for coding", 880 / KD 36). Covers:
  - Qwen3-Coder 30B-A3B: 30.5B total, 3.3B active, 262K context
  - Devstral Small 2 24B: 256K context, 68.0% SWE-bench Verified as reported by Mistral
  - Qwen2.5-Coder: 0.5B–32B; 32.5B with 131K context; Qwen says it matches GPT-4o
  - Weights-only estimates at Q4_K_M
- `/local-ai/best-open-source-llms/` (keyword "best open source llms for local running", 1,900 / KD 41). A directory of the families, with licenses. Its title carries the year (refresh each January, per the plan).
- Each guide takes a different angle (by memory, coding, families) so they don't compete with each other. Each has a "How we chose" box saying we have not run our own quality tests (D-021), and quotes model makers' claims as theirs.
- Checks: build 0 errors; no broken links in 46 pages; all 3 render at 360px and 1280px with no overflow and no placeholders.

**Findings**
- Llama license wording follows Meta's card, "custom commercial license", rather than our own summary of its terms.
- The coding models are not in llm-models.json: no head-size data was fetched, so the guides give weights-only figures and say context memory comes on top.

---

### R-024 · 2026-12-01 · GPU buying guides

**Done**
- gpus.json: `msrpUSD` and `msrpSource` added to all 25 cards (launch prices from the Tom's Hardware GPU hierarchy). The GPU AI specs page and CSV gain a launch price column.
- `/local-ai/best-gpu-for-ai/` (keyword "best gpu for ai", 720 / KD 19). Picks:
  - RTX 5090 (most memory)
  - RX 7900 XTX (cheapest 24 GB)
  - RTX 5070 Ti (16 GB, NVIDIA)
  - RX 9070 XT (16 GB value)
- `/local-ai/best-budget-gpu-for-ai/` (keyword "best budget gpu for ai", 90 / KD 4). Picks:
  - RX 9060 XT 16GB (cheapest 16 GB)
  - RTX 5060 Ti 16GB
  - Arc B580 (lowest price and most VRAM per dollar)
- Both guides say plainly that the picks come from published specs and launch prices, not our testing, and that street prices differ. No affiliate links yet.
- Software support is cited from Ollama's GPU docs:
  - NVIDIA: compute capability 5.0+
  - Windows ROCm list: RX 7000 only
  - Linux ROCm list: RX 9000 and 7000
  - Other GPUs: Vulkan backend
- Checks: build 0 errors; no broken links in 43 pages; both guides render at 360px and 1280px with no overflow and no placeholders.

**Findings**
- Self-check caught two wrong claims before shipping:
  - The RX 9060 XT 16GB is not the most VRAM per dollar: the Arc B580 is (4.8 vs 4.6 GB per $100). Reworded to "cheapest 16 GB".
  - The RTX 5070 Ti is not the fastest 16 GB card: the RTX 5080 is (960 GB/s).
- Removed an unsourced claim that "most local AI tools" support CUDA.

**Decisions**
- D-021: Until we test hardware ourselves, buying guides pick on published specs, cited benchmarks and launch prices only. Each guide says so in a "How we picked" box and in an FAQ.

---

### R-023 · 2026-12-01 · GPU AI specs data page

**Done**
- `src/data/gpus.json`: 25 graphics cards. NVIDIA RTX 50 (8) and RTX 40 (10), AMD RX 9070 XT, 9070, 9060 XT 16 GB and 8 GB, and 7900 XTX, and Intel Arc B580 and B570.
  - Fields: VRAM, memory type, bus width, bandwidth, board power, and a link to the matching benchmarks.json row.
- Schema: gpus gained `memoryType`, `busBits`, `bandwidthSource` and `benchmarkName`.
- `/data/gpu-ai-specs/` (keyword "gpu specs", 320 / KD 37).
  - Table with the largest model from llm-models.json that fits each card at Q4_K_M with 8K context (new `getGpusForAi()`).
  - How-to-read section, sources, FAQ, changelog and CSV.
- Test: gpus.json integrity, including checking every `benchmarkName` against benchmarks.json. 57 tests in total.
- Checks: build 0 errors; no broken links in 41 pages; renders at 360px and 1280px with no overflow and no placeholders.

**Findings**
- Sources:
  - NVIDIA's compare page lists memory, bus width and total graphics power, but not bandwidth.
  - NVIDIA bandwidth comes from Wikipedia's RTX 50 and 40 series pages, only where the row extracted cleanly.
  - 6 NVIDIA cards have no bandwidth and are shown as "—": RTX 5060 Ti 8 GB and 16 GB, 4090, 4070 Ti, 4070 Super and 4060 Ti 16 GB.
  - AMD and Intel bandwidth comes from their own pages (RX 9070 from AMD's March 2025 quick reference guide).
- Wikipedia's 40 series table merges cells, so some rows can't be extracted reliably; the "4080 12 GB" row was not used for the 4070 Ti.

---

### R-022 · 2026-12-01 · Local AI guides: VRAM and Windows install

**Done**
- Anjam: "Continue building Phase 2. Do not stop till it is completed."
- `/local-ai/how-much-vram/` (keyword "how much vram do i need", 390 / KD 20).
  - Estimates table for 8 models at Q4_K_M, Q8_0 and 16-bit with 8K context, and Q4_K_M with 32K context, computed with the calculator's logic.
  - A bits-per-weight table, the KV cache formula with the Qwen3 8B example, and guidance by card size.
- `/local-ai/install-local-llm-windows/` (keyword "install local llm on windows", 1,300 / KD 36).
  - Requirements from the Ollama and LM Studio docs; LM Studio and Ollama step by step.
  - The `OLLAMA_MODELS` storage setting, a model-fit table and slowdown fixes.
- Both are cited. Ollama's library page confirms `qwen3:8b` is the same 5.2 GB file as `qwen3:8b-q4_K_M`.
- Checks: build 0 errors; no broken links in 40 pages. Both guides and the Local AI hub render at 360px and 1280px with no overflow and no placeholders.

**Findings**
- Removed an unsourced comparison with consumer GPU memory sizes from the 70B FAQ. That will come back once gpus.json is sourced.

---

### R-021 · 2026-12-01 · Data hub and two data pages

**Done**
- `/data/game-sens-values/`: yaw per game, cm/360 at 800 DPI and sensitivity 1, source and checked date, plus a method note, FAQ, changelog and CSV.
- `/data/llm-model-sizes/`: parameters, context, layers, KV heads × head size, KV cache per 1K tokens, and weight size at Q4_K_M, Q8_0 and 16-bit, with model card and config.json links, FAQ, changelog and CSV.
- `/data/` hub: dataset cards and a short note on how our data works. `HUBS_LIVE` now includes data, so "Data" appears in the header and the PSU breadcrumb links to it.
- `src/lib/csv.ts`: shared CSV helper. All three CSV endpoints use it, including the refactored `psu-tier-list.csv.ts`.
- Tools hub meta description now lists the new calculators.
- Checks: build 0 errors; 56 tests pass; no broken links in 38 pages. The 3 data pages and the hub render at 360px and 1280px with no overflow and no placeholders. The home page's Open data card now links all three datasets.

**Open**
- Phase 2 next: Can my PC run it (sourced game requirements), GPU AI specs (gpus.json), mini PC database (minipcs.json) and the 14 pillar guides.

---

### R-020 · 2026-12-01 · LLM VRAM calculator

**Done**
- `/tools/llm-vram-calculator/`.
  - Inputs: model, context length, GGUF quantization (Q3_K_M to F16), KV cache type (F16 or Q8_0) and GPU memory (8 to 48 GB).
  - Results: estimated total, weights, KV cache, a fits or short-by verdict, and a table of every quantization for the chosen settings.
  - Below the tool: the method, a "Not included" section, a model table with links to each config.json, FAQ and sources.
- Data: `src/data/llm-models.json`, 8 models:
  - Qwen3 4B, 8B, 14B and 32B
  - Llama 3.1 8B and Llama 3.3 70B
  - Phi-4
  - Mistral Small 3.1 24B
- Each model records:
  - parameters, context and license from its Hugging Face card
  - layers, KV heads and head size from its config.json (Phi-4 head size = hidden 5120 ÷ 40 heads)
- Schema: llmModels gained `layers`, `kvHeads`, `headDim`, `configSource` and an optional `contextNote`.
- Logic: `src/tools/llm-vram/logic.ts`.
  - Weights = params × bits per weight ÷ 8. Bits per weight are llama.cpp's measured values on Llama 3.1 8B, from the quantize README.
  - KV cache = 2 × layers × KV heads × head size × bytes per value × tokens (Raschka, "KV cache calculations").
  - Runtime buffers are not included; the page says so.
- Tests: 6 new; 56 in total. They include the cited Qwen3 8B example: 147,456 bytes per token, and about 4.5 GiB at 32,768 tokens.
- Checks: build 0 errors; 56 tests pass; no broken links in 35 pages. Renders at 360px and 1280px with no overflow and no placeholders, no script errors. Llama 3.3 70B at Q4_K_M with 32K context = 53.6 GB (42.8 weights + 10.7 KV), verified by hand.

**Findings**
- Gemma 3 and gpt-oss were left out: they use sliding-window attention on some layers, so the simple KV formula would overstate their cache.
- Meta's own Llama repos are gated, so their config.json values come from the unsloth mirrors. The model card links go to Meta's pages.
- Llama 3.3 70B: the Hugging Face page shows no parameter count, so "70B" comes from the official model name.

**Open**
- Phase 2 next: Can my PC run it (needs sourced game requirements), the data pages (game sensitivity values, LLM model sizes, GPU AI specs, mini PC database) and the pillar guides.

---

### R-019 · 2026-12-01 · PPI and electricity cost calculators

**Done**
- `/tools/ppi-calculator/` (keyword "ppi calculator", 2,900 / KD 36).
  - Inputs: resolution presets or custom width and height, plus diagonal size.
  - Results: PPI, pixel size in mm, aspect ratio, screen size in inches and cm, and the distance at which pixels blend together. That distance is where one pixel spans 1 arcminute, the 20/20 minimum angle of resolution per the AAO EyeWiki.
  - Below the tool: a table of common monitor sizes.
- `/tools/power-cost-calculator/` (keyword "electricity cost calculator", 3,600 / KD 37; catalog title changed to match).
  - Inputs: watts, hours per day, price per kWh and currency symbol.
  - Results: cost per year, month and day, and kWh per year. An optional second device shows the yearly saving and the payback time on its purchase price.
  - No device wattages are built in (no invented presets): the page tells users to measure with a plug-in meter.
- Logic: `src/tools/ppi-calculator/logic.ts` and `src/tools/power-cost/logic.ts`, both from the brief's formulas. 6 new tests; 50 in total.
- Checks: build 0 errors; 50 tests pass; no broken links in 34 pages. Both pages render at 360px and 1280px with no overflow and no placeholders, no script errors. Interaction checked:
  - 27-inch 4K = 163.2 PPI, pixels blend beyond 54 cm
  - 100 W, 24 h, $0.20/kWh = $175 a year; a 15 W device saves $149 a year, and a $200 device pays for itself in 1.3 years

**Findings**
- Semrush is unavailable (Anjam). Not needed for these pages: the keywords come from the plan.

**Open**
- Phase 2 next: LLM VRAM calculator (needs sourced model sizes and a documented KV-cache method), then Can my PC run it.
- Bottleneck: waiting on Anjam's choice of data source.

---

### R-018 · 2026-12-01 · Phase 2 start: RAID calculator

**Done**
- Anjam: "start Phase 2".
- `/tools/raid-calculator/` (keyword "raid calculator", 9,900 / KD 41). Covers RAID 0, 1, 5, 6 and 10, and ZFS RAIDZ1, RAIDZ2 and RAIDZ3.
  - Input is a drive count and size, or a comma-separated list for mixed sizes.
  - Results: usable TB and TiB, drives that can fail, efficiency, space spent on parity and space unused on larger drives, plus a table comparing every level for the same drives.
  - Below the tool: a formula table, plain-English level notes, FAQ and sources.
- Logic: `src/tools/raid-calculator/logic.ts` uses the brief's formulas. Minimum drives and fault tolerance come from Dell's RAID table (RAID 0/1/5/6/10) and the OpenZFS zpoolconcepts(7) manual (RAIDZ: minimum devices = parity + 1, survives P failures, holds about (N−P)×X). 7 new tests; 44 in total.
- Checks: build 0 errors; 44 tests pass; no broken links in 32 pages. Renders at 360px and 1280px with no overflow and no placeholders, no script errors. Interaction checked: 6 × 8 TB in RAIDZ2 gives 32 TB (29.1 TiB), survives 2; 4, 4 and 8 TB in RAID 5 gives 8 TB with 4 TB unused.

**Findings**
- Wording corrected before shipping: macOS shows decimal TB, so "TiB as Windows shows it", not "most operating systems". Removed an unsourced claim that RAID 10 rebuilds quickly.
- Bottleneck data, other leads checked: the Gamers Nexus mega charts are images only (no text FPS) and state no reuse terms.

**Open**
- Bottleneck: Anjam asked how to find a per-CPU FPS source. Options sent: ask TechPowerUp or Gamers Nexus for permission to use their data with credit (draft email offered), or Anjam copies figures by hand from one publisher's CPU and GPU reviews so both come from the same test suite.
- Phase 2 next: power cost and PPI calculators, then the LLM VRAM calculator.

---

### R-017 · 2026-12-01 · FPS calculator and benchmark dataset

**Done**
- **Dataset:** `src/data/benchmarks.json`, 144 records: 48 GPUs × 1080p, 1440p and 4K.
  - Source: Tom's Hardware GPU benchmarks hierarchy, rasterization table.
  - Test conditions: geometric-mean FPS across 11 games at Ultra (High in some), no upscaling or frame generation, tested with a Ryzen 7 9800X3D.
  - Five rows were re-read from the UK copy of the page and all matched.
- **Logic:** `src/tools/fps-calculator/logic.ts` (pure functions). 7 new tests, including data-integrity checks; 37 tests in total.
- **Page:** `/tools/fps-calculator/` (keyword "fps calculator", 12,100 / KD 19).
  - Calculator: pick a card from a dropdown grouped by NVIDIA, AMD and Intel, pick a resolution, and see the average FPS.
  - Results: whether that reaches a 60, 144 or 240 Hz monitor, bars for all three resolutions, the share of the fastest card, and the 4 nearest cards.
  - Below the tool: a sources and method section, a limits section, the full results table and an FAQ.
- Catalog: FPS calculator live.
- Checks: build 0 errors; 37 tests pass; no broken links in 31 pages. Renders at 360px and 1280px with no overflow and no placeholders; no script errors; the dropdown and resolution buttons work.

**Findings**
- TechPowerUp blocks automated fetching (robots), so its data can't be collected this way.
- The Tom's Hardware CPU hierarchy gives only relative percentages at 1080p, from a different 17-game suite. It has no FPS values and no CPUs older than Intel 12th gen.
- The two Tom's Hardware pages show different "last updated" dates (US: 24 June 2026; UK: 18 November 2026). The values match, so the dataset records only our checked date.

**Decisions**
- D-020: Hold the bottleneck calculator. There is no cited source of per-CPU FPS limits that matches the GPU data, and combining the CPU percentages with GPU FPS from a different game suite would be invented data (brief section 9). Options are in STATUS.

**Open**
- Bottleneck calculator: needs a CPU FPS source, or a different page format (see STATUS).
- Phase 1 is otherwise complete apart from the held Roblox page.

---

### R-016 · 2026-12-01 · PSU tier list

**Done**
- `/data/psu-tier-list/` (keyword "psu tier list", 12,100 searches). 20 ATX power supplies (750 to 1,350 W): 7 in tier A, 7 in B, 6 in C, none in D.
- **Data:** `src/data/psus.json` holds 20 records. Each has a Cybenetics report URL, report ID and report date, and stores:
  - hold-up time
  - AC loss to PWR_OK hold-up time
  - 12V ripple at full load (115V)
  - average efficiency (115V)
  - whether the report marks ATX 3.1 power excursion as met
- **Tier logic:** `src/tools/psu-tier-list/logic.ts`, a pure function with 7 new tests (30 tests in total). Limits come from Intel's ATX v3 design guide 336521 rev. 2.1a:
  - 12V ripple at most 120 mV (Table 4-6)
  - hold-up at least 12 ms required, 17 ms recommended (Table 4-8)
  - PWR_OK hold-up above 11 ms required, above 16 ms recommended (Table 4-10)
- **Tier rules:**
  - A: meets the recommended limits, with hold-up of at least 20 ms and ripple of 30 mV or less
  - B: meets the recommended limits, with ripple of 60 mV or less
  - C: meets the required limits only
  - D: misses a required limit
- **Each row shows** its measurements and a "Not higher:" line explaining what keeps it out of the next tier.
- **Page extras:**
  - tier filter and search
  - FAQ, with FAQ support added to DataLayout
  - Dataset schema
  - CSV download at `/data/psu-tier-list.csv`
  - a method section, a "What this list does not measure" section and a changelog
- **Breadcrumbs:** a crumb without a link now renders as plain text. DataLayout links "Data" only when the data hub is live.
- **Brief:** the psus.json shape in section 8 now matches D-019.
- **Checks:** build 0 errors; 30 tests pass; no broken links in 30 pages. The page renders at 360px and 1280px with no overflow and no placeholders. Schema: Dataset, BreadcrumbList and FAQPage. The filter and search work.

**Findings**
- Hardware Busters puts its measurements in chart images, so they can't be extracted as text. Cybenetics reports state every number as text.
- Older Cybenetics reports leave out protection results, so protections are not part of the tiers. The page says so.
- Spot-check: two records (MSI MAG A850GLS, be quiet! Pure Power 12 M) were re-read from their report PDFs, and all values matched.
- The Corsair SF750 Platinum report (2018, SFX) measures 11.6 ms hold-up. It was left out: it's an SFX unit tested before ATX v3.
- Hardware Busters publishes its own PSU tier list. We don't use it (D-014).

**Decisions**
- D-019: The PSU tier is derived, not stored. It comes from Cybenetics-measured hold-up, PWR_OK hold-up and 12V ripple, checked against Intel's ATX v3 limits. The tier A and B margins are our own and are stated on the page.

**Open**
- Grow the list (SFX units, 650 W and 1,000 W+ models).
- Batch 1C: benchmark dataset for the FPS and bottleneck calculators.

---

### R-015 · 2026-12-01 · Author bio

**Done**
- Author page bio, from Anjam's answers:
  - 20 years using PCs
  - runs the Dazzlit marketing agency and works with two other companies
  - master's degrees in IT and Marketing Management
  - mostly HP and Dell laptops (including HP EliteBook), sometimes desktops
  - has upgraded his laptops many times and run AI video generation on a local server
- Written in the third person ("Anjam Javed is…"), with no location, as he asked.
- Author box default bio set (no placeholder left). Author meta description updated.
- Pre-launch list: a Semrush backlink check for pconix.com once the Semrush API is back (Anjam).
- Checks: build 0 errors; no broken links in 29 pages.

**Open**
- Anjam to confirm "master's degrees" (two degrees) is accurate.
- Batch 1C continues with the PSU tier list.

---

### R-014 · 2026-12-01 · Cloudflare Pages live, author LinkedIn

**Done**
- Anjam connected Cloudflare Pages: https://pconix.pages.dev/ serves the new site. Checked: the home page loads with nav, tools and footer; noindex is present; canonicals point to pconix.com.
- `public/_headers`: `X-Robots-Tag: noindex` on `*.pages.dev`, so the preview copy stays out of search results after launch.
- Author: LinkedIn (https://www.linkedin.com/in/anjamjaved/) added to the Author page and to the ProfilePage schema as `sameAs` (`SITE.author.sameAs`).
- Home: the empty-card text now says "First pages coming soon" (the Open data card had said "guides").
- Checks: build 0 errors; 23 tests pass; no broken links in 29 pages.

**Findings**
- Anjam asked whether to switch to pconyx.com. Advice given: keep pconix.com, unless Search Console shows a manual action or security issue. Semrush backlink check skipped: Anjam says the Semrush API is down for now.
- Author bio: Anjam uses HP, Dell and Lenovo PCs. Background questions were sent to him; `[AUTHOR BIO]` stays until he answers.

**Decisions**
- None new.

**Open**
- Anjam: answer the bio questions; check Search Console Manual actions and Security issues for pconix.com.
- Batch 1C continues with the PSU tier list.

---

### R-013 · 2026-12-01 · Owner inputs and old URL map

**Done**
- Contact page now shows hello@pconix.com (owner provided).
- Old URLs: Anjam pointed to the live sitemap instead of a Search Console export. All five sub-sitemaps were read: 164 URLs (6 pages, 12 archives, 4 web stories, 142 posts). Saved with their handling in `docs/migration/old-urls.txt`.
- `public/_redirects`: 301s for /about-us/, /contact-us/, /privacy-policy-2/ and /blog/. /affiliate-disclosure/ and / keep the same URL.
- Author bio: a draft was sent to Anjam for review. The page keeps `[AUTHOR BIO]` until he approves it.

**Findings**
- Every old post is off-niche (laptop deals, chairs, headphones, Windows news, and sports and stock posts). None has a close equivalent on the new site.
- Cloudflare Pages `_redirects` supports only 301/302/303/307/308 and 200, not 410. The plan's "410 Gone" would need a Pages Function.

**Decisions**
- D-018: Redirect only old pages with a real equivalent (4 URLs). Old posts, categories and web stories return 404 rather than being redirected to unrelated pages, which Google treats as soft 404s. No Pages Function for 410s.

**Open**
- Anjam: approve or edit the author bio; connect Cloudflare Pages. A Search Console "Pages" export is optional; it would catch any old URL with links that is missing from the sitemap.
- Batch 1C continues with the PSU tier list.

---

### R-012 · 2026-12-01 · Phase 1C part 1: Fortnite sensitivity

**Done**
- Fortnite added to `games.json`: yaw 0.005555, applied to the X-Axis Sensitivity number. Source: csdb.gg converter table (CS2 1.5 = Fortnite 5.941 at 800 DPI).
- Cross-checked with a second source: mouse-sensitivity.com's 400 DPI range (5.1 to 20.6 for 20 to 80 cm/360) comes back to within 1 cm at this yaw. Both checks are now tests.
- New pair page `/tools/sens-converter/fortnite-to-valorant/` (keyword "fortnite to valorant sens", 720 / KD 14). Multiplier 0.0794; a Fortnite sensitivity of 8 is 0.635 in Valorant.
- Converter and eDPI titles, descriptions and catalog blurb now name Fortnite.
- Checks: build 0 errors; 23 tests pass; no broken links in 29 pages. Both converter pages render at 360px and 1280px with no overflow.

**Findings**
- The converter FAQ said Fortnite has no fixed angle per mouse count. That had no source and is now contradicted by two sources, so it was corrected.
- **Roblox:** no source found that states its angle per mouse count. The planned "roblox sens to valorant" page (2,400 / KD 11) stays unpublished.
- **Aimlabs:** its own support guide says you pick a Game Profile (for example Valorant or CS2) and enter your game's sensitivity, and Aimlabs converts it itself. There is no single yaw to convert with, so the converter FAQ now explains this and cites the guide.

**Decisions**
- D-017: Don't publish a numeric Aimlabs pair page. The keyword "aimlabs sens converter" (2,400 / KD 24) is answered with a cited how-to in the converter FAQ. A standalone how-to page can come later.

**Open**
- Batch 1C continues: benchmark dataset for the FPS and bottleneck calculators; PSU tier list from cited reviews.

---

### R-011 · 2026-12-01 · Phase 1B: comparisons + 2 hubs

**Done**
- Guide route `src/pages/[hub]/[slug].astro` serves MDX from `src/content/guides/` at `/<hub>/<id>/`: GuideLayout, table of contents when a page has 3 or more H2s, FAQ, and a Sources list. The guides schema now requires `h1`, `lede` and at least one source.
- Four comparisons, each with a verdict box, an at-a-glance table, FAQ and cited sources (checked 2026-12-01):
  - `/mini-pc/jellyfin-vs-plex/`
  - `/mini-pc/n100-vs-n150/` (Intel ARK specs)
  - `/mini-pc/proxmox-vs-unraid/` (Proxmox subscription and Unraid license prices from the vendors' pages)
  - `/local-ai/ollama-vs-lm-studio/`
- Hubs: `/mini-pc/` (keyword "homelab") and `/local-ai/` (keyword "local ai"). Each has a "Start here" path (live pages only), every planned page grouped by Learn, Compare and Buy, an overview and a link to the other hub. Shared component: `HubSections.astro`.
- Prose tables and the verdict box are styled in `global.css`.
- `HUBS_LIVE` is now Tools, Mini PC and Local AI, so all three appear in the header and footer.
- Checks: build 0 errors; 21 tests pass; no broken links in 28 pages. All 6 new pages render at 360px and 1280px with no overflow and no placeholders. Schema: Article, FAQPage and BreadcrumbList on the guides; CollectionPage on the hubs.

**Findings**
- An inline link from Ollama vs LM Studio to the unbuilt VRAM guide was caught by the link checker and removed. Related links and "Start here" steps already skip unbuilt pages.
- Removed claims that had no source (for example, that Plex is "more polished").

**Decisions**
- None new.

**Open**
- Batch 1C next: Fortnite, Roblox and Aim Lab conversion research; benchmark dataset; PSU tier list.
- Same owner items as R-009.

---

### R-010 · 2026-12-01 · Phase 1A: first tools

**Done**
- Live sensitivity converter at `/tools/sens-converter/`, built on `games.json`: cited yaw table, two worked examples computed from the data, tips, 5-question FAQ.
- Pair pages generated from `src/tools/sens-converter/pairs.ts`: `/valorant-to-cs2/` and `/cs2-to-valorant/`. Each has its own intro, a 10-row conversion table with cm/360, the multiplier, sources and FAQ.
- eDPI calculator (`/tools/edpi-calculator/`) with cm/360 and inches/360 per game.
- Dead pixel test (full screen, 9 colors, keyboard and tap controls), refresh rate test (frame timing, median-based, names the nearest standard rate), double click test (per-button counts, adjustable short-gap limit).
- Tools hub at `/tools/`: "Most used", all 12 planned tools grouped by use (unbuilt ones shown as "Coming soon", not linked), and an overview.
- `src/lib/catalog.ts`: every planned page with a `live` flag. Home, hubs, header and footer only link to built pages.
- `npm run check:links` (`scripts/check-links.mjs`): fails if any internal link points at a missing page.
- Tests: 21 passing (9 new for the screen tests).
- Checks: build 0 errors; no broken links in 22 pages. All 9 new or changed pages render at 360px and 1280px with no overflow and no errors. Each tool tested by clicking through it: CS2 1.6 = Valorant 0.503, eDPI 800 × 0.4 = 320 (40.8 cm/360 in Valorant), refresh test reads 60 Hz in the test browser, double click test flags a 0 ms gap, dead pixel test cycles colors and exits on Esc.

**Findings**
- Pro-player eDPI averages were left out: no cited source yet.
- Sensitivity pair pages for Fortnite, Roblox and Aim Lab still need a sourced conversion method; they stay unpublished.

**Decisions**
- D-016: Pages never link to unbuilt pages. Unbuilt items appear as "Coming soon" cards driven by `catalog.ts`.

**Open**
- Same owner items as R-009.

---

### R-009 · 2026-12-01 · Phase 0 complete

**Done**
- Six trust pages live in the build: About, Methodology, Author (`/author/anjam-javed/`), Affiliate disclosure, Privacy, Contact. Written as MDX in `src/content/pages/`, served by one catch-all route.
- Privacy page covers the AdSense-required points: third-party vendor cookies, Google's advertising cookies, and opt-out links.
- Search page at `/search/` (Pagefind UI in brand colors) and a 404 page. Search, 404 and demo pages are kept out of the search index and the sitemap.
- `src/data/games.json`: Valorant 0.07, Counter-Strike 2 0.022, Apex Legends 0.022, Overwatch 2 0.0066, each with a source URL and checked date.
- Checks: build 0 errors, 14 pages, 12 tests pass. All 6 trust pages render at 360px and 1280px with no overflow or errors. Search returns results.

**Findings**
- Amazon's operating agreement requires the exact sentence "As an Amazon Associate I earn from qualifying purchases." The footer used different wording; fixed site-wide.
- The best-known PSU tier list belongs to the PSU Cultists group (cultists.network). Republishing it as ours would copy their work.
- Yaw sources: CS2's 0.022 is the game's own `m_yaw` default; the other three come from a third-party converter site (csdb.gg). Good enough to cite, but a second source for each would be stronger.

**Decisions**
- D-013: Use Amazon's exact required disclosure sentence.
- D-014: PSU tier list will be our own, built from cited reviews. We will not copy the PSU Cultists list. Anjam can change this if he gets their permission.
- D-015: Per Anjam, move into Phase 1 automatically after Phase 0, pushing and recording each batch without stopping to ask.

**Open**
- Contact email and author bio are still `[PLACEHOLDER]`.
- Cloudflare Pages not connected; old URL list not received.

---

### R-008 · 2026-12-01 · Phase 0: project setup + layouts

**Done**
- Connected the GitHub repo `dazzlitco/PConix` (was empty) and set up the project from scratch: Astro 7.4, TypeScript (strict), MDX, sitemap, Pagefind search, Vitest. Fonts self-hosted through `@fontsource` packages.
- Added `src/styles/tokens.css` (brand tokens) and `global.css`, plus the content and data schemas in `src/content.config.ts`. Data records fail the build without a `source` URL and `checked` date. The 6 data files are empty for now.
- Built 6 layouts (Base, Home, Hub, Tool, Guide, Data) and 17 components: Header, Footer, Logo, Breadcrumbs, JsonLd, AdSlot, AffiliateButton, DisclosureNote, AuthorBox, ProductCard, QuickPicks, CompareTable, FaqList, Toc, RelatedLinks, ToolCallout, TierBadge.
- Built the sensitivity converter widget and the PSU tier table with filter and search. Converter math is in `src/tools/sens-converter/logic.ts` with 12 passing unit tests.
- Home page built from the template, without the Mini PC hub title block (per the brief). Demo pages for the other 4 layouts at `/demo/`.
- Structured data per layout: WebSite, CollectionPage, WebApplication, Article, Dataset, BreadcrumbList, FAQPage.
- Copied the brief, plan and templates into `docs/`. Added `CLAUDE.md` (working rules), `README.md`, `.nvmrc`, `robots.txt`, `_redirects` (empty), favicon.
- Checks: `npm run build` passes with 0 errors and 0 warnings; 6 pages built and indexed for search. All 5 page types render at 360px and 1280px with no sideways scrolling and no console errors. Converter checked: 0.35 Valorant = 1.114 CS2, 46.7 cm/360, accepts "0,5" as a decimal. Tier filter and search checked.

**Findings**
- Astro is now on version 7 and needs Node 22.23.4 or newer; pinned in `.nvmrc` and `package.json`.
- The official Astro starter templates download from a site this workspace cannot reach, so the project was set up by hand from npm.

**Decisions**
- D-011: Whole site carries `noindex` until launch (`SITE.noindex` in `src/lib/site.ts`), so a half-built site on a preview URL cannot be indexed.
- D-012: The GitHub repo is now the source of truth for all project files, including these records.

**Open**
- Cloudflare Pages not connected yet.
- Demo yaw values (Valorant 0.07, CS2 0.022, Apex 0.022, OW2 0.0066) still need cited sources before the live converter ships.
- Contact email, author bio, logo, old URL list.

---

### R-007 · 2026-11-28 · Niche scope review

**Done**
- Reviewed whether to narrow PConix to a single micro-niche.
- Option considered: Mini PCs & Homelab only, with homelab tools (RAID, power cost, mini PC database) and Local AI as a sub-section. Strongest supporting data: "homelab" 6,600 / KD 26, "jellyfin vs plex" 5,400 / KD 27, many mini PC long-tails at KD 7–17.
- Trade-off noted: dropping the gaming tools gives up the largest search volume (sens converter 33,100, bottleneck calculator 27,100, PSU tier list 12,100).

**Decisions**
- D-010: Keep the plan as it is: PC tools + Local AI + Mini PC & Homelab, 55 pages. No changes to the plan, brief, templates or prompts.

**Open**
- Same as R-006.

---

### R-006 · 2026-11-17 · Handoff pack

**Done**
- Confirmed the plan doc and the 5 templates were unchanged since Nov 4.
- Exported the plan as `DEVELOPMENT_PLAN.md`, with the site map and roadmap rewritten as text.
- Converted the 5 canvas templates to standalone HTML (`templates/home.html`, `hub.html`, `tool.html`, `guide.html`, `data.html`). The sensitivity converter and PSU tier filter now run on plain JavaScript.
- Tested all 5 in a browser at 1280px and 390px: no errors, no sideways scrolling. Converter results checked by hand (0.35 Valorant = 1.114 CS2; 46.7 cm/360 at 800 DPI).
- Wrote `BUILD_BRIEF.md` (technical spec), `PROMPTS.md` (kickoff, session start/end, 9 build prompts, recovery prompt) and `00_START_HERE.md` (upload list and order).

**Findings**
- Fortnite and Roblox sensitivity scales are not a simple linear yaw; their pair pages need a sourced conversion method before publishing.

**Decisions**
- D-008: The site may be built by another AI from the handoff pack. `BUILD_BRIEF.md` overrides other files where they disagree.
- D-009: Every number in data files carries a source URL and a checked date; unsourced records are left out.

**Open**
- Hub title block in the home hero: the brief assumes it moves back to the Mini PC hub unless Anjam says otherwise.
- GitHub repo URL, old URL list from Search Console, contact email, author bio, logo file.

---

### R-005 · 2026-11-04 · Project records

**Done**
- Created `RECORD_REGISTER.md` (this file) and `STATUS.md`.
- Back-filled sessions R-001 to R-004.

**Agreed process**
- Both files are updated at the end of every session.
- Both files go into the repository root once the GitHub repo is provided.

**Waiting on**
- GitHub repository URL from Anjam.

---

### R-004 · 2026-11-04 · Brand alignment

**Done**
- Reviewed the live pconix.com (still the old WordPress theme).
- Took the brand from it: crimson `#B81B47`, black and white, Poppins headings, Source Sans Pro body, "PConix" wordmark, black footer.
- Restyled all 5 templates to that brand. Numbers in tools and tables stay in IBM Plex Mono.
- Kept Anjam's own canvas edit: the Hub title block now sits inside the Home hero; the Hub starts at "Start here".

**Decisions**
- D-007: Keep the new menu (Tools, Mini PC & Homelab, Local AI, Data). The old menu (gaming laptops, chairs, cooling pads) does not fit the new plan.

**Open**
- Was the Hub title block move into the Home hero intended? If not, move it back.
- Real logo file needed to replace the text wordmark.

---

### R-003 · 2026-11-04 · Page inventory + templates

**Done**
- Counted planned pages: 40 keyword pages + 4 hubs + 4 data pages + home + 6 trust pages = **55**.
- Added "Hubs, data and core pages (41–55)" to the development plan, with fresh Semrush data.
- Designed 5 page templates on a design canvas: Home, Hub, Tool (working sensitivity converter), Buying guide, Data table (PSU tier list with working filter).

**Findings**
- "homelab" has 6,600 US searches at KD 26: target for the Mini PC hub.
- "mini pc" (49,500, KD 74) is a long-term target only.
- The 4 data pages have almost no search demand; they exist for links and to power tools.

**Decisions**
- D-005: Mini PC hub targets "homelab" first.
- D-006: All 55 pages share 5 layouts.

---

### R-002 · 2026-11-04 · Demand validation + plan

**Done**
- Validated every cluster with Semrush US data (keyword volumes, difficulty, top-10 results).
- Researched affiliate programs (Amazon, Minisforum, Beelink, GEEKOM, GMKtec, Newegg, RunPod).
- Wrote the development plan doc: verdict, demand validation, site architecture, first 40 pages, tool specs, monetization, tech stack, roadmap, KPIs, sources.

**Findings**
- "psu calculator" is owned by manufacturers; "psu tier list" (12,100, KD 26) has a weak top 10.
- "sens converter" has 33,100 searches; game-pair pages are easy programmatic wins.
- Local AI demand is in software terms ("ollama vs lm studio" 1,900, KD 30), not hardware terms.
- Hardware affiliate rates are 2–2.5%, so ads and affiliate income are both needed.

**Decisions**
- D-002: Drop the PSU calculator as a lead tool; build the PSU tier list.
- D-003: Local AI pillar is software-led.
- D-004: Stack is Astro + Cloudflare Pages, deployed from GitHub.

---

### R-001 · 2026-10-28 · Niche selection

**Done**
- Reviewed why the old site failed: thin "best gaming PC/laptop" content against retailers and major publishers.
- Pulled Semrush data on about 80 candidate keywords.

**Decisions**
- D-001: Relaunch as a PC tools site (calculators, testers) with two money pillars: Local AI and Mini PC/Homelab. Move from WordPress to a static site.

---

## Decision log

| ID | Date | Decision | Session |
| --- | --- | --- | --- |
| D-031 | 2026-12-04 | Batch 4 keywords capped at KD 20 (lead and cluster); Batch 4 remapped from 10-competitor research; supersedes D-030's list | R-039 |
| D-030 | 2026-12-04 | Batch 4 = 25 pages (56–80) from Semrush data; build Priority A first; no tool that cannot measure honestly (mouse latency left out) | R-038 |
| D-029 | 2026-12-04 | Disavow all 2,030 spam referring domains (domain-level); keep appleworld.today; re-check monthly | R-037 |
| D-028 | 2026-12-02 | Titles stay within 60 characters; " \| PConix" is added only when it fits | R-035 |
| D-027 | 2026-12-02 | Roblox page live with a cm/360 matching tool; exact converter only after a controlled measurement | R-033 |
| D-026 | 2026-12-01 | Aimlabs: how-to page from Aimlabs' own guide + cm/360 check, no numeric converter (supersedes D-017) | R-031 |
| D-025 | 2026-12-01 | Bottleneck page measures the user's PC (PresentMon GPU Busy vs frame time); our 90%/75% cut-offs stated | R-030 |
| D-024 | 2026-12-01 | Apply to AdSense after steady search traffic, not at launch | R-029 |
| D-023 | 2026-12-01 | MS-01 review ships as a spec-based overview at /mini-pc/minisforum-ms-01/ until hands-on testing is possible | R-028 |
| D-022 | 2026-12-01 | Can my PC run it: GPU compared within one benchmark table; bar = weakest listed card in table; CPU never auto-judged | R-027 |
| D-021 | 2026-12-01 | Buying guides pick on published specs, cited benchmarks and launch prices only (no testing claims) until we test | R-024 |
| D-020 | 2026-12-01 | Hold the bottleneck calculator until a CPU FPS source matches the GPU data; no combining mismatched suites | R-017 |
| D-019 | 2026-12-01 | PSU tier derived from Cybenetics hold-up, PWR_OK and 12V ripple vs Intel ATX v3 limits; never stored | R-016 |
| D-018 | 2026-12-01 | Old URLs: 301 only real equivalents (4); off-niche posts return 404, no 410 function | R-013 |
| D-017 | 2026-12-01 | No numeric Aimlabs pair page; Aimlabs converts natively, answered with a cited FAQ | R-012 |
| D-016 | 2026-12-01 | Never link to unbuilt pages; show them as Coming soon via catalog.ts | R-010 |
| D-015 | 2026-12-01 | Build Phase 1 automatically after Phase 0; push and record each batch | R-009 |
| D-014 | 2026-12-01 | Own PSU tier list from cited reviews; do not copy PSU Cultists' list | R-009 |
| D-013 | 2026-12-01 | Exact Amazon disclosure sentence site-wide | R-009 |
| D-012 | 2026-12-01 | GitHub repo is the source of truth for all project files | R-008 |
| D-011 | 2026-12-01 | Site-wide noindex until launch | R-008 |
| D-010 | 2026-11-28 | Keep the three-part plan; no single micro-niche | R-007 |
| D-009 | 2026-11-17 | Every data value has a source URL and checked date | R-006 |
| D-008 | 2026-11-17 | Build may be handed to another AI; BUILD_BRIEF.md overrides | R-006 |
| D-007 | 2026-11-04 | Keep the new menu; drop the old gaming-product menu | R-004 |
| D-006 | 2026-11-04 | All pages share 5 layouts | R-003 |
| D-005 | 2026-11-04 | Mini PC hub targets "homelab" first | R-003 |
| D-004 | 2026-11-04 | Astro + Cloudflare Pages from GitHub | R-002 |
| D-003 | 2026-11-04 | Local AI pillar is software-led | R-002 |
| D-002 | 2026-11-04 | PSU tier list replaces PSU calculator | R-002 |
| D-001 | 2026-10-28 | Tools site + Local AI + Mini PC/Homelab, static site | R-001 |

---

## Entry template

```markdown
### R-### · YYYY-MM-DD · Session title

**Done**
- 

**Findings**
- 

**Decisions**
- D-###: 

**Open**
- 
```
