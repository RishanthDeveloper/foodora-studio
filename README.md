# Foodora Studio

> **Discover. Crave. Experience.**  
> An editorial restaurant discovery and curated food-ordering web application built with React 19, Vite 8, Tailwind CSS v4, Motion, GSAP ScrollTrigger, and Zustand.

> **Demo Data Notice:** This is a 100% frontend portfolio application. All restaurants, dishes, ratings, review counts, delivery times, opening hours, coupons, and order tracking stages are local sample data. No backend, real accounts, or real payments are used.

---

## Problem Statement

Most food-delivery interfaces overwhelm diners with cluttered banners, hidden delivery fees until the final checkout step, and opaque recommendations. Diners looking for specific flavour profiles (spice, sweetness, richness) or dietary preferences often have to scroll endlessly through generic lists.

## Objectives

- Design an **editorial, high-contrast food-tech experience** with serif display typography (`Fraunces`) and clean UI text (`Inter`).
- Surface **transparent pricing** (delivery fee, 5% demo GST, and coupon discounts) directly inside the Cart before checkout.
- Provide **rule-based flavour & mood discovery** (`Taste Explorer` and `Food Mood Selector`) with explicit, explainable matching rules—no black-box AI.
- Ensure **WCAG 2.2 AA accessibility**, keyboard-only navigation, `prefers-reduced-motion` support, and zero horizontal overflow down to `320px`.

---

## Features

1. **Editorial Homepage**: City-aware hero, time-aware demo offers, cuisine categories, popular kitchens, trending plates, curated collections, copyable coupons, seasonal spotlight, and GSAP ScrollTrigger reveals.
2. **Discover (`/discover`)**: 16 invented kitchens across 10+ cuisines, Grid/List view toggle, URL-synced filters (veg-only, cuisine, collection, min rating, max price, max delivery time, search), and sorting.
3. **Smart Search (`/search`)**: Instant search across restaurants, dishes, ingredients, and cuisines with live suggestions, persisted recent searches, and grouped results.
4. **Restaurant Detail & Dish Modal (`/restaurant/:id`)**: Cover hero, demo hours, sticky menu categories, menu search, and accessible `DishModal` with portion sizes, add-ons, kitchen notes, and live total calculation.
5. **Taste Explorer (`/taste-explorer`)**: Interactive Spice, Sweetness, and Richness sliders (with `+`/`-` buttons and arrow-key support) plus cuisine, diet, price, and popularity filters across 96 dishes.
6. **Food Mood Selector (`/mood`)**: 7 culinary moods (`Comfort`, `Spicy`, `Healthy`, `Sweet`, `Quick Bites`, `Celebration`, `Traditional`) with a visible **"Why this matched"** explanation on every dish card.
7. **Kitchen Comparison (`/compare`)**: Side-by-side comparison of up to 3 restaurants across rating, delivery time, price for two, delivery fee, and diet.
8. **Cart & Coupons (`/cart`)**: Live item editing via `DishModal`, quantity steppers, coupon validation (min order, expiry, first-order-only, percentage caps vs. flat discounts), and full fee + 5% demo GST breakdown.
9. **5-Step Guest Checkout (`/checkout`)**: Customer info, saved-address management, editable order summary, demo payment UI, and confirmation—no account required.
10. **Simulated Order Tracking (`/tracking`)**: 6-stage animated order tracker with auto-advance and manual step controls, clearly labelled as a simulation.
11. **Profile & Local Persistence (`/profile`)**: Saved kitchens, favourite dishes, recently viewed, demo order history with one-click reorder, address book, and theme/diet preferences.

---

## Tech Stack

- **Framework**: React 19 (`react` 19.3.1, `react-dom` 19.3.1) + Vite 8 (`vite` 8.4.5, `@vitejs/plugin-react` 6.3.1)
- **Styling**: Tailwind CSS v4 (`tailwindcss` 4.3.5, `@tailwindcss/vite` 4.3.5) with CSS `@theme` tokens
- **Routing**: `react-router-dom` 7.18.8 with `React.lazy` route-level code splitting
- **State & Persistence**: `zustand` 5.1.1 (`persist` middleware with `try/catch`-wrapped `localStorage`)
- **Animation**: `motion` 15.0.4 (`motion/react`) + `gsap` 3.15.1 (`ScrollTrigger` with `gsap.matchMedia()`)
- **Typography & Icons**: `@fontsource/fraunces`, `@fontsource/inter`, `lucide-react`
- **Testing & Linting**: `vitest` 5.1.2, `oxlint` 1.98.0

---

## Screenshots (Before & After Audit)

| Before Audit (Home) | After Audit (Home — Real Photos & TN Editorial) |
| :---: | :---: |
| ![Before Home](docs/screenshots/before-home.png) | ![After Home](docs/screenshots/after-home.png) |

| Before Audit (Discover) | After Audit (Discover — Tamil Nadu Kitchens) |
| :---: | :---: |
| ![Before Discover](docs/screenshots/before-discover-fallback.png) | ![After Discover](docs/screenshots/after-discover.png) |

| After Audit (Mobile 390px) |
| :---: |
| ![After Mobile Home](docs/screenshots/after-home-390.png) |

---

## Getting Started

### Prerequisites
- Node.js **20.19+** or **22.12+** (verified on Node v24.18.0)

### Installation & Local Development

```bash
git clone https://github.com/RishanthDeveloper/foodora-studio.git
cd foodora-studio
npm install
npm run dev
```

### Available Scripts

- `npm run dev` — Start Vite development server
- `npm run build` — Build production bundle into `dist/`
- `npm run preview` — Preview production build locally
- `npm run lint` — Run `oxlint` across the codebase
- `npm test` — Run Vitest unit tests (`src/utils/pricing.test.js`)

---

## Folder Structure

```text
foodora-studio/
├── docs/screenshots/       # Captured verification screenshots
├── public/
│   ├── favicon.svg         # Custom brand icon
│   └── images/             # Local restaurant & dish SVGs + ATTRIBUTION.md
├── src/
│   ├── components/         # common, food, layout, restaurant
│   ├── data/               # config.js, coupons.js, dishes.js, moods.js, restaurants.js
│   ├── pages/              # 12 lazy-loaded route pages + NotFound
│   ├── store/              # cartStore.js, uiStore.js, userStore.js
│   ├── styles/             # index.css (Tailwind v4 @theme & accessibility rules)
│   ├── utils/              # pricing.js, pricing.test.js, storage.js
│   ├── App.jsx             # Router, ErrorBoundary, MotionConfig
│   └── main.jsx            # Fontsource imports & React mount
├── vercel.json             # SPA rewrite for client-side routes
└── vite.config.js          # Vite + React + Tailwind v4 plugin
```

---

## Deployment (Vercel)

- **Live Deployment**: _[Add your Vercel URL here after importing]_
- **Steps**:
  1. Push this repository to GitHub.
  2. Import the repository in [Vercel](https://vercel.com/).
  3. Framework Preset: **Vite**
  4. Build Command: `npm run build`
  5. Output Directory: `dist`
  6. `vercel.json` is preconfigured with an SPA rewrite (`/(.*) -> /index.html`) so deep links never 404.

---

## Future Enhancements

- Multi-kitchen split-cart scheduling for group orders.
- Exportable/printable receipt view for demo orders.
- Additional regional Indian micro-cuisines (Assamese, Kashmiri, Goan).

## Image Attribution

All 32 photographs in `public/images/photos/` are real, free-licensed photographs sourced from Wikimedia Commons and converted to local WebP (`900x600`, under 200 KB each). See [public/images/ATTRIBUTION.md](public/images/ATTRIBUTION.md) for photographer, license, and source URLs.

## Author

**Rishanth P** — [github.com/RishanthDeveloper](https://github.com/RishanthDeveloper)

## License

This project is licensed under the [MIT License](LICENSE).
