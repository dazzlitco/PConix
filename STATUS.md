# PConix Status

**Last updated:** 2026-12-05 (session R-064)
**Batch 4 drafts: all 25 pages (#56–#80) drafted** on separate `draft/*` branches (R-040 to R-064). Publishing on hold until Anjam says so. On merge: resolve register/STATUS/catalog/minipcs.json/content.config/global.css conflicts, re-add the DPI test link in #60, link #64 MS-A1 to #63 Proxmox Backup Server, link the mouse tests (#56, #60, #65) to each other, link the screen tests (#58, #67, #71, #74, #75, #79) to each other (and restore the inline backlight bleed link in #74), link #66 GPU passthrough with #63 and #64, link #68 with #61, link #69 with #63 and #66, link #72 to #63 and #69, link #73 with #62 HexOS, link #76 Proxmox vs Docker with #63, #66, #69, #70 and #72, link #77 OCuLink eGPU with #64 and #66, link #78 Proxmox alternatives with #62, #70 and #76, and link #80 with #68 best Ollama models and #77 OCuLink eGPU. #62 HexOS prices are holiday-sale prices ending 2026-12-31: update in January. **Prices to recheck before publishing:** #73 2-bay NAS, #77 OCuLink docks/mini PCs and #80 RTX 5060 Ti/5070 Ti street prices (all checked 2026-12-05). **#78:** recheck free ESXi status and whether XCP-ng 9.0 has shipped. **#74 HDR test:** the clip needs a check on a real HDR monitor and on Apple devices. **#75 frame skipping test:** camera check to try on a high-refresh monitor; own example photos wanted. **#70 pfSense vs OPNsense:** pfSense 26.10 was announced but not released on 2026-12-05; update when it ships. **Data:** add the RTX 5060 Ti 16GB bandwidth (448 GB/s) to `gpus.json` with a Wikipedia source. **Planned refresh (D-032):** about a month after going live, expand #59, #61, #64 and #66 using GSC data, and re-copy the Ollama library for #68. **Next:** Anjam's reviews of the drafts, then merging and publishing.
**Phase:** 3 · Scale. **All 55 pages live.** Phases 1–3 content done except Roblox to Valorant live with a cm/360 matching tool (D-027); an exact converter follows the measurement test. Aimlabs how-to page live (D-026). Bottleneck calculator live as a checker (D-025). **Launched 2026-12-01:** indexing on, demo pages removed. **pconix.com is live on Cloudflare (R-036)** and indexable. **Full-site audit done (R-035):** SEO audit 0 errors, mobile Lighthouse 99–100 with CLS 0, 0 device issues at 5 widths.
**History:** see [RECORD_REGISTER.md](RECORD_REGISTER.md)

This file shows where the project stands right now. It is rewritten at the end of every session.

---

## At a glance

| Item | State |
| --- | --- |
| Niche | PC tools + Local AI + Mini PC/Homelab |
| Plan, brief, templates | In `docs/` |
| GitHub repo | `dazzlitco/PConix`, source of truth |
| Project setup | Done: Astro 7, TypeScript, MDX, sitemap, Pagefind, Vitest |
| Layouts and components | Done: 6 layouts, 19 components |
| Home page | Built |
| Trust pages | Built, no placeholders |
| Search and 404 | Built |
| Tools live | Sens converter, 3 pair pages, eDPI, FPS calculator, Bottleneck calculator (checker), Can my PC run it, RAID, PPI, electricity cost and LLM VRAM calculators, dead pixel, refresh rate, double click |
| Comparisons live | Jellyfin vs Plex, N100 vs N150, Proxmox vs Unraid, Ollama vs LM Studio |
| Hubs live | Tools, Mini PC & Homelab, Local AI, Data |
| Data | `games.json` sourced (5 games, incl. Fortnite); `psus.json` 20 Cybenetics records; `benchmarks.json` 144 modern rows (48 GPUs) + 82 legacy rows (Tom's Hardware); `game-requirements.json` 7 games (Steam); `llm-models.json` 8 models; `gpus.json` 25 cards; `minipcs.json` 6 mini PCs |
| Link check | `npm run check:links`: 0 broken |
| SEO audit | `npm run check:seo`: 0 errors; every indexable page has 3+ inbound links; titles ≤ 60 chars (D-028) |
| Speed | Mobile Lighthouse 99–100, CLS 0 (font fallbacks + preloads) |
| Cloudflare Pages | Live at https://pconix.pages.dev/ (preview, noindex) |
| Indexing | On since 2026-12-01 (`SITE.noindex = false`); /search/ and *.pages.dev stay noindex |
| Live site | New site live at https://pconix.com/ (R-036) |

## Waiting on the owner

- [x] Cloudflare Pages connected: https://pconix.pages.dev/
- [x] Author bio live (confirm the master's degrees wording)
- [x] Search Console: no manual actions or security issues
- [x] Backlink profile checked (R-037): 2,030 of 2,031 linking domains are spam; disavow file ready in `docs/backlinks/`
- [ ] Upload `docs/backlinks/disavow-2026-12-04.txt` in Search Console (URL-prefix property `https://pconix.com/` needed) (Anjam)
- [ ] Monthly: check new referring domains in Semrush, extend and re-upload the disavow list
- [x] Logo and favicon from Anjam's icon (R-034, `docs/brand/`)
- [x] Old URL list: taken from the sitemap, 164 URLs in `docs/migration/old-urls.txt`, 4 redirects (D-018)
- [ ] Optional: Search Console Pages export and a manual-actions check (before launch)
- [ ] Have a lawyer or a policy generator review the Privacy page before launch, especially for EU/UK visitors

## Placeholders on built pages

| Page | Placeholder |
| --- | --- |

## Phase 1

- [x] Batch 1A: sens converter + 2 pair pages, eDPI, dead pixel, refresh rate and double click tests, Tools hub
- [x] Batch 1B: Jellyfin vs Plex, Ollama vs LM Studio, N100 vs N150, Proxmox vs Unraid; Mini PC & Homelab and Local AI hubs
- [x] Batch 1C: Fortnite to Valorant; Aimlabs answered in FAQ (D-017); PSU tier list (D-019); FPS calculator and benchmark dataset (R-017)
- [x] Roblox to Valorant: live with cm/360 method (R-033)
- [x] Bottleneck calculator: live as a checker (R-030, D-025)

## Phase 2 (complete)

- [x] RAID (R-018), PPI and electricity cost (R-019), LLM VRAM (R-020) calculators; Can my PC run it (R-027, D-022)
- [x] Data hub and all 5 data pages (R-016, R-021, R-023, R-026)
- [x] Guides: how much VRAM, install on Windows (R-022); best GPU and budget GPU for AI (R-024, D-021); 3 LLM guides (R-025); N150, Home Assistant, Plex, Jellyfin, home server, emulation, Proxmox requirements (R-026)

## Phase 3

- [x] Ryzen AI Max+ 395 for local AI; Minisforum MS-01 overview (D-023); TrueNAS hardware guide; Homelab ideas (R-028)
- [ ] Ongoing: refresh top pages; more sensitivity pairs; outreach (Anjam)
- [x] Keyword research for the next batch (R-038): plan in `docs/PLAN_BATCH_4.md`
- [x] Competitor research (R-039): 10 competitors; Batch 4 remapped to KD ≤ 20 (D-031)
- [ ] Next: draft Batch 4 Priority A one page at a time for Anjam's review: mouse DPI test, headphone test, ghosting test, thin clients for homelab, mouse button test, llama.cpp vs Ollama, HexOS, Proxmox Backup Server, Minisforum MS-A1, mouse scroll test
- [ ] Apply the 11 quick wins on existing pages (FPS calculator first) — see `docs/PLAN_BATCH_4.md`
- [ ] Decide how scheduled publishing works (publish date in front matter + daily Cloudflare rebuild)
- [ ] Grow datasets: more games in Can my PC run it (age-gated games need another official source), more PSUs and SFX units, more mini PCs with measured idle power
- [x] Bottleneck calculator live as a PresentMon checker (R-030, D-025)
- [x] Aimlabs how-to page (R-031, D-026)
- [x] Permission emails sent to TechPowerUp and Gamers Nexus (Anjam); waiting for replies, which would add a parts-based bottleneck mode
- [x] Roblox to Valorant page live, cm/360 method (R-033, D-027)
- [ ] Roblox measurement test: kit in `docs/roblox-test/` (R-032). Needs someone who plays Roblox (friend or freelancer); then add Roblox to games.json and an exact converter

## Launch checklist

- [x] Search Console: no manual actions, no security issues (Anjam)
- [x] Demo pages deleted; `SITE.noindex = false` (R-029)
- [x] Point pconix.com DNS to Cloudflare Pages (Anjam, R-036)
- [ ] Redirect www.pconix.com to pconix.com in Cloudflare, if www is used (Anjam)
- [ ] Submit `sitemap-index.xml` in Search Console and Bing (Anjam)
- [ ] GA4: Anjam to send the Measurement ID (G-XXXXXXX). Then add the tag, update the Privacy page and add a consent banner for EU/UK visitors
- [ ] AdSense: apply once there is steady search traffic (D-024)
- [ ] Privacy page review

## Brand

| Token | Value |
| --- | --- |
| Primary (crimson) | `#B81B47` |
| Primary hover | `#921539` |
| Primary on dark | `#F27499` |
| Selected tint | `#FBE8EE` |
| Text | `#111418` |
| Muted text | `#535A64` |
| Page background | `#F5F6F8` |
| Footer | `#000000` |
| Headings | Poppins 500–700 |
| Body | Source Sans 3 |
| Numbers and data | IBM Plex Mono |

## Page count

| Group | Planned | Built |
| --- | --- | --- |
| Tools | 12 | 12 |
| Data pages (incl. PSU tier list) | 5 | 5 |
| Programmatic sens pairs | 5 | 5 |
| Comparisons | 4 | 4 |
| Guides | 9 | 9 |
| Buying guides | 8 | 8 |
| Reviews (MS-01, as overview) | 1 | 1 |
| Hubs | 4 | 4 |
| Home | 1 | 1 |
| Trust pages | 6 | 6 |
| **Total** | **55** | **55** |
