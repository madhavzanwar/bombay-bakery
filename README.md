# New Bombay Bakery · Khamgaon

A fast, responsive storefront for New Bombay Bakery in Khamgaon, Maharashtra. It includes a local-first menu, category and product pages, variant-aware order basket, WhatsApp order confirmation, custom-cake enquiries, local SEO, structured data and an optional Sanity Studio.

## Run locally

```bash
corepack pnpm install
cp .env.sample .env.local
corepack pnpm dev:app
```

Open `http://localhost:3000`. The customer-facing website works without Sanity credentials.

## Useful commands

```bash
corepack pnpm lint
corepack pnpm generate:types
corepack pnpm build
corepack pnpm start
corepack pnpm test:e2e
```

Playwright uses a system Chromium path in `playwright.config.ts`. Adjust `executablePath` for your machine or install the bundled browser with `pnpm exec playwright install chromium`.

## Update bakery details

Business details live in one place: `config/site.ts`. Confirm every item in `TODO_OWNER.md` before launch, especially the address, hours, WhatsApp support, eggless options and delivery terms.

## Update the menu

The local source is `research/menu.json`. Products support:

- category, name, slug and description;
- base unit and size/weight variants;
- prices in Indian rupees (`0` means “Price on request”);
- vegetarian, eggless, bestseller and verified flags;
- allergens and owner-published image source fields.

The TypeScript catalogue in `data/menu.ts` reads this JSON directly.

## Optional Sanity CMS

1. Add a real project ID and dataset to `.env.local`.
2. Import the provided seed:

   ```bash
   npx sanity dataset import sanity/seed/seed.ndjson production
   ```

3. Open `/cms` to manage content.
4. Regenerate the seed after local menu edits with `node scripts/generate-local-seed.mjs`.

The site continues to render local data when no Sanity project is configured.

## Environment variables

See `.env.sample`. Keep `.env.local` private.

- `NEXT_PUBLIC_SITE_URL`: canonical production URL.
- `NEXT_PUBLIC_SANITY_PROJECT_ID`: optional Sanity project.
- `NEXT_PUBLIC_SANITY_DATASET`: optional dataset, usually `production`.
- `NEXT_PUBLIC_SANITY_API_VERSION`: optional API version.
- `SANITY_API_READ_TOKEN`: optional private/draft access.

## Deploy to Vercel

Import `madhavzanwar/bombay-bakery`, keep the default Next.js build settings, set `NEXT_PUBLIC_SITE_URL` to the production origin, then add Sanity variables only if the CMS is enabled. No database or payment gateway is required.

## Content and image policy

No AI-generated, stock or unrelated bakery photographs are used. The current UI uses code-rendered neutral product illustrations. Add only owner-supplied or clearly owner-published images and document their URLs in `research/image-sources.md`.

## Research and attribution

Verified sources and uncertainties are documented under `research/`. Public facts are qualified where listings conflict.

This project was adapted from the open-source [hzel-brown](https://github.com/kunalkeshan/hzel-brown) codebase and retains its GPL-3.0 licence in `LICENSE`.

