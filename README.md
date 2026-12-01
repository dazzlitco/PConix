# PConix

Source for [pconix.com](https://pconix.com): free PC tools and calculators built on cited data, plus buying guides for mini PCs, home servers and local AI.

Built with [Astro](https://astro.build), deployed on Cloudflare Pages.

## Run it

```sh
npm install
npm run dev      # local dev server
npm run build    # type check, build to dist/, build the search index
npm test         # tool logic unit tests
```

## Where things are

| Path | What |
| --- | --- |
| `STATUS.md` | Current state of the project |
| `RECORD_REGISTER.md` | Log of every working session and decision |
| `docs/` | Build brief, development plan, approved HTML templates |
| `src/layouts/` | Home, Hub, Tool, Guide and Data layouts |
| `src/components/` | Shared page parts |
| `src/tools/` | Tool logic and widgets |
| `src/content/` | Guides, hub overviews and trust pages (Markdown/MDX) |
| `src/data/` | Sourced datasets (JSON) |
| `public/_redirects` | Old-URL and affiliate redirects |

## Cloudflare Pages settings

- Build command: `npm run build`
- Output directory: `dist`
- Node version: 22.23.4 or newer (pinned in `.nvmrc`)
