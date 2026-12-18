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
  mybeautyworld.co.uk, pavilionbarbers.co.uk, thefragranceshop.co.uk, barakatfood.co.uk and efmedispa.com.
- New files: `components/{Showcase,Pillars,TextReveal,Magnetic}.jsx`, `app/showcase.css`.

## Themes & admin (v2)

- `/admin` — server-authenticated login, live theme gallery, device preview and effect toggles.
- 11 themes in `app/themes.css` + `lib/themes.js`: nexus, terminal, aurora, solar, ivory, synth, obsidian, glacier, verdant, coral, cobalt.
- Theme-matched, interactive canvas hero effects are managed in `lib/fx.js`.
- Preview any theme with `/?theme=<id>`.
- The selected site theme is saved in MongoDB database `webscape`, collection `site_settings`, and shared across visitors and devices.

### MongoDB and admin setup

Set these server-side environment variables in `.env.local` for development and in your hosting provider for deployment:

```env
MONGODB_URI=<Atlas driver connection string>
ADMIN_USERNAME=<your-admin-username>
ADMIN_PASSWORD=<a-strong-unique-password>
ADMIN_SESSION_SECRET=<at-least-32-random-characters>
```

The database and settings document are created when a theme is first applied. The MongoDB user needs read/write access, and the cluster must allow connections from your app host. The provided MongoDB URI connects to an existing Atlas cluster; it does not provision a separate Atlas project.

If Node reports `querySrv ECONNREFUSED`, use the cluster's standard seed-list connection string (`mongodb://...`) from Atlas instead of an SRV URI (`mongodb+srv://...`). Keep `.env.local` private and configure the same values in the deployed app. The admin credentials previously shown in the demo login should be replaced before deployment.
- Added sections: Services, industries served and the studio team, alongside the existing case studies, testimonials and contact CTA.
- Motion includes scroll reveals, staggered cards, hover lift, theme-reactive hero canvases and the existing pinned/scroll-scrubbed storytelling.

## Contact page

- `/contact`: 3-step enquiry form, tap-to-call / email / WhatsApp cards, office map, FAQ.
- Set your real phone, email, WhatsApp and address in `.env.local` (see `.env.example`) or `lib/site.js`.
- `tel:` opens the dialer, `mailto:` opens the mail app, `wa.me` opens WhatsApp (app on phones, WhatsApp Web/Desktop on computers).
- Chatbot: `components/Chatbot.jsx` (rule-based; edit `answer()` for your own replies).

## Live sites tab

- `/work`: index of all projects with category filter. `/work/[slug]`: detail page per project.
- Each detail page has a hero, stats, a section-by-section walkthrough with a sticky page map, key page links, features and an opt-in live preview (iframe; some sites block embedding).
- All project data lives in `lib/projects.js`. Add a project there (plus a `mock` palette) and its pages appear automatically.

## Trust sections (home page)

`TrustStrip` (count-up facts), `Quality` (animated gauges + launch checklist), `Compare` (vs templates / agencies), `Promise` (six commitments), `Planner` (project timeline estimator + free website audit). Edit the copy at the top of each file to match your real terms.

## Animation studio (/admin)

- 10 animations: 3 hero backgrounds (Quantum Knot, Hyperspace Warp, DNA Helix) + 7 site-wide effects (Comet Cursor Trail, Liquid Cursor, Click Burst, 3D Glare Tilt, Text Decode, Elastic Scroll, Cinematic Intro). Theme backgrounds can also be picked as the hero.
- Admin picks them, previews live (unsaved changes show in the preview), then "Save for everyone" stores them in MongoDB (`site_settings` / `site-animations`) via `/api/site-settings/animations` (PUT needs the admin session).
- Preview any combination with `/?hero=warp&anim=trail,burst,intro` (`anim=none` = all effects off).
- Code: `lib/animations.js`, `lib/fx.js`, `components/SiteEffects.jsx`, `app/effects.css`.

## Mobile layout

`app/mobile.css` (loaded last) holds the small-screen fixes: no sideways scroll, centred tech orbit, fitted comparison table, compact chat button and footer. Test with Chrome DevTools at 360, 390 and 414px wide.
