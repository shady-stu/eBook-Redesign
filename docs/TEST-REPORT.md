# Test Report — EMicroLearn Website Redesign

| | |
|---|---|
| **Date** | 26 November 2026 |
| **Build** | `main` branch, generated with `npm run build` |
| **Environment** | Windows · Node.js 24.22 · Microsoft Edge 158 (Chromium, headless) driven by playwright-core 1.65.1 · axe-core 4.14.1 · Lighthouse 13.6.0 |
| **Server** | Local static server `scripts/serve.mjs` (gzip enabled, `http://localhost:8080`) |
| **Scope** | 32 localized pages (16 English + 16 Arabic) — 13 page templates + 3 article-detail pages per language |

> Every result below was actually produced by the scripts in `/tests`. Raw output is in
> [`qa-results.json`](qa-results.json) and [`lighthouse-results.json`](lighthouse-results.json).
> Nothing was tested on real phones/tablets, in Firefox/Safari, or with a screen reader — see [Not tested](#not-tested).

---

## 1. Summary

| Area | Result |
|---|---|
| Responsive layout — 32 pages × 5 widths (360, 390, 768, 1024, 1440 px) = **160 runs** | ✅ No horizontal overflow, no clipped/overlapping layout detected |
| Console errors, JS exceptions, failed / 4xx requests (160 runs) | ✅ None |
| Automated accessibility — axe-core WCAG 2.0/2.1 A + AA, at 1440 and 390 px (64 runs) | ✅ 0 violations (includes colour contrast) |
| Structure & SEO — one `<h1>`, `lang`/`dir`, unique title + description, canonical, hreflang (en, ar, x-default) | ✅ All 32 pages |
| Links & assets — every local `href`/`src`/`srcset` and in-page anchor | ✅ All resolve |
| Language switcher → equivalent page in the other language | ✅ All 32 pages |
| Hero images not lazy-loaded; other images lazy | ✅ |
| Interaction tests | ✅ **20 / 20** passed (10 per language) |
| Lighthouse (10 representative pages, mobile + desktop) | ✅ Mobile performance **94–99**, desktop **100**; Accessibility / Best practices / SEO **100** on all 20 runs |

---

## 2. Interaction tests (`npm test`)

| Result | Test |
|:-:|---|
| ✅ Pass | en: mobile menu opens, Escape closes and restores focus |
| ✅ Pass | en: services dropdown keyboard navigation |
| ✅ Pass | en: language switch opens equivalent page (keeps query) |
| ✅ Pass | en: digital library search, category filter and empty state |
| ✅ Pass | en: blog search, filter, empty state and pagination |
| ✅ Pass | en: gallery filter + lightbox keyboard (arrows, Escape, focus return) |
| ✅ Pass | en: FAQ accordion toggles |
| ✅ Pass | en: contact form validation & honest "not sent" state |
| ✅ Pass | en: newsletter validates and states it is not connected |
| ✅ Pass | en: article copy-link writes the page URL to the clipboard |
| ✅ Pass | ar: mobile menu opens, Escape closes and restores focus |
| ✅ Pass | ar: services dropdown keyboard navigation |
| ✅ Pass | ar: language switch opens equivalent page (keeps query) |
| ✅ Pass | ar: digital library search, category filter and empty state |
| ✅ Pass | ar: blog search, filter, empty state and pagination |
| ✅ Pass | ar: gallery filter + lightbox keyboard (arrows, Escape, focus return) |
| ✅ Pass | ar: FAQ accordion toggles |
| ✅ Pass | ar: contact form validation & honest "not sent" state |
| ✅ Pass | ar: newsletter validates and states it is not connected |
| ✅ Pass | ar: article copy-link writes the page URL to the clipboard |

Notes
- **Blog pagination**: there are only 3 approved articles and the page size is 6, so pagination is correctly hidden in normal use. The test forces a page size of 1 to verify page buttons, `aria-current` and content changes.
- **Lightbox in Arabic**: `ArrowLeft` moves to the *next* image (visual RTL direction); verified.
- **Contact form**: verifies required/format errors, `aria-invalid`, error summary focus, optional phone, and that the final message explicitly says the message **has not been sent** (no backend).

---

## 3. Lighthouse (`npm run test:lighthouse`)

Conditions: Lighthouse default **mobile** profile (simulated slow 4G, 4× CPU slowdown, Moto G-class viewport) and the **desktop** preset; local server with gzip; cold cache; single run per page. Scores vary by a few points between runs and will differ on the production host/CDN.

| Page | Profile | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
|---|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| `en/index.html` | mobile | 97 | 100 | 100 | 100 | 2.0 s | 180 ms | 0.02 |
| `ar/index.html` | mobile | 95 | 100 | 100 | 100 | 1.5 s | 260 ms | 0 |
| `en/about.html` | mobile | 99 | 100 | 100 | 100 | 1.8 s | 120 ms | 0 |
| `ar/services.html` | mobile | 96 | 100 | 100 | 100 | 1.8 s | 210 ms | 0.001 |
| `en/interactive-books.html` | mobile | 98 | 100 | 100 | 100 | 1.7 s | 150 ms | 0.001 |
| `ar/contact.html` | mobile | 97 | 100 | 100 | 100 | 1.8 s | 190 ms | 0 |
| `en/digital-library.html` | mobile | 99 | 100 | 100 | 100 | 1.7 s | 140 ms | 0 |
| `ar/gallery.html` | mobile | 95 | 100 | 100 | 100 | 2.4 s | 210 ms | 0.001 |
| `en/blog.html` | mobile | 98 | 100 | 100 | 100 | 2.0 s | 130 ms | 0 |
| `ar/article-learning-analytics.html` | mobile | 94 | 100 | 100 | 100 | 2.0 s | 250 ms | 0.001 |
| `en/index.html` | desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 ms | 0.001 |
| `ar/index.html` | desktop | 100 | 100 | 100 | 100 | 0.4 s | 30 ms | 0 |
| `en/about.html` | desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 ms | 0 |
| `ar/services.html` | desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 ms | 0.001 |
| `en/interactive-books.html` | desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 ms | 0 |
| `ar/contact.html` | desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 ms | 0.002 |
| `en/digital-library.html` | desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 ms | 0.001 |
| `ar/gallery.html` | desktop | 100 | 100 | 100 | 100 | 0.6 s | 0 ms | 0.001 |
| `en/blog.html` | desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 ms | 0 |
| `ar/article-learning-analytics.html` | desktop | 100 | 100 | 100 | 100 | 0.5 s | 0 ms | 0.001 |

---

## 4. Defects found during testing (and fixed)

| # | Defect | Fix |
|---|---|---|
| 1 | Home hero photo showed the learner from behind (weak focal point) | Swapped to a front-facing photo; original reused lower on the Services page |
| 2 | Decorative pixel cluster overlapped CTA banner text on narrow screens | Removed the lower cluster; upper one hidden below `sm` |
| 3 | Dropdown: `ArrowDown` on the trigger skipped the first menu item (event bubbling) | `stopPropagation()` on the trigger handler |
| 4 | Dropdown: focus could not move into the panel when *reduced motion* was on (visibility-based hiding) | Panel now toggles the `hidden` attribute with a CSS fade-in |
| 5 | Mobile Lighthouse performance on Home was 88 (TBT 440 ms) due to large CSS `blur()` layers and `backdrop-filter` on animated chips | Replaced with radial gradients; Home now 97 |
| 6 | QA script flagged article heroes as lazy (selector picked the "Related" section) | Test selector corrected |

## 5. Not tested

- Real devices (iOS Safari, Android Chrome), Firefox and Safari desktop.
- Manual screen-reader passes (NVDA, JAWS, VoiceOver, TalkBack). Only automated axe-core checks were run; automated tools cover a subset of WCAG.
- Manual keyboard walkthrough of every page (keyboard behaviour was tested automatically for the interactive components listed above).
- Production hosting, CDN caching, HTTP/2, real network conditions.
- Print styles and Windows High Contrast / forced-colors mode.

## 6. Screenshots

96 full-page screenshots (32 pages × mobile 390 px / tablet 768 px / desktop 1440 px) are in [`docs/screenshots/`](screenshots/), named `{lang}_{page}_{device}.webp`. Re-generate with `npm run screenshots`.
