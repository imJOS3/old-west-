# Plantilla de Landing para Barberías

[English](README.md) · **Español**

Una **landing page para barberías** rápida, mobile-first y lista para SEO, hecha
con un solo objetivo: **convertir visitantes en reservas**. Cada sección de la
página empuja hacia una única llamada a la acción —reservar un corte— y todo el
sitio se controla desde **un único archivo de configuración**, así que el mismo
código sirve para marcar y lanzar cualquier barbería editando ese archivo (sin
tocar componentes).

> **Demo:** https://el-corte-barberia.vercel.app _(reemplaza con la URL de tu despliegue)_

![El Corte Barbería — la landing en escritorio](docs/media/home-desktop.png)

---

## Por qué existe

La mayoría de las barberías pierden reservas por teléfono o por DM. Esta
plantilla es una **landing enfocada en conversión**: muestra el trabajo, genera
confianza y lleva a cada visitante a una reserva guiada que termina en WhatsApp
con el mensaje ya escrito. **No** es un CMS ni un panel: es una página única y
rápida, pensada para leerse en el móvil y actuar en segundos.

## Lo más destacado

- 🧩 **Configuración en un solo archivo** — nombre, colores, fuentes, servicios,
  precios, barberos, horarios, promo, testimonios, FAQ, ubicación, redes y SEO
  viven en [`src/config/site.ts`](src/config/site.ts), validado con `zod` al
  importar (una config inválida falla de inmediato con un error claro).
- 📅 **Reservas que funcionan en móvil** — un flujo paso a paso (servicio →
  barbero → fecha → hora → datos) con **disponibilidad real** calculada a partir
  del horario de la barbería y la duración de cada servicio, en la zona horaria
  del local. Abre WhatsApp con un mensaje prellenado y puede generar un `.ics`.
- 🎨 **Tema desde la config** — los colores y las fuentes de marca se vuelven
  variables CSS mapeadas a utilidades de Tailwind, así que cambiar la config
  reestiliza todo el sitio.
- ⚡ **Hecho para Lighthouse** — Server Components por defecto, `next/image`,
  `next/font`, mapa con carga diferida, formatos de imagen modernos y JS de
  cliente mínimo.
- 🔎 **SEO y compartir** — metadatos completos, JSON-LD `HairSalon`, imagen de
  Open Graph generada, `sitemap.xml`, `robots.txt`, manifiesto web e íconos.
- ♿ **Accesible** — pensado para WCAG-AA: foco visible, campos etiquetados,
  soporte de teclado, modal/carrusel/acordeón accesibles, respeta
  `prefers-reduced-motion`.
- 📈 **Analítica** — Vercel Analytics + Speed Insights con eventos personalizados
  (`click_reservar`, `click_whatsapp`, `submit_reserva`).

## Qué hay en la página

La landing es un único scroll, compuesto por un componente por sección (ver
[`src/components/sections/`](src/components/sections/)). Cada bloque es opcional
y el contenido viene de la config.

| Sección | Qué hace |
| ------- | -------- |
| **Hero** | Titular, subtítulo y el CTA principal "Reservar" sobre la foto del local. |
| **Promo** | Banda de oferta de temporada. Se oculta sola cuando no hay promo o cuando expira. Su botón lleva `?promo=1` para que la reserva muestre el precio promocional. |
| **Servicios** | El menú: cada servicio con precio, duración y qué incluye. |
| **Por qué nosotros** | Señales de confianza / razones para elegir el local. |
| **Equipo** | Los barberos. Cada tarjeta abre un modal de perfil con bio, experiencia y un enlace a su trabajo. |
| **Galería** | Muestra **antes/después** por barbero. Arrastra el control central (o el deslizador) para comparar; la imagen en sí sigue siendo desplazable al tacto. |
| **El local** | Carrusel de fotos de la barbería física. |
| **Cómo funciona** | Los pasos de la reserva, explicados en tres momentos. |
| **Testimonios** | Carrusel de reseñas de clientes con calificación por estrellas. |
| **Ubicación y horarios** | Dirección, horario de atención y un mapa con carga diferida. |
| **FAQ** | Acordeón accesible de preguntas frecuentes. |
| **CTA final** | Un último empujón para reservar antes del pie de página. |

Un botón flotante de **WhatsApp** acompaña al visitante en todas las secciones
(oculto en la página de reserva, donde WhatsApp ya es el paso final).

## Cómo se ve

Capturas reales de la plantilla en funcionamiento (contenido de demo —
reemplázalo por el del local en [`public/images/`](public/images/)).

| Inicio (móvil) | Flujo de reserva (móvil) |
| -------------- | ------------------------ |
| <img src="docs/media/home-mobile.png" width="320" alt="La landing en móvil" /> | <img src="docs/media/booking-mobile.png" width="320" alt="Flujo de reserva en móvil" /> |

La galería **antes/después** por barbero:

![Galería antes/después](docs/media/gallery.png)

## El embudo de reserva

La reserva es todo el punto, así que vale la pena entender cómo fluye:

1. Cualquier botón **"Reservar"** (o `/reservar`) abre el flujo paso a paso. El
   botón puede preseleccionar un servicio, un barbero o la promo mediante la
   query string (`?servicio=…&barbero=…&promo=1`).
2. El visitante elige **servicio → barbero → fecha → hora → sus datos**. Las
   fechas y horas son **reales**: solo se ofrecen los días en que el local abre y
   los espacios que aún caben según la duración del servicio (en
   `hours.timezone`).
3. Al confirmar, WhatsApp se abre con un **mensaje en español prellenado**
   (servicio, barbero, fecha, hora, nombre, teléfono —y el precio de la promo
   cuando hay `?promo=1`), listo para enviar. El visitante también puede
   descargar un evento de calendario **`.ics`**.
4. **El correo es opcional.** Si se configuran `RESEND_API_KEY` +
   `BOOKING_NOTIFY_EMAIL`, el local también recibe un email, pero un correo
   ausente o fallido nunca bloquea la reserva. WhatsApp es siempre la fuente de
   verdad.

La lógica de reserva vive en helpers puros y testeados en
[`src/lib/`](src/lib/) (`availability.ts`, `whatsapp.ts`, `ics.ts`) y la interfaz
en [`src/components/booking/`](src/components/booking/).

## Stack técnico

- **Next.js 16** (App Router, Turbopack) + **React 19** + **TypeScript**
- **Tailwind CSS 4** (CSS-first `@theme`)
- **motion** (animaciones), **lucide-react** (íconos), **zod** (validación de config)
- **resend** (emails de reserva opcionales), **@vercel/analytics** + **speed-insights**
- **Vitest** (unitarias) + **Playwright** (E2E)

## Primeros pasos

Requisitos: **Node.js 20.9+** (22 recomendado).

```bash
npm install
npm run dev     # http://localhost:3000
```

Scripts:

| Comando                | Descripción                         |
| ---------------------- | ----------------------------------- |
| `npm run dev`          | Servidor de desarrollo (Turbopack)  |
| `npm run build`        | Build de producción                 |
| `npm run start`        | Servir el build de producción       |
| `npm run lint`         | ESLint                              |
| `npm run typecheck`    | TypeScript (`tsc --noEmit`)         |
| `npm run test`         | Pruebas unitarias (Vitest)          |
| `npm run test:e2e`     | Pruebas E2E (Playwright)            |
| `npm run format`       | Prettier (escritura)                |

## Adaptar la plantilla

Todo está en **[`src/config/site.ts`](src/config/site.ts)**. Edítalo y tanto el
texto **como** el estilo lo siguen — los componentes nunca escriben texto de
negocio a mano. Los valores marcados con `// TODO: replace` son de relleno.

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

- **Colores y fuentes** — `brand.colors` + `brand.fonts`. Las fuentes nuevas
  deben registrarse primero en [`src/app/fonts.ts`](src/app/fonts.ts) (agrega un
  loader de `next/font`). El esquema valida al importar, así que los errores
  fallan rápido.
- **Imágenes** — ponlas en [`public/`](public/) y referencia sus rutas en la
  config (p. ej. `/images/cortes/fade-barba.jpg`).
- **Idioma** — el código, los nombres de archivo y los commits van en inglés;
  todo el texto de cara al visitante está en **español (Colombia)**.
- **Otro look** — cambia a una config de ejemplo incluida; ver
  [`src/config/examples/README.md`](src/config/examples/README.md).

## Variables de entorno

Todas opcionales — el sitio funciona por completo sin ellas (las reservas van por
WhatsApp). Solo habilitan una notificación por **email opcional** al local cuando
se envía una reserva. Ver [`.env.example`](.env.example).

| Variable               | Propósito                                            |
| ---------------------- | ---------------------------------------------------- |
| `RESEND_API_KEY`       | Clave de API de Resend para habilitar los emails     |
| `BOOKING_NOTIFY_EMAIL` | Bandeja que recibe las notificaciones de reserva     |
| `BOOKING_FROM_EMAIL`   | Dirección "from" verificada en Resend (opcional)     |

Si falta `RESEND_API_KEY` o `BOOKING_NOTIFY_EMAIL`, se omite el email y la
reserva igual se completa por WhatsApp.

## Pruebas

```bash
npm run test             # unitarias (disponibilidad, enlace de WhatsApp, ICS, config)
npx playwright install   # una vez, para descargar los navegadores
npm run test:e2e         # flujo de reserva móvil de principio a fin
```

## Lighthouse

Objetivo: **móvil ≥ 95** en Rendimiento, Accesibilidad, Buenas prácticas y SEO.
Mídelo contra el build de producción:

```bash
npm run build && npm run start
# luego corre Lighthouse (preset móvil) en http://localhost:3000 en una ventana de incógnito
```

## Despliegue (Vercel)

1. Sube a GitHub e importa el repo en [Vercel](https://vercel.com).
2. (Opcional) agrega `RESEND_API_KEY`, `BOOKING_NOTIFY_EMAIL`, `BOOKING_FROM_EMAIL`
   en **Project → Settings → Environment Variables**.
3. Pon `seo.siteUrl` en `src/config/site.ts` con tu URL de producción (la usan los
   metadatos, el canonical, el sitemap y el JSON-LD).

## Estructura del proyecto

```
src/
  app/          layout, page, reservar/ (reserva), rutas SEO, fonts.ts, globals.css
  components/   UI compartida + sections/ (una por sección) + booking/
  config/       schema.ts (zod), site.ts (config activa), examples/
  lib/          lógica pura: availability, whatsapp, ics, theme, format, structured-data (+ tests)
e2e/            specs de Playwright
public/images/  imágenes de demo (local, barberos, cortes antes/después)
```

## Licencia

MIT — úsala para tu barbería o la de tus clientes.
