# Making a new site from this template

This is a website for one car brand in one country. Copy the repository, change the
files in `site/`, add your own pictures to `public/`, and launch. You do not need to
edit `app/`, `components/` or `lib/`.

XPENG Ghana is the worked example. Its pictures, films, logo and text belong to XPENG,
so replace all of them on a new site.

## Steps

1. **Copy the repository** and run `npm install`, then `npm run dev`.
2. **Fill in `site/config.json`**: brand, country, web address, phone, WhatsApp, email,
   showrooms, social links and logo. Give `id` a new value.
3. **Set the look**: colours in `site/theme.json`, the font in `site/font.ts`.
4. **Switch off pages you don't need** under `pages` in `site/config.json`.
5. **Add your models** (see [Adding a model](#adding-a-model)) and remove the XPENG ones.
6. **Write the homepage** in `site/home.json` and the other pages in `site/pages/`.
   Read every text. The warranty, range and charging figures in the example are XPENG's.
   `legal.json` follows Ghanaian law and describes this site. Have it checked for each country.
7. **Check it**: `npm run check:site` lists missing pictures, broken links and unknown models.
8. **Remove the old media**: `npm run check:site -- --unused` lists files nothing uses.
9. **Replace the browser icons**: `app/icon.png` and `app/apple-icon.png`.
10. **Connect the test-drive form.** Fill in the settings in `.env.example`. Without them the
    live form shows an error, so no request is lost without anyone knowing.
11. **Build it**: `npm run build`, then `npm start` to look at the result.

## What each file controls

| File | Controls |
|------|----------|
| `site/config.json` | Brand, contact details, showrooms, logo, menu, footer, outside links, warranty, pages on or off |
| `site/theme.json` | Every colour. `accent` is the brand colour; the other `accent` shades are lighter versions for dark backgrounds |
| `site/font.ts`, `site/fonts/` | The font, and the slanted style for the big faded model names. Put variable `.woff2` files in `site/fonts/` and their names in `font.ts` |
| `site/home.json` | Homepage sections, their order and their content |
| `site/pages/*.json` | One file per page: about, charging, contact, legal, ownership, services, showrooms, technology, test-drive |
| `site/models/lineup.json` | The list of models: name, type, tagline and card picture |
| `site/models/<id>.json` | The full page of one model |
| `site/models/index.ts` | One import line per model |

### Homepage order

Change the order of `sections` in `site/home.json`, or delete a name to hide that section:

`hero`, `finder`, `films`, `why`, `interiors`, `experience`, `values`, `news`, `warranty`, `app`

### Pages on or off

Set a page to `false` under `pages` in `site/config.json`. Its address then shows "not found",
and links to it disappear from the menu, footer, buttons and sitemap. Home, models,
test drive, contact, privacy and terms are always on.

### Hiding one link or technology page

Add its address to `hidden` in `site/config.json`, e.g. `"/technology/ai-robot"` or
`"{links.esg}"`. It disappears everywhere. Delete the line to show it again.

### Outside links

`links` holds addresses such as the brand's news page and app store pages. Remove one and
every link that uses it is hidden.

### Words you can use in any text

Write `{brand}` in a content file and the site fills in the value from `site/config.json`.

| Word | Example |
|------|---------|
| `{brand}`, `{aBrand}` | XPENG, an XPENG |
| `{siteName}`, `{company}`, `{distributor}` | XPENG Ghana, the company name, the distributor line |
| `{country}` | Ghana |
| `{citiesOr}`, `{citiesAnd}` | Accra, Takoradi or Kumasi |
| `{phone}`, `{whatsapp}`, `{email}`, `{address}` | Contact details |
| `{tel}`, `{links.news}` | For `href` only: a phone link, or an address from `links` |

A misspelled word stops the build and tells you where it is.

## Adding a model

Use a short id with small letters, for example `g9`.

1. Add the model to `site/models/lineup.json`.
2. Copy an existing `site/models/<id>.json`, rename it, and set `"id"` to the new id.
3. Import it in `site/models/index.ts`.
4. Add the pictures below.

| Picture | Size | Notes |
|---------|------|-------|
| `public/models/finder/<id>.webp` | 1800 x 605 | Side view, transparent background |
| `public/models/menu/<id>.webp` | 570 x 216 | Same view, smaller, transparent background |
| `public/models/<id>/studio/<colour>.webp` | 1800 x 605 | One per paint colour, transparent background |
| `public/models/<id>/<name>.webp` | 1920 wide or more | Hero, and full-width pictures |
| `public/models/<id>/<name>.webp` | 1260 wide or more | Pictures in cards and sliders |
| `public/models/<id>/<name>.mp4` | up to 1600 x 900 | Optional film. Needs a still picture as its `image` |

In a model file, `"image": "hero"` means `public/models/<id>/hero.webp`. A name that starts
with `/` is a full path inside `public`.

The model page is built from chapters, and each chapter from blocks: `film`, `slider`,
`rail`, `tabs`, `accordion`, `interior` and `facts`. Copy a block from an example and
change its text and pictures.

## Keeping the site fast

- **Pictures:** upload one large version. `npm run build` makes the phone, tablet and
  desktop sizes in `public/_img`. The first build takes about a minute longer; after that
  only changed pictures are redone. Don't edit or commit `public/_img`.
- **Menu pictures** are sent as they are. Keep them under 30 KB each.
- **Films:** keep them under 5 MB, without sound, as H.264 MP4. This command does it:

  ```bash
  ffmpeg -i in.mp4 -an -vf "scale='min(1600,iw)':-2" -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -movflags +faststart out.mp4
  ```

  Films start after the page has loaded, and never for visitors who save data or prefer
  less motion.
- **While loading:** pictures show a grey placeholder, and a thin bar in the `accentBright`
  colour runs across the top while the next page loads. Nothing to set up.
- **Limits:** `npm run check:site` warns about originals over 2 MB and films over 5 MB.
- **Raw downloads** belong in `media-source/`, which is not committed or published.

## If something goes wrong

| Message | What to do |
|---------|------------|
| `Unknown word {...} in site content` | Fix the spelling of the word in curly brackets |
| `The picture sizes are missing` | Build with `npm run build`, not `next build` |
| `Font file not found` | The name in `site/font.ts` must match the file in `site/fonts/` |
