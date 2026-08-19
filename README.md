# NEXORA

**Turn your data into decisions.**

NEXORA is a fictional AI-powered analytics workspace concept — a premium SaaS landing page built as a frontend engineering demonstration. It showcases how teams could transform complex business data into clear insights, intelligent reports, and actionable decisions.

## Acdyon Technologies Frontend Challenge

This project was created for the **Acdyon Technologies Frontend Challenge (Part 2 — The Premium Home Page)**. NEXORA is a concept product designed to demonstrate frontend engineering craft, visual design sensibility, and production-quality code standards. It is not a real product with real users or revenue.

## Features

- **Responsive premium landing page** — optimized for 390px mobile through 1440px desktop
- **Interactive product dashboard** — built as real React components with SVG charts, metric cards, sidebar navigation, and AI insight panels
- **AI insights visualization** — demonstrating how the product would surface data patterns
- **Feature sections** — with hover micro-interactions and scroll reveal animations
- **Subtle motion design** — using Framer Motion for entrance animations and hover states
- **Mobile navigation** — collapsible hamburger menu with smooth transitions
- **Accessibility considerations** — semantic HTML, ARIA labels, keyboard focus states, color contrast
- **Easter egg** — Konami code activation (↑↑↓↓←→←→BA)

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI framework |
| TypeScript | Type safety |
| Vite | Build tool and dev server |
| Tailwind CSS v4 | Utility-first styling |
| Framer Motion | Animations |
| Lucide React | Icon library |

## Run Locally

```bash
npm install
npm run dev
```

The dev server will start at `http://localhost:5173`.

## Production Build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── ProductDashboard.tsx
│   ├── FeatureSection.tsx
│   ├── FeatureCard.tsx
│   ├── AIInsights.tsx
│   ├── HowItWorks.tsx
│   ├── FinalCTA.tsx
│   └── Footer.tsx
├── data/
│   └── siteData.ts
├── hooks/
│   ├── useScrollReveal.ts
│   └── useEasterEgg.ts
├── App.tsx
├── main.tsx
└── index.css
```

## Design Decisions

- **Dark theme with restrained accents** — a deep navy-black background (#070A0F) with indigo/violet accent gradients used sparingly for CTAs and highlights
- **Real dashboard components** — the product visualization is built with actual React components and SVG charts, not screenshots or images
- **Data separated from presentation** — all text content, metrics, and configuration live in `siteData.ts` for maintainability
- **Minimal dependencies** — only essential libraries (React, Tailwind, Framer Motion, Lucide) to keep the bundle lightweight

See [DECISIONS.md](./DECISIONS.md) for a detailed rationale.

## Honesty Statement

All dashboard values (₹12.4M revenue, 7.8% conversion, etc.) and product examples shown in the UI are **demonstration data only**. They are not real company statistics, user metrics, or business claims. NEXORA is a concept product — no real customers, testimonials, partnerships, or user counts are fabricated anywhere on this page.
