# Barbershop Landing Template

**English** · [Español](README.es.md)

A fast, mobile-first, SEO-ready **landing page for barbershops**, built for one
job: **turn visitors into bookings**. Every section on the page pushes toward a
single call to action — reserve a cut — and the whole site is driven by **one
configuration file**, so the same codebase can brand and launch any barbershop
by editing that file (no component changes).

> **Demo:** https://el-corte-barberia.vercel.app _(replace with your deployment URL)_

![El Corte Barbería — the landing on desktop](docs/media/home-desktop.png)

---

## Why it exists

Most barbershops lose bookings on the phone or in DMs. This template is a
**conversion-first landing page**: it shows the work, builds trust, and funnels
every visitor into a guided booking that lands in WhatsApp with the message
already written. It is **not** a CMS or a dashboard — it is a single, fast page
designed to be read on a phone and acted on in seconds.

## Highlights

- 🧩 **One-file configuration** — name, colours, fonts, services, prices,
  barbers, hours, promo, testimonials, FAQ, location, socials and SEO all live
  in [`src/config/site.ts`](src/config/site.ts), validated with `zod` at import
  time (a bad config fails fast with a clear error).
- 📅 **Booking that works on mobile** — a step-by-step flow (service → barber →
  date → time → details) with **real availability** computed from the shop's
  opening hours and each service's duration, in the shop's timezone. It opens
  WhatsApp with a prefilled message and can generate a calendar `.ics`.
- 🎨 **Theme from config** — brand colours and fonts become CSS variables mapped
  to Tailwind utilities, so changing the config restyles the whole site.
- ⚡ **Built for Lighthouse** — Server Components by default, `next/image`,
  `next/font`, lazy-loaded map, modern image formats, minimal client JS.
- 🔎 **SEO & sharing** — full metadata, `HairSalon` JSON-LD, a generated Open
  Graph image, `sitemap.xml`, `robots.txt`, a web manifest and app icons.
- ♿ **Accessible** — WCAG-AA minded: visible focus, labelled inputs, keyboard
  support, accessible modal/carousel/accordion, honours
  `prefers-reduced-motion`.
- 📈 **Analytics** — Vercel Analytics + Speed Insights with custom events
  (`click_reservar`, `click_whatsapp`, `submit_reserva`).

## What's on the page

The landing is a single scroll, composed of one component per section (see
[`src/components/sections/`](src/components/sections/)). Every block is optional
and content comes from the config.

| Section | What it does |
| ------- | ------------ |
| **Hero** | Headline, subheadline and the primary "Reservar" CTA over the shop photo. |
| **Promo** | A seasonal offer band. Auto-hides when there's no promo or once it expires. Its button carries `?promo=1` so the booking shows the promotional price. |
| **Services** | The menu: each service with price, duration and what's included. |
| **Why us** | Trust signals / reasons to choose the shop. |
| **Team** | The barbers. Each card opens a profile modal with bio, experience and a link to their work. |
| **Gallery** | Per-barber **before/after** showcase. Drag the centre handle (or the slider) to compare; the image itself stays scrollable on touch. |
| **Venue** | A photo carousel of the physical shop. |
| **How it works** | The booking steps, explained in three beats. |
| **Testimonials** | A carousel of client reviews with star ratings. |
| **Location & hours** | Address, opening hours and a lazy-loaded map. |
| **FAQ** | Accessible accordion of common questions. |
| **Final CTA** | A last push to book before the footer. |

A floating **WhatsApp** button follows the visitor on every section (hidden on
the booking page, where WhatsApp is already the final step).

## How it looks

Real screenshots of the running template (demo content — swap it for the shop's
own in [`public/images/`](public/images/)).

| Home (mobile) | Booking flow (mobile) |
| ------------- | --------------------- |
| <img src="docs/media/home-mobile.png" width="320" alt="Landing on mobile" /> | <img src="docs/media/booking-mobile.png" width="320" alt="Booking flow on mobile" /> |

The per-barber **before/after** gallery:

![Before/after gallery](docs/media/gallery.png)

## The booking funnel

Booking is the whole point, so it's worth understanding how it flows:

1. Any **"Reservar"** button (or `/reservar`) opens the step-by-step flow. The
   button can pre-select a service, a barber, or the promo via query string
   (`?servicio=…&barbero=…&promo=1`).
2. The visitor picks **service → barber → date → time → their details**. Dates
   and times are **real**: only days the shop is open and slots that still fit
   the service's duration (in `hours.timezone`) are offered.
3. On confirm, WhatsApp opens with a **prefilled Spanish message** (service,
   barber, date, time, name, phone — and the promo price when `?promo=1`), ready
   to send. The visitor can also download an **`.ics`** calendar event.
4. **Email is optional.** If `RESEND_API_KEY` + `BOOKING_NOTIFY_EMAIL` are set,
   the shop also gets an email — but a missing/failed email never blocks the
   booking. WhatsApp is always the source of truth.

Booking logic lives in pure, tested helpers in [`src/lib/`](src/lib/)
(`availability.ts`, `whatsapp.ts`, `ics.ts`) and the UI in
[`src/components/booking/`](src/components/booking/).

## Tech stack

- **Next.js 16** (App Router, Turbopack) + **React 19** + **TypeScript**
- **Tailwind CSS 4** (CSS-first `@theme`)
- **motion** (animations), **lucide-react** (icons), **zod** (config validation)
- **resend** (optional booking emails), **@vercel/analytics** + **speed-insights**
- **Vitest** (unit) + **Playwright** (E2E)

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
copy **and** styling follow — components never hard-code business text. Values
marked `// TODO: replace` are placeholders.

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

- **Colours & fonts** — `brand.colors` + `brand.fonts`. New fonts must first be
  registered in [`src/app/fonts.ts`](src/app/fonts.ts) (add a `next/font`
  loader). The schema validates on import, so typos fail fast.
- **Images** — drop them in [`public/`](public/) and reference their paths in the
  config (e.g. `/images/cortes/fade-barba.jpg`).
- **Language** — code, filenames and commits are in English; all visitor-facing
  copy is **Spanish (Colombia)**.
- **A different look** — switch to a bundled example config; see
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
npm run test             # unit tests (availability, WhatsApp link, ICS, config)
npx playwright install   # once, to download browsers
npm run test:e2e         # mobile booking flow end-to-end
```

## Lighthouse

Target: **mobile ≥ 95** in Performance, Accessibility, Best Practices and SEO.
Measure against the production build:

```bash
npm run build && npm run start
# then run Lighthouse (mobile preset) on http://localhost:3000 in an incognito window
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
public/images/  demo imagery (shop, barbers, before/after cuts)
```

## License

MIT — use it for your barbershop or your clients'.
