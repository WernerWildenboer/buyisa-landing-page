# Buyisa landing page

One-page marketing site for Buyisa. Its one job is to get a supplier to ask for a free 12-month deduction audit.

Built with React + TypeScript on Vite. `vite-plugin-singlefile` inlines all JS and CSS, so the build output is one
self-contained `dist/index.html` (plus `favicon.svg`) that deploys as-is to Cloudflare Workers or Pages.

## Commands

```sh
npm install
npm run dev        # local dev server
npm run build      # typecheck + build to dist/
npm run preview    # serve the built dist/
npm run deploy     # build, then `wrangler deploy` (static assets only, see wrangler.jsonc)
```

## Hosting

Live at https://wernerwildenboer.github.io/buyisa-landing-page/ (GitHub Pages).
Every push to `main` builds the site and publishes it, see `.github/workflows/deploy.yml`.
The build uses relative paths, so the same `dist/` also works on Cloudflare (`npm run deploy`).

## Where things live

```text
index.html                 <head>: title, meta description, Open Graph, fonts
src/config.ts              WhatsApp, email, booking, privacy and about links (placeholders)
src/styles.css             All styles (tokens at the top)
src/lib/format.ts          Rand formatting: R1,234,567, no decimals
src/components/            One component per page section, in page order (see src/App.tsx)
```

## Before launch

- [ ] Replace the placeholders in `src/config.ts`: WhatsApp number (`27000000000`), booking URL (`#book`),
      privacy (`#privacy`) and about (`#about`) pages.
- [ ] Connect the audit form to a backend. See `TODO(backend)` in `src/components/Offer.tsx`. Today it only
      `console.log`s the payload and shows the thank-you state.
- [ ] Add `og:url` and an `og:image` in `index.html`.

## Content rules

- Retailer names appear as plain text only. No retailer logos or brand styling, and nothing that suggests a partnership.
- No testimonials, client logos, recovered-amount totals or success rates.
- Every example amount, invoice and account is invented and labelled illustrative.
