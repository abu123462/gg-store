# GG — premium e-commerce storefront

React 19 + TypeScript + Tailwind CSS 4 + Motion + Lucide, built with Vite. Smooth scrolling by Lenis.

```bash
npm install
npm run dev        # local development
npm run build      # production build in dist/ (real URLs, needs SPA fallback to index.html)
npx vite build --mode artifact --outDir dist-artifact   # self-contained preview (relative paths, #name routing)
```

## What's inside

- **Routes:** `/`, `/shop` (`?category=&q=&sort=&stock=1&max=`), `/product/:slug`, `/cart`, `/checkout`, `/story`, `/help`, 404.
- **Catalogue:** `src/lib/data.ts` — products, categories, promo code (`GGFIRST`, 15%) and free-shipping threshold.
- **Cart:** `src/lib/cart.tsx` — context store persisted to `localStorage` (`gg.cart.v1`), stock-capped quantities, fly-to-bag animation.
- **Checkout:** clearly labelled demo. No card fields, no payment API; the confirmation exists on screen only.
- **Motion:** intro loader (once per session), curtain page transitions, split-word headline reveals, scroll parallax, magnetic buttons, custom desktop cursor, animated mega menu and mobile menu. All motion respects `prefers-reduced-motion`.
- **Images:** `public/img/*.webp` at 640 w and 1400 w, generated from Unsplash photos by `scripts/optimize.mjs`. They are stand-ins: swap in your own product photography before launch.

## Tests

With `npx vite preview --port 4173` running:

```bash
node scripts/smoke.cjs <screenshot-dir>   # every route, desktop + iPhone, console errors, horizontal overflow
node scripts/flows.cjs                    # search, filters, quick view, sizes, cart persistence, checkout, menus
```
