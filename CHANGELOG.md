# Changelog

## 2026-12-04 — Complete Khamgaon rebrand

### Research and content

- Added Khamgaon-only source research, public menu evidence, image provenance and an owner confirmation checklist.
- Added a representative 25-item local bakery menu across five categories; unsupported prices remain “Price on request”.
- Removed customer-facing claims that could not be verified.

### Storefront

- Rebuilt the visual identity in warm cream, deep maroon and gold with responsive navigation and a text wordmark.
- Added a landing page, category discovery, filterable menu, product details, custom-cake callout, visit/map section and FAQs.
- Added neutral code-rendered product artwork without AI, stock or unrelated bakery images.
- Added accessible mobile call and directions controls.

### Ordering

- Added variant-aware Zustand basket state and quantity controls.
- Added validated customer, fulfilment, date/time and cake-message fields.
- Added prefilled WhatsApp order and custom-cake enquiry messages, with price-on-request handling.

### Data and CMS

- Added a local menu data layer that runs without credentials.
- Extended the Sanity menu schema for units, variants, vegetarian, eggless, bestseller and verified fields.
- Added a generated 31-document Sanity seed and a repeatable seed script.

### SEO, policy and quality

- Added page metadata, `Bakery` JSON-LD, robots, sitemap and PWA metadata.
- Added Indian-context privacy, terms and refund/cancellation pages.
- Added desktop/mobile Playwright scenarios covering menu, variants, cart, WhatsApp, contact links, images and console errors.
- Removed remote font dependency so production builds are deterministic offline.

