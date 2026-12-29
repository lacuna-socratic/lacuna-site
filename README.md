# Lacuna website

The site for [Lacuna](https://github.com/lacuna-socratic/lacuna) at https://lacunamethod.net. Lacuna itself (the vault, engine, skills and Claude Code plugin) lives in that repo; this one holds only the website, so the plugin repo stays small and free of videos.

React, Vite, TypeScript, Tailwind and Framer Motion. Three pages: Home (`index.html`), Install (`install.html`) and Technicals (`technicals.html`).

```bash
npm ci
npm run dev      # local preview
npm run build    # static site in dist/
```

The public name, web address and tagline are in `src/brand.ts`: change them there and rebuild. The build also writes each page's text into its HTML (`scripts/prerender.mjs`), so search engines and AI assistants can read it without JavaScript.

CI builds it on every push. Cloudflare Pages builds and hosts it at https://lacunamethod.net: production branch `main`, root directory `/` (the repo root), build command `npm ci && npm run build`, output directory `dist`, environment variable `NODE_VERSION` = `22`.

## Private stats page

`/admin` is a private dashboard behind Cloudflare Access. Setup and how it works: [ADMIN.md](ADMIN.md).

## Videos

Lacuna's own clips live in `public/videos/` and are copied to `dist/videos/` on build. The site loads nothing from another server; `public/_headers` enforces that with a Content Security Policy.

- `hero.mp4`: hero background (H.264, 1080p, about 3 Mbps, no audio; keep it under 5 MB)
- `graph-square.mp4`: the square clip above the scroll-revealed text, a note graph growing (made-up notes)
- `search.mp4`, `miss.v2.mp4`, `gap.v2.mp4`, `dashboard.mp4`: the How it works clips, real script output on a demo vault with made-up notes. Give a changed clip a new name (`.v3`), since browsers keep the old one for a week. Each has a zoomed-in `-phone` cut that screens under 768px get instead.
- `graph-wide.mp4`: the Get Lacuna background

`public/demo.gif` is the animated demo the GitHub README shows (same made-up notes). No page here uses it, so check the README before renaming or removing it.

The method and copy come from `.lacuna/docs/METHOD.md` in the Lacuna repo and the vault's own docs. The marketplace name and the one line for other AIs are in `src/lib/utils.ts`.
