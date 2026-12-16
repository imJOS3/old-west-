# Barbershop Landing Template

A fast, mobile-first, SEO-ready **landing page for barbershops**, built to turn
visitors into bookings. It's a **configurable template**: every piece of
business content lives in a single file, so the same codebase can brand and
launch any barbershop by editing one config.

> **Demo:** https://el-corte-barberia.vercel.app _(replace with your deployment URL)_

![Hero](docs/media/hero.png)

## Highlights

- 🧩 **One-file configuration** — name, colours, fonts, services, prices,
  barbers, hours, promo, testimonials, FAQ, location, socials and SEO all live
  in [`src/config/site.ts`](src/config/site.ts), validated with `zod`.
- 📅 **Booking that works on mobile** — a step-by-step flow (service → barber →
  date → time → details) with **real availability** computed from the shop's
  hours and each service's duration, in the shop's timezone. It opens WhatsApp
  with a prefilled message and can generate a calendar `.ics`.
- 🎨 **Theme from config** — brand colours and fonts become CSS variables mapped
  to Tailwind utilities, so changing the config restyles the whole site.
- ⚡ **Built for Lighthouse** — Server Components by default, `next/image`,
  `next/font`, lazy-loaded map, modern image formats, minimal client JS.
- 🔎 **SEO & sharing** — full metadata, `HairSalon` JSON-LD, generated OG image,
  `sitemap.xml`, `robots.txt`, web manifest and app icons.
- ♿ **Accessible** — WCAG-AA minded: visible focus, labelled inputs, keyboard
  support, accessible accordion/carousel/lightbox, honours
  `prefers-reduced-motion`.
- 📈 **Analytics** — Vercel Analytics + Speed Insights with custom events
  (`click_reservar`, `click_whatsapp`, `submit_reserva`).

## Screenshots

See [`docs/media/`](docs/media/) for the list of screenshots to capture
(placeholders are listed there). Add them and reference here:

| Services & prices       | Booking flow            | Location & hours        |
| ----------------------- | ----------------------- | ----------------------- |
| ![](docs/media/services.png) | ![](docs/media/booking-flow.gif) | ![](docs/media/location-hours.png) |

## Tech stack

- **Next.js 16** (App Router, Turbopack) + **React 19** + **TypeScript**
- **Tailwind CSS 4** (CSS-first `@theme`)
- **motion** (animations), **lucide-react** (icons), **zod** (config validation)
- **resend** (optional booking emails), **@vercel/analytics** + **speed-insights**
- **Vitest** (unit) + **Playwright** (E2E)

## Lighthouse

Target: **mobile ≥ 95** in Performance, Accessibility, Best Practices and SEO.

Measure against the production build:

```bash
npm run build && npm run start
# then run Lighthouse (mobile preset) on http://localhost:3000 in an incognito window
```

_Add your scorecard to `docs/media/lighthouse.png`._

## Getting started

Requirements: **Node.js 20.9+** (22 recommended).

```bash
npm install
npm run dev     # http://localhost:3000
```

Scripts:

| Command                | Description                         |
| ---------------------- | ----------------------------------- |
| `npm run dev`          | Dev server (Turbopack)              |
| `npm run build`        | Production build                    |
| `npm run start`        | Serve the production build          |
| `npm run lint`         | ESLint                              |
| `npm run typecheck`    | TypeScript (`tsc --noEmit`)         |
| `npm run test`         | Unit tests (Vitest)                 |
| `npm run test:e2e`     | E2E tests (Playwright)              |
| `npm run format`       | Prettier write                      |

## Adapt the template

Everything is in **[`src/config/site.ts`](src/config/site.ts)**. Edit it and the
copy **and** styling follow. Values marked `// TODO: replace` are placeholders.

```ts
export const siteConfig = defineSiteConfig({
  brand: {
    name: 'El Corte Barbería',
    colors: { primary: '#C9A227', accent: '#A13D3D', background: '#15110D', text: '#F3EDE0' },
    fonts: { display: 'Rye', body: 'Inter', script: 'Alex Brush', mono: 'IBM Plex Mono' },
  },
  services: [{ id: 'fade-barba', name: 'Fade + Barba', priceCop: 40000, durationMinutes: 35, /* … */ }],
  hours: { timezone: 'America/Bogota', slotMinutes: 30, week: { /* … */ } },
  // contact, location, barbers, promo, gallery, testimonials, faq, seo …
})
```

- **Colours/fonts**: `brand.colors` + `brand.fonts`. Fonts must be registered in
  [`src/app/fonts.ts`](src/app/fonts.ts) (add a `next/font` loader to offer new
  ones). The config is validated on import, so mistakes fail fast with a clear
  message.
- **Images**: put them in `public/` and reference their paths in the config.
- **Switch to an example config** (e.g. a totally different look) — see
  [`src/config/examples/README.md`](src/config/examples/README.md).

## Environment variables

All optional — the site works fully without them (bookings go through
WhatsApp). They only enable an **optional** email notification to the shop when
a booking is submitted. See [`.env.example`](.env.example).

| Variable               | Purpose                                              |
| ---------------------- | ---------------------------------------------------- |
| `RESEND_API_KEY`       | Resend API key to enable booking emails              |
| `BOOKING_NOTIFY_EMAIL` | Inbox that receives booking notifications            |
| `BOOKING_FROM_EMAIL`   | Verified Resend "from" address (optional)            |

If `RESEND_API_KEY` or `BOOKING_NOTIFY_EMAIL` is missing, email is skipped and
the booking still succeeds via WhatsApp.

## Testing

```bash
npm run test        # unit tests (availability, WhatsApp link, ICS, config)
npx playwright install   # once, to download browsers
npm run test:e2e    # mobile booking flow end-to-end
```

## Deploy (Vercel)

1. Push to GitHub and import the repo in [Vercel](https://vercel.com).
2. (Optional) add `RESEND_API_KEY`, `BOOKING_NOTIFY_EMAIL`, `BOOKING_FROM_EMAIL`
   in **Project → Settings → Environment Variables**.
3. Set `seo.siteUrl` in `src/config/site.ts` to your production URL (used by
   metadata, canonical, sitemap and JSON-LD).

## Project structure

```
src/
  app/          layout, page, reservar/ (booking), SEO routes, fonts.ts, globals.css
  components/   shared UI + sections/ (one per landing section) + booking/
  config/       schema.ts (zod), site.ts (active config), examples/
  lib/          pure logic: availability, whatsapp, ics, theme, format, structured-data (+ tests)
e2e/            Playwright specs
```

## License

MIT — use it for your barbershop or your clients'.
