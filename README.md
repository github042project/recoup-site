# Recoup

Marketing site for Recoup — a fintech product that finds and cancels
forgotten subscriptions, taking a cut only when it actually saves the
user money.

Built with Next.js (App Router), TypeScript, Tailwind CSS, and
Framer Motion. Single-page, section-based layout themed around a
"ledger, not dashboard" concept: tabular-numeral money figures and an
ink-stamp animation for cancellations.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Structure

- `src/app` — root layout, global styles, page assembly
- `src/components/sections` — one component per landing page section
- `src/components/ledger` — the interactive audit demo and stamp animation
- `src/components/graphics` — custom SVG illustrations and icons
- `src/lib/data.ts` — copy and demo data (subscriptions, testimonials, FAQ)

## Build

```bash
npm run build
```
