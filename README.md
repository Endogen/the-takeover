# The Takeover — How AI Will Take Over the World

A modern, responsive one-page site built with **Next.js 16 (App Router)**, **Tailwind CSS v4**, and **[shadcn/ui](https://ui.shadcn.com/)** (Nova preset, Radix primitives). Dark-first design: deep blue-black canvas with electric violet → cyan accents.

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
```

Production:

```bash
npm run build
npm run start
```

## Page structure

| Section        | File                                   | What it does                                        |
| -------------- | -------------------------------------- | --------------------------------------------------- |
| Navbar         | `components/site/navbar.tsx`           | Sticky glass nav, scroll state, animated mobile menu (client component) |
| Hero           | `components/site/hero.tsx`             | Gradient headline, terminal accent card, domain ticker marquee |
| Thesis         | `components/site/thesis.tsx`           | Three "why it's inevitable" cards                   |
| Phases         | `components/site/phases.tsx`           | Five-phase vertical timeline                        |
| Capabilities   | `components/site/capabilities.tsx`     | Six-domain capability grid                          |
| Signals        | `components/site/signals.tsx`          | Big-number stats band (labeled as projections)      |
| FAQ            | `components/site/faq.tsx`              | shadcn accordion                                    |
| Closing/Footer | `components/site/closing.tsx`          | Final CTA + footer                                  |

Shared bits: `components/site/section-heading.tsx`, theme in `app/globals.css`.

## Design notes

- **Theme** — all tokens live in `app/globals.css`: light fallback under `:root`, the dark palette under `.dark` (the `<html>` element carries the `dark` class). Brand accents are exposed as `--brand-violet` / `--brand-cyan`.
- **Custom utilities** — `text-gradient`, `bg-grid`, `bg-radial-fade` (Tailwind v4 `@utility`) plus `.glow-*` orbs and keyframe animations (`fade-up`, `marquee`, `drift`). All motion respects `prefers-reduced-motion`.
- **Responsive** — single-column stacking below `sm`, 2–3 column grids from `sm`/`lg`; the mobile menu is a client component with an animated grid-rows collapse.

## Content disclaimer

The copy is a speculative essay for discussion — dates and figures are illustrative projections, not forecasts.
