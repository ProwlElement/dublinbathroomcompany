# Dublin Bathroom Company

Marketing website for **Dublin Bathroom Company** — _Beautiful Bathrooms. Designed for Everyday Living._

Premium bathroom renovations across Dublin: complete renovations, walk-in showers, wet rooms, tiling, plumbing and small-bathroom transformations. Positioning: **premium bathrooms at sensible prices.**

## Tech stack

- **Nuxt 4** + **Vue 3** + **TypeScript**
- **Tailwind CSS v4** (via `@tailwindcss/vite`)
- **@nuxt/image** — image optimisation (Unsplash provider for placeholders)
- **@nuxt/fonts** — self-hosted Plus Jakarta Sans + Inter
- **@nuxt/content** — content collections (project gallery)
- **@nuxtjs/seo** — sitemap, robots, schema.org, OpenGraph/Twitter meta
- **GSAP** + ScrollTrigger — subtle scroll reveals & staggers
- Static Site Generation (`nuxt generate`)

## Project structure

```
app/
  assets/css/main.css      # Tailwind theme tokens & base styles
  components/              # HeroSection, ServiceGrid, BeforeAfterCard, etc.
  composables/useSeo.ts    # usePageSeo / schema.org helpers
  data/                    # site, services, process, testimonials, faqs
  layouts/default.vue      # QuoteBanner + header + footer shell
  pages/                   # 8 routes (see below)
  plugins/gsap.client.ts   # registers GSAP + ScrollTrigger
  types/index.ts           # shared TypeScript interfaces
content/projects/*.yml     # gallery project content collection
content.config.ts          # Nuxt Content collection schema
nuxt.config.ts             # modules, SEO site config, image provider
```

## Routes

`/` · `/bathroom-renovations` · `/walk-in-showers` · `/wet-rooms` · `/gallery` · `/process` · `/about` · `/contact`

## Setup

```bash
npm install
```

## Development

```bash
npm run dev   # http://localhost:3000
```

> On macOS you may need to raise the open-file limit for the dev file watcher:
> `ulimit -n 10240 && npm run dev`

## Build (static)

```bash
npm run generate   # outputs fully static site to .output/public
npm run preview    # preview the production build locally
```

## Deployment

The site is fully static. Deploy `.output/public` to any static host
(Netlify, Vercel, Cloudflare Pages, GitHub Pages, S3/CloudFront).
See `netlify.toml` for a ready-to-use Netlify configuration.

## Images

Placeholder photography is served from Unsplash via the `@nuxt/image` `unsplash`
provider. Replace the photo IDs in `app/data/*` and `content/projects/*.yml`
with your own project photography before launch.

## Content & SEO notes

- Update business details (phone, email, address) in `app/data/site.ts`.
- Set the production domain in `nuxt.config.ts` → `site.url`.
- The contact form is front-end only; wire it to Formspree, Netlify Forms or an
  email API in `app/components/ContactForm.vue` before going live.
