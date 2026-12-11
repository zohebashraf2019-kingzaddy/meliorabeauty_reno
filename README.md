# Meliora Beauty Reno: Website

Luxury esthetics website for **Meliora Beauty LLC** (Cassandra Marquez, Licensed Advanced Esthetician), 507 Casazza Dr, Suite E, Reno, NV.

Built with Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer Motion and Lucide icons. Designed for Vercel.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Where to edit content

| What | File |
|---|---|
| All 49 services: prices, durations, descriptions, Square booking links | `src/data/services.ts` |
| Business info, hours, holiday closures, links, seasonal promo on/off, giveaway | `src/data/site.ts` |
| Results gallery and before/after pairs | `src/data/gallery.ts` |
| Policies & FAQ wording | `src/app/policies/page.tsx` |

- **Seasonal promo:** set `promotion.enabled` to `false` in `site.ts` to hide it everywhere.
- **Giveaway:** stays hidden until `giveaway.active` is `true` (needs Cassandra's approval and rules).
- **Before/after sliders:** appear automatically once genuine, approved pairs are added to `beforeAfter` in `gallery.ts`.

## Integrations

- **Booking:** Square Appointments. Every service links to its own Square page. No calendar or payments are handled on this site.
- **Gift cards:** Square Gift Cards.
- **Skincare store:** GlyMed Plus (`glymedplus.com/store/meliorabeauty`).
- **Contact form:** `/api/contact` sends via [Resend](https://resend.com). Copy `.env.example` to `.env.local` (or add in Vercel → Settings → Environment Variables):
  - `RESEND_API_KEY`
  - `CONTACT_TO_EMAIL` (Cassandra's business email)
  - `CONTACT_FROM_EMAIL` (optional)
  - `NEXT_PUBLIC_SITE_URL` (final domain, used for SEO, sitemap and canonical URLs)

Until the email variables are set, the form shows a friendly message pointing visitors to call or DM.

## Before launch (confirm with Cassandra)

- First-time facial price ($135 menu vs $158 in a business summary). Site uses the $135 menu price.
- ProCell face/neck/décolleté series: savings are calculated from single-session prices ($0 for the 3-pack, $75 for the 6-pack), not the advertised $75/$225.
- Cancellation wording: 48-hour general policy vs 24-hour treatment-series policy.
- Business email for the contact form.
- Direct Google review link (replace `googleReviews` in `site.ts`).
- Permission to publish client photos; any ProCell/BioRePeel before/after photos.
- Photos still needed: Cassandra working on lashes, conference/education photos, lash extension and waxing imagery.

---
Website designed & developed by [Nexora Digital LLC](https://www.nexoradigital.live).
