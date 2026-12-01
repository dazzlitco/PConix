# PConix Status

**Last updated:** 2026-12-01 (session R-014)
**Phase:** 1 · Tools, in progress. Batches 1A (first tools) and 1B (comparisons + 2 hubs) done; 1C (sens research, benchmark data, PSU tier list) next.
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
| Trust pages | Built (1 placeholder: author bio, draft with Anjam) |
| Search and 404 | Built |
| Tools live | Sens converter, 3 pair pages, eDPI, dead pixel, refresh rate, double click |
| Comparisons live | Jellyfin vs Plex, N100 vs N150, Proxmox vs Unraid, Ollama vs LM Studio |
| Hubs live | Tools, Mini PC & Homelab, Local AI |
| Data | `games.json` sourced (5 games, incl. Fortnite); other 5 files empty |
| Link check | `npm run check:links`: 0 broken |
| Cloudflare Pages | Live at https://pconix.pages.dev/ (preview, noindex) |
| Indexing | Blocked site-wide until launch (`SITE.noindex = true`) |
| Live site | Old WordPress theme still on pconix.com |

## Waiting on the owner

- [x] Cloudflare Pages connected: https://pconix.pages.dev/
- [ ] Answer the bio questions (background); LinkedIn added
- [ ] Check Search Console Manual actions and Security issues for pconix.com
- [ ] Backlink profile check for pconix.com in Semrush once its API is back (before launch)
- [ ] Logo file (optional)
- [x] Old URL list: taken from the sitemap, 164 URLs in `docs/migration/old-urls.txt`, 4 redirects (D-018)
- [ ] Optional: Search Console Pages export and a manual-actions check (before launch)
- [ ] Have a lawyer or a policy generator review the Privacy page before launch, especially for EU/UK visitors

## Placeholders on built pages

| Page | Placeholder |
| --- | --- |
| /author/anjam-javed/ | [AUTHOR BIO] |

## Next up (Phase 1)

- [x] Batch 1A: sens converter + 2 pair pages, eDPI, dead pixel, refresh rate and double click tests, Tools hub
- [x] Batch 1B: Jellyfin vs Plex, Ollama vs LM Studio, N100 vs N150, Proxmox vs Unraid; Mini PC & Homelab and Local AI hubs
- [ ] Batch 1C: Fortnite done (Fortnite to Valorant live); Roblox held (no source); Aimlabs answered in FAQ (D-017); benchmark dataset for FPS and bottleneck calculators; PSU tier list from cited reviews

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
| Tools | 12 | 5 |
| Data pages (incl. PSU tier list) | 5 | 0 |
| Programmatic sens pairs | 5 | 3 |
| Comparisons | 4 | 4 |
| Guides | 9 | 0 |
| Buying guides | 8 | 0 |
| Reviews | 1 | 0 |
| Hubs | 4 | 3 |
| Home | 1 | 1 |
| Trust pages | 6 | 6 |
| **Total** | **55** | **22** |
