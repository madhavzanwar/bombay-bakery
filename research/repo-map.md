# Base repository map

Audit performed before rebranding.

## Routes

- `/` landing page: hero, featured menu, statistics, story and FAQ.
- `/menu`: searchable/filterable product catalogue.
- `/menu/categories`: category index.
- `/menu/[category]`: category listing.
- `/menu/[category]/[item]`: product details.
- `/cart`: cart and checkout summary.
- `/about`, `/contact`: business information pages.
- `/legals` and `/legals/[slug]`: legal index and document pages.
- `/cms/[[...tool]]`: embedded Sanity Studio.
- `/api/revalidate`: Sanity revalidation webhook.
- Generated `/robots.txt`, `/sitemap.xml` and web manifest.

## Components

- `components/landing`: `hero`, `stats`, `about-us`.
- `components/menu`: filters, grid/list views, item cards, item detail, featured/related products, pagination and social share.
- `components/cart`: content, items list/row, summary, empty state and floating checkout button.
- `components/layouts`: navbar, mobile navigation, footer and view transitions.
- `components/contact`, `components/about`, `components/common`, `components/ui`, JSON-LD, PWA and share helpers.

## Data and state

- Sanity schemas: menu item/category, ingredient, site config, FAQ, legal and portable text.
- Sanity query modules under `sanity/queries/`; fetch/cache helpers under `sanity/lib/`.
- Zustand persisted cart in `stores/cart-store.ts`, exposed through `hooks/use-cart.ts`.

## Original brand references found

Original-brand text and assets appeared in `package.json`, README/contributor/security documentation, `config`, navigation/footer/logo components, landing content, PWA metadata, SEO/JSON-LD helpers, contact/about pages, email/shipping constants and generated CMS types. The menu and hero depended on Sanity and had no local fallback. Public assets contained the original raster logo and generic cooking illustration.

All runtime brand/contact/location data is replaced by `config/site.ts`; the rebuilt customer-facing routes use local menu data when Sanity is not configured.

