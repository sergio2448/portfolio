# Personal site

One-page personal site of Sergio Arbelaez. Next.js with static export, served from GitHub Pages. No analytics, no cookies, no third-party requests: fonts ship with the site.

## Commands

- `npm run dev`: local server on port 3000.
- `npm run build`: writes the static site to `out/`.
- `npm run lint`

## Where things are

- `app/site.ts`: domain, name, contact links and colours.
- `app/page.tsx`: all the text.
- `app/globals.css`: all the styles.
- `app/icon-sa.png/route.tsx` and `app/card.png/route.tsx`: tab icon and share card, generated at build time.
- `public/portrait.png`: the photo.

## Deploy

A push to `main` builds and publishes through `.github/workflows/deploy.yml`. In the repository settings, Pages must use "GitHub Actions" as its source. The custom domain is set there and must match `SITE_DOMAIN` in `app/site.ts`.
