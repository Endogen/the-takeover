# The Takeover — How AI Will Take Over the World

**Live:** [endogen.github.io/the-takeover](https://endogen.github.io/the-takeover/)

A modern, responsive one-page site built with **Next.js 16 (App Router)**, **Tailwind CSS v4**, and **[shadcn/ui](https://ui.shadcn.com/)** (Nova preset, Radix primitives). Dark-first design: deep blue-black canvas with electric violet → cyan accents.

The site is deployed to GitHub Pages automatically on every push to `main` (see `.github/workflows/deploy-pages.yml`).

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

## How this site was built

This website was created by the open-weight model **[unsloth/Qwen3.8-27B-GGUF](https://huggingface.co/unsloth/Qwen3.8-27B-GGUF)**, running locally, from a single prompt:

> create a modern, great looking one-page website based on next js and https://ui.shadcn.com/
> it needs to be professional, working fine on a mobile and desktop and be about the following:
> how AI will take over the world

It took the model **2 hours 41 minutes** to complete, running on this hardware:

| Component | Details                                                                 |
| --------- | ----------------------------------------------------------------------- |
| CPU       | Intel Core Ultra 9 285HX                                                |
| GPU       | NVIDIA RTX PRO 4000 Blackwell Generation Laptop GPU (16 GB VRAM)        |
| RAM       | 64 GB                                                                   |
| OS        | Windows 11 Enterprise                                                   |

## Content disclaimer

The copy is a speculative essay for discussion — dates and figures are illustrative projections, not forecasts.
