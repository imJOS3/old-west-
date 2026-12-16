# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

---

# Barbershop landing template

A fast, mobile-first, SEO-ready **landing page template for barbershops** whose single goal is to get bookings. It is a configurable template: all business content lives in one file, so the same codebase serves any barbershop by editing that file.

## Golden rule: all content lives in `src/config/site.ts`

No business text or data (name, prices, services, barbers, hours, promo, testimonials, FAQ, location, social links, colours, fonts, SEO) is hard-coded inside components. Components read **only** from the config. To rebrand, edit `src/config/site.ts` — nothing else.

- `src/config/schema.ts` — the zod schema (shape + validation). Validated at import time, so a bad config fails fast.
- `src/config/site.ts` — the active config. Placeholder/example values are marked `// TODO: replace`.
- `src/config/examples/` — an alternative config and instructions for switching.

Colours and fonts from the config become CSS variables (`src/lib/theme.ts` → injected on `<html>`) and are mapped to Tailwind utilities via `@theme` in `src/app/globals.css`. Fonts are registered in `src/app/fonts.ts` (`next/font`); add a font there to make it available to configs.

## Stack

- Next.js 16 (App Router, Turbopack) + React 19 + TypeScript
- Tailwind CSS 4 (CSS-first `@theme`)
- `motion` (animations), `lucide-react` (icons), `zod` (config validation)
- `resend` (optional booking emails), `@vercel/analytics` + `@vercel/speed-insights`
- Vitest (unit) + Playwright (E2E)

## Commands

| Command              | What it does                                  |
| -------------------- | --------------------------------------------- |
| `npm run dev`        | Start the dev server (Turbopack)              |
| `npm run build`      | Production build                              |
| `npm run start`      | Serve the production build                    |
| `npm run lint`       | ESLint (flat config)                          |
| `npm run typecheck`  | `tsc --noEmit`                                |
| `npm run test`       | Vitest unit tests (run once)                  |
| `npm run test:e2e`   | Playwright E2E (needs `npx playwright install`)|
| `npm run format`     | Prettier write                                |
| `npm run format:check` | Prettier check                              |

Run `lint`, `typecheck`, `test` and `build` before considering any change done.

## Structure

```
src/
  app/            App Router: layout, page, reservar/, SEO routes (sitemap/robots/manifest/icon/opengraph-image), fonts.ts, globals.css
  components/     Shared UI + sections/ (one component per landing section) + booking/ (BookingFlow)
  config/         schema.ts, site.ts, examples/
  lib/            Pure logic: availability.ts, whatsapp.ts, ics.ts, theme.ts, format.ts, structured-data.ts (+ *.test.ts)
e2e/              Playwright specs
```

## Conventions

- Code, file names and commit messages in **English**; all user-facing copy in **Spanish (Colombia)**.
- **Server Components by default**; add `'use client'` only where there is interaction. Client components receive config data as **props** from server components — they never import `src/config/site.ts` (keeps `zod` and the full config out of the client bundle).
- Mobile-first and accessible (WCAG AA): visible focus, `alt` text, labelled form fields, keyboard operable, honours `prefers-reduced-motion`.
- All images via `next/image`; all fonts via `next/font`.
- Never read, modify or commit `.env*` or secrets. New env vars are documented in `.env.example` and everything must work when the optional ones are absent.
- Booking funnel: WhatsApp is the required channel; email (Resend) is optional and must never break a booking.
