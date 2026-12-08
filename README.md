# Saahvik

Marketing website for **Saahvik** (SAAHVIK Digital Solutions, Sikar): websites,
mobile apps, Google Maps listings, booking automation and custom software.

Built with **Next.js 14 (App Router) + TypeScript**. Deployed on Vercel from the
default branch.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Structure

```
app/(site)/page.tsx       — Home page (all sections)
app/(site)/home.css       — Home page styles (Sunrise Hostels theme)
app/globals.css           — Tokens, header, footer
components/home/          — Price table (₹ / $ toggle)
components/SiteHeader.tsx, SiteFooter.tsx, brand/
lib/site.ts               — Contact details, hours, WhatsApp link helper
public/work/              — Screenshots of client work
```

Old template-marketplace URLs (/templates, /tiers, /demo, /custom, /coming-soon)
redirect to the home page (`next.config.mjs`).
