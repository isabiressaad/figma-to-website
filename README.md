# Atlas Trails — responsive landing page (Next.js + Tailwind)

A complete marketing website for a (fictional) trekking company in Morocco's Atlas Mountains,
designed and built to show how I turn a design into a fast, accessible, production-ready site.

| Desktop | Mobile |
|---|---|
| ![Desktop](docs/desktop.jpg) | ![Mobile](docs/mobile.jpg) |

## Highlights

- **Interactive elevation profile** of the Toubkal trek: hover, tap or use the keyboard to explore each stop
- **Pixel-precise, responsive layout** from 360 px phones to large desktops (the chart scrolls sideways on small screens)
- **Booking request form** with clear inline validation and a confirmation state
- **Accessible**: semantic HTML, keyboard focus styles, skip link, `aria-live` updates, labelled form fields
- **Fast**: static page, about 90 kB of JavaScript, Google Fonts self-hosted by `next/font`
- Design tokens (colors, fonts) in one place: `tailwind.config.ts`

## Stack

Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS · `next/font` (Archivo + Public Sans)

## Run it

```
npm install
npm run dev
```

Open http://localhost:3000. Production build: `npm run build && npm start`.
Deploy for free on Vercel by importing the GitHub repository.

## Project structure

```
app/layout.tsx              fonts, metadata
app/page.tsx                page sections and content
components/ElevationProfile interactive SVG chart
components/RequestForm      form with validation
lib/treks.ts                trek data and route waypoints
tailwind.config.ts          design tokens
```

## Note

Atlas Trails is a fictional company and the form is not connected to a backend.
In a client project it would send requests to email, a CRM or a booking tool.
