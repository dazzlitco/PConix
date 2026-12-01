# PConix Status

**Last updated:** 2026-12-01 (session R-009)
**Phase:** 0 · Setup complete (except owner items below). Phase 1 · Tools starting.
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
| Layouts and components | Done: 6 layouts, 17 components |
| Home page | Built |
| Trust pages | Built (2 placeholders: contact email, author bio) |
| Search and 404 | Built |
| Data | `games.json` sourced (4 games); other 5 files empty |
| Cloudflare Pages | Not connected |
| Indexing | Blocked site-wide until launch (`SITE.noindex = true`) |
| Live site | Old WordPress theme still on pconix.com |

## Waiting on the owner

- [ ] Connect Cloudflare Pages to the repo: build command `npm run build`, output `dist`. Use the `*.pages.dev` preview URL; keep pconix.com on WordPress for now
- [ ] Contact email (Contact page)
- [ ] Short author bio (Author page)
- [ ] Logo file (optional)
- [ ] Old URL list from Google Search Console, and a manual-actions check (before launch)
- [ ] Have a lawyer or a policy generator review the Privacy page before launch, especially for EU/UK visitors

## Placeholders on built pages

| Page | Placeholder |
| --- | --- |
| /contact/ | [CONTACT EMAIL] |
| /author/anjam-javed/ | [AUTHOR BIO] |
| / (home) | "Updated [DATE]" in Latest guides, until guides exist |

## Next up (Phase 1, building now)

- [ ] Live sensitivity converter at /tools/sens-converter/ + Valorant↔CS2 pair pages
- [ ] eDPI calculator; dead pixel, refresh rate and double click tests
- [ ] Tools hub at /tools/
- [ ] Four comparisons: Jellyfin vs Plex, Ollama vs LM Studio, N100 vs N150, Proxmox vs Unraid
- [ ] Mini PC & Homelab and Local AI hubs
- [ ] Research: Fortnite, Roblox and Aim Lab conversion methods; benchmark dataset for FPS/bottleneck; PSU reviews for our own tier list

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
| Tools | 12 | 0 |
| Data pages (incl. PSU tier list) | 5 | 0 |
| Programmatic sens pairs | 5 | 0 |
| Comparisons | 4 | 0 |
| Guides | 9 | 0 |
| Buying guides | 8 | 0 |
| Reviews | 1 | 0 |
| Hubs | 4 | 0 |
| Home | 1 | 1 |
| Trust pages | 6 | 6 |
| **Total** | **55** | **7** |
