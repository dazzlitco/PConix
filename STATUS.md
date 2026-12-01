# PConix Status

**Last updated:** 2026-12-01 (session R-026)
**Phase:** 2 · Pillars, started. Phase 1: 15 of 17 pages live (bottleneck calculator and Roblox page held). Phase 2: RAID, PPI, electricity cost and LLM VRAM calculators, Data hub and 2 more data pages live.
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
| Tools live | Sens converter, 3 pair pages, eDPI, FPS calculator, RAID, PPI, electricity cost and LLM VRAM calculators, dead pixel, refresh rate, double click |
| Comparisons live | Jellyfin vs Plex, N100 vs N150, Proxmox vs Unraid, Ollama vs LM Studio |
| Hubs live | Tools, Mini PC & Homelab, Local AI, Data |
| Data | `games.json` sourced (5 games, incl. Fortnite); `psus.json` 20 Cybenetics records; `benchmarks.json` 144 rows (48 GPUs, Tom's Hardware); `llm-models.json` 8 models; `gpus.json` 25 cards; `minipcs.json` 6 mini PCs |
| Link check | `npm run check:links`: 0 broken |
| Cloudflare Pages | Live at https://pconix.pages.dev/ (preview, noindex) |
| Indexing | Blocked site-wide until launch (`SITE.noindex = true`) |
| Live site | Old WordPress theme still on pconix.com |

## Waiting on the owner

- [x] Cloudflare Pages connected: https://pconix.pages.dev/
- [x] Author bio live (confirm the master's degrees wording)
- [ ] Check Search Console Manual actions and Security issues for pconix.com
- [ ] Backlink profile check for pconix.com in Semrush once its API is back (before launch)
- [ ] Logo file (optional)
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
- [ ] Held: Roblox to Valorant (no cited yaw source)
- [ ] Held: bottleneck calculator (D-020). Options for Anjam:
  1. Wait for a source with per-CPU FPS limits that matches the GPU data
  2. Ship it as a guide instead: how to check whether your CPU or GPU limits FPS (the GPU usage method), plus the cited CPU and GPU rankings, with no fake percentage

## Next up (Phase 2)

- [x] RAID calculator (R-018)
- [x] PPI and electricity cost calculators (R-019)
- [x] LLM VRAM calculator (R-020)
- [ ] Can my PC run it
- [x] Data hub, game sensitivity values, LLM model sizes (R-021)
- [x] GPU AI specs (R-023)
- [x] Mini PC database (R-026)
- [ ] Phase 2 guides: VRAM, Windows install (R-022), best GPU and budget GPU for AI (R-024), 3 LLM guides (R-025), 7 mini PC guides (R-026) done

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
| Tools | 12 | 10 |
| Data pages (incl. PSU tier list) | 5 | 5 |
| Programmatic sens pairs | 5 | 3 |
| Comparisons | 4 | 4 |
| Guides | 9 | 6 |
| Buying guides | 8 | 8 |
| Reviews | 1 | 0 |
| Hubs | 4 | 4 |
| Home | 1 | 1 |
| Trust pages | 6 | 6 |
| **Total** | **55** | **47** |
