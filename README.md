# IDsign website

Static marketing site for [idsign.tech](https://idsign.tech), built with
[Eleventy](https://www.11ty.dev/) and hosted on Vercel. Visitors see pricing
for their own country.

## Getting started

Requires Node 20 or later.

```sh
npm install
npm start      # local site at http://localhost:8080
npm test       # build, then check pages, prices and country routing
npm run build  # production build into dist/
```

Vercel detects the visitor's country in production. Locally, `/` shows Australia
unless you simulate a country:

```sh
COUNTRY=PH npm start
```

You can also open `/ph/`, `/my/`, `/id/` or `/sg/` directly.

## Common changes

| To change | Edit |
| --- | --- |
| Prices, currency, tax name | `src/_data/regions.js` |
| Competitor pages | `src/_data/competitors.js` |
| FAQs | `src/_data/faqs.js` |
| Home page | `src/home.njk` |
| Comparison page layout | `src/comparison.njk` |
| Header, footer, country picker, icons | `src/_includes/partials/` |
| Page `<head>` | `src/_includes/layouts/base.njk` |
| Page titles and descriptions | `src/home.11tydata.js`, `src/_data/competitors.js` |
| Shared CSS and JavaScript | `src/assets/` |
| Favicon, social image | `src/static/` |

Never edit `dist/`; it is regenerated on every build.

### Adding a country

1. Add an entry to `src/_data/regions.js`.
2. In `vercel.json`, copy an existing country's two rewrites above the
   Australian fallback and change the country code.
3. Run `npm test`, which fails if the two files disagree.

## How country pricing works

Every country is built to its own folder: `/au/`, `/my/`, `/id/`, `/ph/`, `/sg/`.
For `/` and `/<name>-alternative/`, the rewrites in `vercel.json` read Vercel's
`x-vercel-ip-country` header and serve the matching folder without changing the
URL. Any other country falls through to `/au/`.

Do not add a page at the site root (`dist/index.html`). Vercel serves existing
files before it applies rewrites, so everyone would get that page.

## Deployment

Import the repository in Vercel. The build command and output folder come from
`vercel.json`, so no dashboard settings are needed.

Each deploy runs `npm test`, which builds the site and then checks it. If a check
fails, the deploy stops and the current live version stays up.
