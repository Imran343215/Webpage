# Webscape Studio

A modern, animated landing page built with **Next.js 14** (App Router) + **Framer Motion**.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production

```bash
npm run build
npm start
```

## What changed in this redesign

- Scroll-scrubbed statement, pinned horizontal "Pillars" section, magnetic buttons, cursor glow, scroll progress bar and film grain.
- New **Our Work** showcase with 3D-tilt previews and live links to
  [hairsncares.com](https://www.hairsncares.com/) and [nick-mu.vercel.app](https://nick-mu.vercel.app/).
- New files: `components/{Showcase,Pillars,TextReveal,Magnetic}.jsx`, `app/showcase.css`.

## Themes & admin (v2)

- `/admin` — static login (see `app/admin/page.js`), live theme gallery, device preview and effect toggles.
- 6 themes in `app/themes.css` + `lib/themes.js`: nexus, terminal, aurora, solar, ivory, synth.
- Each theme has its own canvas hero animation in `lib/fx.js`.
- Preview any theme with `/?theme=<id>`. Default for all visitors: `NEXT_PUBLIC_DEFAULT_THEME=<id>`.
- New sections: Tech orbit, animated terminal demo, Pricing.
