# Pizzatita Buena Masa

**[Live demo · Pizzatita Buena Masa](https://pizzatita-buena-masa-demo.fairyblueberry8.chatgpt.site/)**

The public demo includes photos for all 28 menu items, filters, and a pizza builder with 14 animated toppings. You can complete a simulated order and track it in the same browser session.

[Español](README.md) · [Progress](CHECKLIST.md)

A bilingual online store for a fictional wood-fired sourdough pizzeria. The demo covers the restaurant storefront, menu, pizza builder, bundles, checkout, order tracking, catering and customer support.

![Storefront preview](public/preview.webp)

[Presentation video](showcase/online-store.mp4) · [Cover](showcase/online-store.png) · [Mobile menu](showcase/mobile-menu.png) · [Desktop menu](showcase/desktop-menu.png)

## What clients can explore

- **Pizzerias and restaurants** · A bilingual 28-item catalog, filters, pizza builder, promotions and bag.
- **Delivery and pickup businesses** · Location coverage by ZIP code, time slots, staged checkout and tracking.
- **Catering and customer service teams** · Servings calculator, quote requests, searchable FAQs and ticket references.

## Architecture

Next.js App Router and TypeScript power the storefront and REST API. Tailwind and CSS handle styling, Framer Motion powers transitions, and Lucide provides icons. Prisma stores menu entries, promotions, locations, reviews, orders and support tickets in SQLite. Zod validates input and the server calculates prices.

- `app/` contains page and REST routes.
- `components/` contains the storefront and cart.
- `lib/` contains catalog, translations, prices and services.
- `prisma/` contains the schema, migrations and seed.

## Local setup

1. Use Node.js 22 and run `npm ci`.
2. Copy `.env.example` to `.env`. `DATABASE_URL` selects the SQLite file.
3. Run `npm run db:setup` and `npm run dev`.
4. Open `http://localhost:3000`.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | /api/menu | Menu and customization options |
| POST | /api/orders | Validate and save an order |
| GET | /api/orders/[orderId] | Check order progress |
| POST | /api/promos/validate | Check a coupon |
| POST | /api/support/tickets | Save support and catering requests |
| GET / POST | /api/reviews | List approved reviews and submit for moderation |

Oven telemetry, prep times, chat, payment and fulfillment are simulated. Seeded locations and reviews are fictional.



## Verification

Run `npm run typecheck` and `npm run build`. With the local server running, `npm run test:api` checks routes, pricing, coupons, validation, tracking and review moderation. The demo uses local SQLite and saves language preferences and the guest bag in the browser.

## Editorial redesign

The opening moves through dough, oven and table using native desktop scrolling. Pizza stories, fermentation, an interactive lab preview, location coverage, review navigation and catering connect to the existing store. AI-generated photographs illustrate this fictional brand. Reduced motion uses static imagery. Photography and privacy details are on Our Story.

## Live demo

[Open Pizzatita Buena Masa](https://bulk-bali-favorite-regardless.trycloudflare.com). Temporary preview published December 1, 2026. Available while the host computer, server and tunnel remain active. The provider may rotate the address.

The Pizza Lab uses a photographic base and 14 transparent WebP toppings. Pieces animate into place on selection. Reduced-motion mode displays them immediately.

Menu photos are AI-generated illustrations of dishes for this fictional pizzeria. Product details reuse the catalog photo. You can clear menu filters or reset the pizza builder.
