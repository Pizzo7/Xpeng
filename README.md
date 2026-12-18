# XPENG Ghana

Premium Next.js marketing site for the authorized XPENG distributor in Ghana.

## Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- React Hook Form + Zod
- `next/image` + `next/font`
- Deployable on Vercel

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm start
```

## Edit content (no code required)

| File | What to replace |
|------|-----------------|
| [`data/site.json`](data/site.json) | Company name, phone, WhatsApp, email, Accra contactLocation (map), showrooms, Ghana notes, about/privacy/terms |
| [`data/models.json`](data/models.json) | Full Ghana lineup cards (SUV / sedan / MPV) |
| [`data/models/*.json`](data/models/) | Per-model detail pages (gallery, colours, price, features) — e.g. `g9l.json` |
| [`data/models.ts`](data/models.ts) | The Range / Charging / Drive / Seating rows shown on cards and detail pages (overrides spec rows in the JSON) |
| [`data/discover.json`](data/discover.json) | Charging points, news, and services (Discover menu) |

All marketing numbers and legal statements are marked **PLACEHOLDER**. Do not publish invented range, price, or warranty claims.

Distributor wording is currently:

`[Authorized XPENG distributor in Ghana]`

Confirm exact wording with the client before launch.

## Brand & media assets

Replace these with official assets (keep the same paths):

```text
public/brand/xpeng-logo-white.png          logo (drawn black on the white page)
public/brand/xpeng_models/*.jpg            model photos used by data/models*.json
public/images/*.jpeg                       hero and lifestyle photos
public/videos/xpeng_360_videos/*.mp4       360 views (lib/modelMedia.ts)
public/videos/xpeng_tech_videos/*.mp4      technology story (AssemblyStory)
public/videos/posters/*.jpg                matching poster images
public/videos/driving-scene.mp4            lifestyle clip
```

Known gap: `public/brand/xpeng_models/XPENG_P7_Plus_Starry_Blue.jpg` is an empty file and must be replaced.

### Video guidelines

- Provide muted-friendly clips (site plays muted by default).
- Use H.264 MP4, ideally under ~8–15 MB for hero where possible; compress for mobile data.
- Always ship a matching poster JPG/WebP.
- Site behaviour:
  - Poster shown first
  - Clear play/pause control
  - `playsInline`, muted, loop where suitable
  - Lazy load below the fold
  - Muted clips autoplay on every screen size once they are near the viewport
  - Animation follows the visitor's OS "reduce motion" setting

## Forms / CRM

`POST /api/test-drive` validates and **logs** submissions.

```text
TODO: Connect email (Resend/SendGrid) or CRM webhook before production.
```

## Design tokens

Colours, fonts, and spacing live in [`tailwind.config.ts`](tailwind.config.ts) and CSS variables in [`app/globals.css`](app/globals.css).

- Font: Figtree (display and body), loaded in `app/layout.tsx`
- Palette: ink / mist / silver / gold, as CSS variables
- The site is locked to a **white page** theme. `ThemeProvider` and `ThemeScript` force `data-theme="light"`; there is no dark mode or toggle.

## Deploy on Vercel

1. Push this repo to GitHub/GitLab/Bitbucket.
2. Import the project in [Vercel](https://vercel.com).
3. Framework preset: Next.js (auto-detected).
4. Set `site.siteUrl` in `data/site.json` to your production domain.
5. Deploy.
6. Replace placeholders and media before public launch.

## Accessibility & SEO

- Skip link, keyboard-friendly nav/forms, ARIA on accordions/video controls
- Mobile menu closes with Escape
- Per-page metadata, Open Graph defaults, `sitemap.xml`, `robots.txt`
- Organization JSON-LD in the root layout

## Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Local development |
| `npm run build` | Production build |
| `npm start` | Run production server |
| `npm run lint` | ESLint |
