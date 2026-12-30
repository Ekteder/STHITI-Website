# Sthiti Website (`STHITI · স্থিতি`)

Official product page and Google Play compliance site for **Sthiti** (`com.tapstudio.sthiti`), an offline Android money ledger built by Ekteder.

## Stack

- Vite + React 19 + TypeScript (strict mode)
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Lucide React icons
- Vercel static hosting (`vercel.json` rewrites and security headers)

## Local development

```bash
npm install
npm run dev
```

Useful checks before deploying:

```bash
npm run lint   # tsc --noEmit
npm run build  # outputs to dist/
npm run preview
```

## Configuration

Copy `.env.example` to `.env` to override default URLs or contact metadata:

- `VITE_SITE_URL` (default: `https://sthiti-app.vercel.app`)
- `VITE_PLAY_STORE_URL` (default: `https://play.google.com/store/apps/details?id=com.tapstudio.sthiti`)
- `VITE_SUPPORT_EMAIL` (default: `iktidarsanglap01@gmail.com`)

## Routes and compliance files

Both React SPA views and standalone static HTML files are included so non-JavaScript crawlers can read the full policy text directly:

- `/` — Product landing page with Obsidian Dark / Paper Light toggle, interactive phone preview, and 13 Android screenshots (`public/images/screenshots/`)
- `/privacy` — React `PrivacyPolicyView` plus static `public/privacy/index.html`
- `/delete-account` — React `AccountDeletionView` plus static `public/delete-account/index.html`
- `/app-ads.txt` — Served as `text/plain; charset=utf-8` via `vercel.json`
- `/robots.txt` and `/sitemap.xml` — Crawler rules and canonical URLs
- `/og-card-1200x630.png` — OpenGraph social card
- `/images/feature-graphic-1024x500.png` — Google Play Feature Graphic

## Vercel deployment

Connect this repository to Vercel using the default Vite settings (`npm run build`, output directory `dist`). `vercel.json` applies security headers (including CSP with the SHA-256 hash of the theme init script in `index.html`, HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and `Permissions-Policy`), routes `/privacy` and `/delete-account` directly to their static HTML files, and falls back to `/index.html` for all other paths.

> If you ever edit the inline theme initialization `<script>` inside `index.html`, recompute its SHA-256 hash and update `Content-Security-Policy` in `vercel.json`.
