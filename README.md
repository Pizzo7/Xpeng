# Car brand site

Marketing site for a car brand's distributor. XPENG Ghana is the current brand.
To make a site for another brand, follow [TEMPLATE.md](TEMPLATE.md).

## Run it

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command | Purpose |
|---------|---------|
| `npm run dev` | Local development |
| `npm run check:site` | Finds missing pictures, broken links and heavy files. Add `-- --unused` to list unused media |
| `npm run build` | Makes the picture sizes, then builds for production |
| `npm start` | Runs the production build |
| `npm run lint` | ESLint |

## Where things are

| Folder | Contents |
|--------|----------|
| `site/` | All text, settings, colours and the font |
| `public/` | Pictures, films and the logo |
| `app/`, `components/`, `lib/` | Pages and code, with no brand names in them |
| `scripts/` | The content check and the picture sizes |

Built with Next.js 15 (App Router), TypeScript, Tailwind CSS, React Hook Form and Zod.

## Before launch

- **Test-drive requests are not sent to anyone yet.** `app/api/test-drive/route.ts` checks
  them and writes them to the server log. Connect email or a CRM there.
- Set `siteUrl` in `site/config.json` to the real web address.
- Confirm prices, range, warranty and the distributor wording with the client.

## Deploy

Any host that runs Next.js works. On Vercel, import the repository and keep the default
settings, so that it builds with `npm run build`.

## How it behaves

- **Films** wait until the page has loaded, play without sound, pause off screen, and stay
  still for visitors who prefer less motion.
- **Animations** are plain CSS in `app/globals.css`. There is no animation library.
- **Pictures** are resized before the build by `scripts/build-images.mjs`. Next's own resizer
  is not used: on Next 15.5 a visitor who leaves at the wrong moment can make a picture
  hang for everyone until the server restarts.
