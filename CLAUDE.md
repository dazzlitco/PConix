# PConix: working rules

Static Astro site for pconix.com (free PC tools + Local AI + Mini PC & Homelab guides). Owner: Anjam Javed.

## Read first, every session
1. `STATUS.md`: where the project stands and what is next.
2. The newest entries in `RECORD_REGISTER.md`.
3. `docs/BUILD_BRIEF.md`: the spec. It overrides every other file.
4. `docs/DEVELOPMENT_PLAN.md`: keywords, the 55-page list and priorities. `docs/templates/` holds the approved designs.

## Rules
- Never invent prices, specs, benchmarks, test results or reviews. Use `[PLACEHOLDER]` and list what is missing in STATUS.md.
- Every data record in `src/data/` carries a real `source` URL and a `checked` date (enforced by `src/content.config.ts`).
- Colors and fonts come only from `src/styles/tokens.css`.
- Tool math lives in `src/tools/<tool>/logic.ts` as pure functions with tests in `tests/`.
- Launched 2026-12-01 (R-029): `SITE.noindex` is `false`. Keep it that way unless Anjam says otherwise. Use the page-level `noindex` prop only for pages that should stay out of search (for example /search/).
- `*.pages.dev` stays noindex through `public/_headers`.
- Never link to an unbuilt page. Set `live: true` in `src/lib/catalog.ts` when a page ships, and add hubs to `HUBS_LIVE`.

## Commands
- `npm run dev` · `npm run build` (type check + build + search index) · `npm test` · `npm run check:links` (after build)

## End of every session
1. Add a new entry at the top of `RECORD_REGISTER.md` (next R-### ID; never edit past entries) and any new D-### decisions.
2. Rewrite `STATUS.md`.
3. `npm run build`, `npm test` and `npm run check:links` must pass.
4. Commit and push to GitHub (`dazzlitco/PConix`).
