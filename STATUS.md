# PConix Status

**Last updated:** 2026-12-01 (session R-008)
**Phase:** 0 · Setup, in progress. Project and layouts done; Cloudflare, trust pages and data next.
**History:** see [RECORD_REGISTER.md](RECORD_REGISTER.md)

This file shows where the project stands right now. It is rewritten at the end of every session.

---

## At a glance

| Item | State |
| --- | --- |
| Niche | PC tools + Local AI + Mini PC/Homelab (decided; reconfirmed Nov 28) |
| Plan, brief, templates | Done, in `docs/` |
| GitHub repo | `dazzlitco/PConix`, source of truth |
| Project setup | Done: Astro 7, TypeScript, MDX, sitemap, Pagefind, Vitest |
| Layouts and components | Done: 6 layouts, 17 components, matching the templates |
| Home page | Built (placeholder "Latest guides" until guides exist) |
| Tools | Sens converter widget built (demo data); PSU tier table built (demo rows) |
| Data files | Schemas done; all 6 files empty |
| Cloudflare Pages | Not connected |
| Indexing | Blocked site-wide until launch (`SITE.noindex = true`) |
| Live site | Old WordPress theme still on pconix.com |

## Review the layouts

After Cloudflare is connected, open the preview URL and go to `/demo/` for the hub, tool, guide and data layouts. The home page is at `/`.

## Waiting on the owner

- [ ] Connect Cloudflare Pages to the repo: build command `npm run build`, output `dist`. Keep pconix.com on WordPress for now; use the `*.pages.dev` preview URL
- [ ] Contact email and a short author bio
- [ ] Logo file (optional; text wordmark used until then)
- [ ] Old URL list from Google Search Console, and a manual-actions check (needed before launch)

## Next up

- [ ] Trust pages: About, Methodology, Author, Affiliate disclosure, Privacy, Contact (Prompt 3)
- [ ] Hub index pages for /tools/, /mini-pc/, /local-ai/, /data/ so nav links resolve
- [ ] games.json with cited yaw values, then the live sensitivity converter page (Prompts 4–5)
- [ ] Start compiling psus.json for the PSU tier list
- [ ] Search page at /search/ (Pagefind UI)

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
| Tools | 12 | 0 (converter widget ready) |
| Data pages (incl. PSU tier list) | 5 | 0 (tier table ready) |
| Programmatic sens pairs | 5 | 0 |
| Comparisons | 4 | 0 |
| Guides | 9 | 0 |
| Buying guides | 8 | 0 |
| Reviews | 1 | 0 |
| Hubs | 4 | 0 |
| Home | 1 | 1 |
| Trust pages | 6 | 0 |
| **Total** | **55** | **1** |
