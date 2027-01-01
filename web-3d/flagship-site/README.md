# Aurora Studio — Flagship Site

Production-grade marketing site built with **Next.js 15 (App Router) + React Three Fiber + drei + three.js + zustand**.

This is the capstone flagship project from the `web-3d` course (session 150, exercise 7): performance budget, SEO, accessibility, fallbacks and deployment config included.

## Features

- **3D hero scene** — procedural aurora scene (icosahedron core, torus rings, starfield) with zero external assets
- **Client-only canvas** — `next/dynamic` + `ssr: false`, so the 3D bundle never blocks SSR or LCP
- **Graceful fallbacks** — WebGL2/WebGL feature detection; `prefers-reduced-motion` users get a static aurora gradient instead of the canvas
- **SEO** — full metadata, Open Graph/Twitter cards, JSON-LD structured data, semantic HTML alongside the canvas
- **Accessibility** — skip link, focus-visible styles, `prefers-reduced-motion` media query, keyboard-navigable links, `aria-label` on the canvas region
- **Performance budget** — `vercel.json` immutable caching for static assets, DPR capped at 1.75, fog + low-poly geometry
- **Static routes** — home, work, about, blog index + posts, contact — all statically generated

## Run

```bash
cd web-3d/flagship-site
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the production build
```

## Structure

```
app/                  # App Router pages + root layout + globals.css
components/
  Scene3D.tsx         # client wrapper: WebGL/reduced-motion detection + dynamic import
  HeroScene.tsx       # the R3F canvas and scene contents
lib/
  config.ts           # site config, projects, posts, JSON-LD
  types.ts            # shared types
vercel.json           # CDN cache headers for hashed/static assets
```

## Performance notes

- The canvas chunk is split via `next/dynamic` — initial HTML/JS stays small.
- `dpr={[1, 1.75]}` caps pixel ratio on high-DPI screens.
- Geometry is procedural (no GLB downloads) — nothing to fetch, nothing to 404.
- All non-hero content is real HTML, so SEO and no-JS users lose nothing.
