# Testing & Verification Report — Foodora Studio

All checks below were executed against the running application (`http://localhost:5173/`), `vitest`, `oxlint`, and `vite build`.

## Automated Checks

- **Unit Tests (`npm test`)**:
  - `src/utils/pricing.test.js`: **7 / 7 tests passed**
  - Covers: customization unit pricing (size deltas + multiple add-ons), line-item totals, coupon validation (min order, expiry, first-order-only), percentage cap (`maxDiscount`) vs. flat discount cap, 5% demo GST rounding, free delivery threshold (₹499), and empty cart edge case.
- **Linter (`npm run lint`)**:
  - `oxlint`: **0 warnings, 0 errors**.
- **Production Build (`npm run build`)**:
  - `vite build`: **Passed** cleanly with route-level code splitting (`dist/`).

## Interactive & Browser Verification Checklist

| Area | Verification | Status |
| :--- | :--- | :--- |
| **Pages Load** | `/`, `/discover`, `/restaurant/:id`, `/taste-explorer`, `/mood`, `/search`, `/compare`, `/cart`, `/checkout`, `/tracking`, `/profile`, and `*` (404) all load with HTTP 200 and zero console errors. | Passed |
| **Navigation & Theme** | Desktop nav links, Mobile Menu drawer, City selector, and Light/Dark theme toggle (with no-flash script in `index.html`) verified. | Passed |
| **Discover Filters** | Grid/List view toggle, Pure Veg Only, Cuisine, Rating, Price, Delivery Time, and URL-synced `useSearchParams()` verified. | Passed |
| **Smart Search** | Live suggestions, grouped results (Cuisines, Restaurants, Dishes), persisted recent searches, and clear search verified. | Passed |
| **Customization Modal** | `DishModal` live price calculation (`(₹210 + ₹90 + ₹35) × 2 = ₹670`), Escape key close, and editing items from Cart/Checkout verified. | Passed |
| **Cart & Coupons** | Transparent subtotal, delivery fee, 5% demo GST, `MONSOON10` expiry rejection, and `CRAVE20` discount application verified. | Passed |
| **Checkout Validation** | 5-step guest checkout with inline validation on Step 1 (name, 10-digit phone, email), Step 2 address selection/creation, Step 3 summary, Step 4 demo UPI, and Step 5 confirmation (`FS-xxxxxx`). | Passed |
| **Taste Explorer & Mood** | `+`/`-` non-drag controls on Taste Explorer sliders, Veg filter, and 7-mood selector with visible `"Why this matched"` rule explanations. | Passed |
| **Tracking & Profile** | 6-stage simulated tracker progression, saved addresses creation, veg preference switch, and localStorage persistence verified. | Passed |
| **Responsive & Overflow** | Verified at `390×844` and `1440×900` across pages (and `320×700` on initial shell) with zero horizontal overflow (`scrollWidth <= innerWidth`). | Passed |
| **Images & Keys** | All local SVG assets in `public/images/` load with HTTP 200/304 and non-zero rendered dimensions; zero missing React key warnings. | Passed |
| **Keyboard Walkthrough** | Skip link (`#main-content`), Tab focus rings, Escape closing modals/drawer, and slider arrow keys verified. | Passed |
