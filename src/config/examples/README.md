# Config examples

This template is driven entirely by one config object. These files are
alternative configs you can use as a starting point or to see how different a
barbershop can look by changing config only.

- [`barberia-norte.ts`](./barberia-norte.ts) — a modern Medellín barbershop with
  a different palette (copper + teal on charcoal), different fonts (Oswald /
  Poppins / Dancing Script) and different services.

## How to switch configs

The active config is whatever `src/config/site.ts` exports as `siteConfig`.
There are two ways to change it:

### Option A — edit `site.ts` in place (normal use)

Open [`../site.ts`](../site.ts) and edit the values for your barbershop. This is
the day-to-day way to brand the site.

### Option B — activate an example (to try one quickly)

Replace the body of `src/config/site.ts` with a re-export:

```ts
// src/config/site.ts
export { barberiaNorteConfig as siteConfig } from './examples/barberia-norte'
export type { SiteConfig } from './schema'
```

Then restart the dev server. The colours, fonts and all content switch to the
example. To go back, restore the original `site.ts`.

## Fonts

Each config's `brand.fonts` must reference a font registered in
[`src/app/fonts.ts`](../../app/fonts.ts). To use a new font, add a `next/font`
loader there first.
