<div align="center">

<img src="assets/images/brand/emicrolearn_logo.png" alt="EMicroLearn" width="260" height="60">

# EMicroLearn — Website Redesign

**A bilingual (Arabic RTL / English LTR), responsive, accessible educational website**
built with **HTML5 · Tailwind CSS · Vanilla JavaScript**

`14 page types × 2 languages = 28 interfaces` &nbsp;•&nbsp; `+3 article pages per language` &nbsp;•&nbsp; `0 frameworks` &nbsp;•&nbsp; `0 runtime dependencies`

![Status](https://img.shields.io/badge/status-preview%20%E2%80%94%20awaiting%20approval-orange)
![QA](https://img.shields.io/badge/QA-160%20layout%20runs%20%C2%B7%200%20failures-success)
![Interactions](https://img.shields.io/badge/interaction%20tests-20%2F20-success)
![axe](https://img.shields.io/badge/axe--core%20WCAG%20AA-0%20violations-success)
![Lighthouse](https://img.shields.io/badge/Lighthouse%20mobile%20perf-94%E2%80%9399-success)

</div>

<table>
<tr>
<td width="62%"><img src="docs/preview/home-en-desktop.webp" alt="English homepage — desktop"></td>
<td width="19%"><img src="docs/preview/home-ar-mobile.webp" alt="Arabic homepage — mobile"></td>
<td width="19%"><img src="docs/preview/library-en-mobile.webp" alt="Digital library — mobile"></td>
</tr>
</table>

> [!IMPORTANT]
> This is a **frontend preview**. Some text, photos and data are **provisional** and are clearly marked on the pages
> and listed in [Awaiting approval](#-awaiting-approval). Forms are **not connected to a backend** and never claim to send anything.

---

## 📑 Table of contents

1. [ملخص بالعربية](#-ملخص-بالعربية)
2. [Quick start](#-quick-start)
3. [Available scripts](#-available-scripts)
4. [Project structure](#-project-structure)
5. [How it works](#-how-it-works)
6. [Pages](#-pages)
7. [Design system](#-design-system)
8. [Bilingual & accessibility](#-bilingual--accessibility)
9. [JavaScript features](#-javascript-features)
10. [How to add a page](#-how-to-add-a-page)
11. [Content sources](#-content-sources)
12. [Assets & licenses](#-assets--licenses)
13. [Awaiting approval](#-awaiting-approval)
14. [Testing](#-testing)
15. [Known issues & limitations](#-known-issues--limitations)
16. [Deployment](#-deployment)

---

## 🇵🇸 ملخص بالعربية

<div dir="rtl">

**إعادة تصميم وتطوير موقع إيمايكرو ليرن** بالكامل باستخدام HTML5 وTailwind CSS وJavaScript دون أي إطار عمل.

- **14 نوع صفحة × لغتين = 28 واجهة**، إضافة إلى 3 صفحات مقالات لكل لغة (المجموع 32 صفحة).
- نسخة عربية كاملة `lang="ar" dir="rtl"` ونسخة إنجليزية `lang="en" dir="ltr"`، وزر تبديل اللغة يفتح **الصفحة المقابلة** نفسها.
- استخدام **ملفات الشعار الأصلية دون أي تعديل**: الملوّن في الترويسة والأبيض في التذييل.
- مكوّنات مشتركة (الترويسة، التذييل، البطاقات، البانرات…) تُولَّد منها الصفحات بسكربت Node بسيط.
- تفاعلات كاملة: قائمة الجوال، القوائم المنسدلة، البحث والتصفية والترقيم، معرض الصور مع معاينة موسّعة تدعم لوحة المفاتيح، الأسئلة الشائعة، التحقق من نموذج التواصل، ومشاركة المقال ونسخ رابطه.
- **نموذج التواصل والنشرة البريدية غير مربوطين بخادم**، وتوضّح الصفحة ذلك صراحةً ولا توهم بالإرسال.
- **نتائج الاختبارات الفعلية:** 160 فحص تخطيط على 5 عروض دون أي تمرير أفقي أو أخطاء، 0 مخالفات WCAG AA حسب axe-core، نجاح 20/20 من اختبارات التفاعل، وأداء Lighthouse للجوال بين 94 و99.
- المحتوى مأخوذ من موقع emicrolearn.com الحالي أو مكتوب كنص مؤقت، **ولم يُستخدم أي رقم أو شريك أو بيانات تواصل من الصور المرجعية المولّدة**. قائمة البنود التي تحتاج اعتمادًا في قسم [Awaiting approval](#-awaiting-approval).

**التشغيل السريع:** `npm install` ثم `npm run build` ثم `npm run serve` وافتح `http://localhost:8080/ar/index.html`

</div>

---

## 🚀 Quick start

**Requirements:** Node.js **18+** (tested on 24.22) and npm. Tests also need Microsoft Edge or Google Chrome installed (auto-detected; override with `BROWSER_PATH`).

```bash
git clone https://github.com/shady-stu/eBook-Redesign.git
cd eBook-Redesign
npm install          # dev tools only: Tailwind, fonts, icons, test runners
npm run build        # assets → 32 HTML pages → minified CSS
npm run serve        # http://localhost:8080
```

| Open | URL |
|---|---|
| English | http://localhost:8080/en/index.html |
| Arabic | http://localhost:8080/ar/index.html |
| Language chooser (auto-redirects by browser language) | http://localhost:8080/ |

> [!TIP]
> The generated pages and CSS are committed, so the site also works **without building** — just serve the folder
> with any static server. Opening the HTML files directly from disk (`file://`) works too, because every link is relative.

**Development mode** (rebuilds pages + CSS on save and serves on port 8080):

```bash
npm run dev
```

---

## 🧰 Available scripts

| Script | What it does |
|---|---|
| `npm run build` | Full production build: `build:assets` → `build:pages` → `build:css` |
| `npm run build:assets` | Copies original logos, self-hosted fonts and used icons into `/assets` |
| `npm run build:pages` | Renders every template in both languages to `/en` and `/ar`, plus `index.html`, `404.html`, `sitemap.xml`, `robots.txt` |
| `npm run build:css` | Compiles & minifies Tailwind → `assets/css/main.css` |
| `npm run watch:css` | Tailwind in watch mode |
| `npm run dev` | Watch templates + CSS and serve locally |
| `npm run serve` | Zero-dependency static server with gzip (`PORT=xxxx` to change) |
| `npm run images` | Re-downloads & re-optimises photos to WebP (not needed for normal builds) |
| `npm test` | Full QA suite (layout, errors, links, SEO, axe-core, interactions) → `docs/qa-results.json` |
| `npm run test:lighthouse` | Lighthouse mobile + desktop → `docs/lighthouse-results.json` |
| `npm run screenshots` | 96 full-page screenshots → `docs/screenshots/` |

> `npm test`, `test:lighthouse` and `screenshots` require `npm run serve` to be running in another terminal.

---

## 🗂 Project structure

```text
.
├── en/                      # ⚙️ generated — 16 English pages (LTR)
├── ar/                      # ⚙️ generated — 16 Arabic pages (RTL), same file names
├── index.html               # ⚙️ language chooser / redirect
├── 404.html · sitemap.xml · robots.txt
│
├── assets/
│   ├── css/main.css         # ⚙️ compiled Tailwind (≈52 KB minified, ≈9 KB gzip)
│   ├── js/main.js           # ✍️ all interactions, vanilla JS (≈20 KB unminified)
│   ├── images/
│   │   ├── brand/           # original logo files — never modified
│   │   ├── photos/          # optimised WebP photos (480 / 800 / 1200 px)
│   │   └── favicon.svg      # temporary favicon
│   ├── icons/               # Lucide SVG icons used by the site (+ LICENSE.md)
│   └── fonts/               # Inter + Cairo variable WOFF2 (+ LICENSE.md)
│
├── components/              # ✍️ shared, reusable components (JS template functions)
│   ├── layout.mjs           #    <head>, SEO, hreflang, preloads, page shell
│   ├── header.mjs           #    logo, nav, Services dropdown, language switch, mobile menu
│   ├── footer.mjs           #    links, contact, social, newsletter notice
│   ├── ui.mjs               #    buttons, hero, breadcrumbs, cards, CTA banner, steps…
│   └── icons.mjs            #    inline SVG icon helper
│
├── src/
│   ├── pages/               # ✍️ one template per page type (both languages side by side)
│   ├── data/                # ✍️ site config, services, partners, articles, photo manifest
│   ├── css/input.css        # ✍️ Tailwind source: fonts, base, component classes
│   └── brand/               # supplied original logos (source of truth)
│
├── scripts/                 # build-assets · build-pages · optimize-images · serve · dev
├── tests/                   # qa · lighthouse · screenshots · helpers
├── docs/                    # TEST-REPORT.md, JSON results, screenshots, previews
├── tailwind.config.js
└── package.json
```

✍️ = edit these &nbsp;&nbsp; ⚙️ = generated, do not edit by hand

---

## ⚙️ How it works

```mermaid
flowchart LR
  D[src/data/*.mjs<br>content & config] --> P[src/pages/*.mjs<br>page templates]
  C[components/*.mjs<br>header · footer · ui] --> P
  P --> G[scripts/build-pages.mjs]
  G --> EN[/en/*.html/]
  G --> AR[/ar/*.html/]
  EN & AR --> T[Tailwind CLI<br>scans HTML + JS]
  S[src/css/input.css] --> T --> CSS[assets/css/main.css]
```

- **Simple generation, no framework.** Each page template is a plain JavaScript function returning an HTML string. The generator renders it twice — once per language — with a small context object:
  `c.t('English', 'العربية')` picks the right text, `c.L(obj)` picks `obj.en`/`obj.ar`, `c.asset()` builds relative asset paths.
- **Both languages live side by side** in the same template, which makes translation review easy and guarantees identical structure in EN and AR.
- **Shared components** (header, footer, hero, cards, CTA, breadcrumbs…) are written once in `/components`.
- **Tailwind** scans the generated HTML and `main.js`, so only the classes actually used ship to production.
- **Output is plain static HTML** — fast, indexable, and hostable anywhere.

---

## 📄 Pages

All 14 required page types exist in both languages with **identical file names**, so the language switch simply swaps `/en/` ↔ `/ar/`.

| # | Page | File | Key sections |
|:-:|---|---|---|
| 1 | Home · الرئيسية | `index.html` | Hero, highlights, introduction, 6 services, benefits, latest articles, partners, contact CTA |
| 2 | About Us · من نحن | `about.html` | Story, vision & mission, values, ecosystem, team expertise, partners, CTA |
| 3 | Our Services · خدماتنا | `services.html` | Service cards → detail pages, 4 getting-started steps, why us, CTA |
| 4 | Interactive Books · الكتب التفاعلية | `interactive-books.html` | Benefits, features, subject samples, media & activities, curriculum conversion, **request-demo CTA** |
| 5 | Language Learning · تعلّم اللغات | `language-learning.html` | Languages & audiences, methodology, learning examples |
| 6 | Live Virtual Lessons · الدروس المباشرة | `live-lessons.html` | Explanation, lesson process, benefits, **information request** |
| 7 | Digital Library · المكتبة الإلكترونية | `digital-library.html` | **Search**, category filters, resource cards, **empty-results state** |
| 8 | Educational Games · الألعاب التعليمية | `educational-games.html` | Categories with images, learning objectives, device support |
| 9 | Education Strategies · استراتيجيات التعليم | `education-strategies.html` | Methodologies, objectives, teacher & institution support |
| 10 | Photo Gallery · معرض الصور | `gallery.html` | Image grid, category filters, **lightbox preview with keyboard support** |
| 11 | Blog & Insights · المدونة | `blog.html` | Article cards, categories, **search**, **pagination**, empty state |
| 12 | Article Details · تفاصيل المقال | `article-*.html` (3) | Title, date, reading time, content, **share / copy link**, related articles |
| 13 | Our Partners · شركاؤنا | `partners.html` | Partner cards, collaboration types, partnership CTA |
| 14 | Contact Us · اتصل بنا | `contact.html` | Contact details, **validated form**, map card, **FAQ accordion** |

Shared on every page: skip link, sticky header, responsive navigation + mobile menu, breadcrumbs (internal pages), dark CTA banner, dark footer, unique title/description, canonical + hreflang, Open Graph tags.

> Pages 1–4 and 14 follow the supplied visual references. The other pages were designed with the same visual system and **need design review and approval** (see the brief: "بقية الصفحات تحتاج مراجع مستقلة أو اعتماد تصور الفريق").

<details>
<summary><b>More previews</b></summary>

| Services (EN, desktop) | Contact (AR, desktop) |
|---|---|
| <img src="docs/preview/services-en-desktop.webp" alt="Services page"> | <img src="docs/preview/contact-ar-desktop.webp" alt="Arabic contact page"> |

| Home (EN, mobile) | Interactive books (AR, mobile) | Home (AR, desktop) |
|---|---|---|
| <img src="docs/preview/home-en-mobile.webp" width="220" alt="Home mobile"> | <img src="docs/preview/books-ar-mobile.webp" width="220" alt="Interactive books Arabic mobile"> | <img src="docs/preview/home-ar-desktop.webp" alt="Arabic home desktop"> |

All 96 full-page screenshots: [`docs/screenshots/`](docs/screenshots/)
</details>

---

## 🎨 Design system

### Colours

| Token | Hex | Usage |
|---|---|---|
| `brand-blue` | `#0076A8` | Primary actions, links, headings accents — **5.0:1** on white ✅ |
| `brand-cyan` | `#36C4DF` | Decoration, highlights on navy (**7.5:1** on navy) — not used for text on white |
| `brand-pink` | `#E953A0` | Brand accent: large text, decoration, indicators |
| `brand-pink-600` | `#CC3584` | Pink **button background** with white text — **4.8:1** ✅ |
| `brand-pink-700` | `#B02A70` | Small pink text (eyebrows, labels) — **6.1:1** ✅ |
| `brand-navy` | `#10243D` | Headings, footer & banner backgrounds |
| `brand-soft` | `#F4F8FC` | Alternating section backgrounds |
| `white` | `#FFFFFF` | Base background |

> The official pink `#E953A0` has only 3.4:1 contrast against white, which fails WCAG AA for normal text. It is kept
> exactly for large text and decoration, and two darker tints of the same hue are used where text must meet AA.

### Typography

| Language | Font | Notes |
|---|---|---|
| English | **Inter** (variable) | Latin subset, 48 KB, self-hosted |
| Arabic | **Cairo** (variable) | Arabic subset, 31 KB, self-hosted; Latin words inside Arabic text render in Inter |

### Visual language
Rounded cards (`rounded-2xl`), soft shadows, subtle cyan/pink radial gradients, a **pixel-square motif** taken from the logo, consistent Lucide line icons, clear hover/focus/active states, light internal pages, and dark backgrounds reserved for CTA banners and the footer.

Reusable component classes are defined in `src/css/input.css`: `.btn-primary`, `.btn-outline`, `.btn-light`, `.card`, `.card-hover`, `.chip`, `.pill`, `.eyebrow`, `.field`, `.notice`, `.prose-article`, `.lightbox`…

---

## 🌐 Bilingual & accessibility

**Bilingual**
- `lang="ar" dir="rtl"` / `lang="en" dir="ltr"` on every page.
- Layout uses **logical properties** (`ms-*`, `ps-*`, `start-*`, `end-*`, `text-start`), so spacing and positioning mirror automatically.
- Directional icons (arrows, chevrons) flip in RTL with `.flip-rtl`; lightbox arrow keys follow the visual direction.
- The language switch opens the **equivalent page** (and keeps query strings, e.g. `contact.html?subject=demo`), and remembers the choice.
- Emails, phone numbers and Latin names are wrapped with `dir="ltr"` inside Arabic text.
- Dates are localised (`23 February 2022` / `23 فبراير 2022`); Arabic search normalises alef forms, tā’ marbūṭa and diacritics.

**Accessibility (target WCAG 2.1 AA)**
- Semantic landmarks (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`) and **one `<h1>` per page** with a logical heading order.
- Skip link, visible focus rings, ≥44 px touch targets, keyboard-operable menus, dropdown, filters, accordion and lightbox (focus trap + focus return).
- Labelled form fields, inline errors linked with `aria-describedby`, `aria-invalid`, focusable error summary, live regions for results/status.
- Meaningful `alt` text (bilingual, from the photo manifest); decorative images and icons are hidden from assistive tech.
- External links announce "opens in a new tab".
- `prefers-reduced-motion` disables animations and transitions.

---

## ⚡ JavaScript features

All in [`assets/js/main.js`](assets/js/main.js) — one deferred file, no dependencies.

| Feature | Details |
|---|---|
| Mobile navigation | Toggle with `aria-expanded`, Services sub-menu, Escape closes & restores focus, closes on resize |
| Dropdown menu | Click / hover, `ArrowDown/Up`, `Home/End`, Escape, closes on outside click or focus loss |
| Search & filter | Library, blog and gallery share one component: debounced search, category chips (`aria-pressed`), live result count |
| Empty states | Friendly message + "Clear filters" button |
| Blog pagination | Accessible page buttons with `aria-current`; appears automatically when results exceed the page size (6) |
| Lightbox | Opens from grid, prev/next, keyboard (←/→ direction-aware, Esc, Tab trap), swipe on touch, counter, captions |
| FAQ accordion | Buttons with `aria-expanded` / `aria-controls` |
| Contact form | Required, length, email and phone rules; inline + summary errors; subject pre-filled from `?subject=`; on success it **states the message was not sent** and offers a pre-filled `mailto:` and "copy message" |
| Newsletter | Validates the email, then explains that sign-up is not connected — nothing is stored |
| Article sharing | Native Web Share (when supported), copy link (Clipboard API + fallback), Facebook / X / LinkedIn links |
| Header | Shadow on scroll |

---

## ➕ How to add a page

1. **Create a template** `src/pages/my-page.mjs`:

   ```js
   import { pageHero, sectionHeading, ctaBanner, btn } from '../../components/ui.mjs';

   export const file = 'my-page.html';          // same file name for /en and /ar
   export const preloadImage = 'hero-learner';  // optional: hero photo from src/data/photos.mjs

   export const meta = (c) => ({
     title: c.t('My Page', 'صفحتي'),
     description: c.t('Unique English description…', 'وصف عربي فريد…'),
   });

   export function render(c) {
     return `
       ${pageHero(c, {
         crumbs: [{ label: c.t('My page', 'صفحتي') }],
         title: c.t('Page <span class="text-gradient">title</span>', 'عنوان <span class="text-gradient">الصفحة</span>'),
         text: c.t('Intro…', 'مقدمة…'),
         image: 'hero-learner',
       })}
       <section class="section"><div class="container">
         ${sectionHeading(c, { id: 'intro', title: c.t('Section', 'قسم') })}
       </div></section>
       ${ctaBanner(c, { title: c.t('CTA', 'دعوة'), text: '…', actions: btn('contact.html', c.t('Contact us', 'تواصل معنا')) })}`;
   }
   ```

2. **Register it** in the list at the top of `scripts/build-pages.mjs`.
3. **Link it** from the navigation (`nav` in `src/data/site.mjs`) and/or the footer (`components/footer.mjs`).
4. Run `npm run build`, then `npm test` — the QA suite automatically checks the new page in both languages.

New photos: add an entry (Unsplash ID + English/Arabic alt text) to `src/data/photos.mjs` and run `npm run images`.
New icons: add the Lucide icon name to `usedIcons` in `components/icons.mjs`.
New article: add an object to `src/data/articles.mjs` — the detail page, blog card and related links are generated automatically.

---

## 📚 Content sources

| Source | Used for | Status |
|---|---|---|
| **emicrolearn.com** (reviewed 26 Nov 2026, EN + AR) | Service names & descriptions, "Welcome" / About text, supported languages, partner names, contact details, social links, external platform links, the 3 blog articles | Existing public content — **needs sign-off** |
| **Technical brief** (`EMicroLearn_Website_Redesign_Interns_AR.pdf`) | Scope, page list, colours, fonts, quality criteria | Requirements |
| **Reference images** (6 designs) | Layout, hierarchy and visual style only | **Not** used as content: their statistics, testimonials, partner logos (AWS, Microsoft…), phone numbers and Palestinian address are AI-generated and were ignored |
| **Provisional copy** written for this redesign | Hero headlines, vision/mission/values, process steps, methodology, FAQ wording, partner descriptions, sample library titles | Marked on-page with a ⓘ notice — **needs approval** |
| emycareer.com | — | **Not used** (as instructed) |

---

## 🖼 Assets & licenses

| Asset | Source | License |
|---|---|---|
| Logos (`emicrolearn_logo.png`, `emicrolearn_logo_white.png`) | Supplied by Grids Apps with the brief — used **byte-for-byte unchanged** (verified by SHA-256) | © EMicroLearn |
| Photos (37 × 3 sizes, WebP) | [Unsplash](https://unsplash.com) — IDs listed in [`src/data/photos.mjs`](src/data/photos.mjs) | [Unsplash License](https://unsplash.com/license) (free commercial use, no attribution required) — **temporary stock** |
| Inter, Cairo fonts | Google Fonts via `@fontsource-variable` — self-hosted | SIL Open Font License 1.1 |
| UI icons | [Lucide](https://lucide.dev) | ISC |
| Facebook / X glyphs | [Simple Icons](https://simpleicons.org) | CC0 1.0 (marks are trademarks of their owners) |
| LinkedIn / WhatsApp glyphs | Simple hand-drawn / Simple Icons path | Trademarks of their owners |
| Favicon | Generic graduation-cap glyph (Lucide) on brand blue | **Temporary** — not a logo |

Photos are resized to 480/800/1200 px WebP (average ≈27 KB at 800 px, 3.1 MB total for all sizes), served with `srcset`/`sizes`, `width`/`height` (no layout shift) and `loading="lazy"` outside the hero.

---

## ✅ Awaiting approval

Nothing below has been approved. Please review before launch.

**Content**
- [ ] Hero headlines, intros and CTA wording on all pages (EN + AR).
- [ ] Vision, mission and core values (About) — provisional.
- [ ] Team section — individual names, roles and photos are needed; currently an expertise overview only.
- [ ] "Getting started", "lesson process" and "methodology" steps — provisional descriptions.
- [ ] Language list and levels per language (site says EN, AR, DE, FR, ES are "some of" the supported languages).
- [ ] Teacher / institution support scope (Education Strategies).
- [ ] FAQ answers (based on current site text).
- [ ] Interactive-book subject samples and digital-library catalogue are **illustrative**; real titles, grades and covers are needed.
- [ ] Blog: the 3 articles are **condensed** migrations of the 2022 posts. The originals reference third-party sources (SHIFT eLearning, Bersin by Deloitte, Gallup) — **confirm ownership/permission** before republishing in full. The original "5 Mistakes to Avoid in eLearning" body actually describes five design *strategies*; it was retitled accordingly — confirm.
- [ ] Blog categories (Learning analytics / Workplace learning / Instructional design) — the current site has a single "Elearning" category.

**Business data**
- [ ] Contact details (UK HQ address in Bolton, `+44 1204 813175`, `+44 7927 767111` / WhatsApp, `info@emicrolearn.com`). The current About page also lists `info@liverpool-colleges.com`, which was **not** used.
- [ ] Office hours (omitted until provided).
- [ ] Partners (IBOOK, Grids Apps, PALTEL, Liverpool Colleges, Liverpool Training, Pitman Training) — names from the current site; **collaboration descriptions are provisional**; **logos require written permission**.
- [ ] External platform links: IBOOK `book.ibook.ps`, library `library.emicrolearn.com`, games `edugames24.com`, live lessons `livesessions.emicrolearn.com` — the current site also links live lessons to `itutor24.com`; **choose one**.
- [ ] Social profiles: only Facebook, X and LinkedIn are linked (YouTube/Instagram are empty `#` links on the current site).

**Design & assets**
- [ ] All photos are temporary Unsplash stock — replace with approved EMicroLearn photography (gallery, team, games screenshots, book covers). The current site's gallery is empty.
- [ ] Favicon / app icon derived from the official logo.
- [ ] Design of the 9 pages without a reference image (Language Learning, Live Lessons, Digital Library, Games, Strategies, Gallery, Blog, Article, Partners).

**Technical / integrations** (each requires separate approval)
- [ ] Contact form & newsletter backend (e.g. form service or CRM) — currently front-end only.
- [ ] Embedded map (currently a static card + "Open in Google Maps" link).
- [ ] Production URL structure and **301 redirects** from the old URLs (`/home`, `/sitepages/topic/39`, `/services/topic/27`, `/blog/topic/9`…).
- [ ] Analytics / cookie consent (none added).

---

## 🧪 Testing

Full report with every result: **[docs/TEST-REPORT.md](docs/TEST-REPORT.md)**

| Check | Tool | Result |
|---|---|---|
| Layout at **360 / 390 / 768 / 1024 / 1440 px** — 32 pages × 5 widths | Playwright + Edge | ✅ 160 runs, **no horizontal overflow** |
| Console errors, JS exceptions, failed or 4xx requests | Playwright | ✅ **0** |
| WCAG 2.0/2.1 A + AA incl. colour contrast (1440 & 390 px) | axe-core 4.14 | ✅ **0 violations** (64 runs) |
| One `<h1>`, `lang`/`dir`, unique titles & descriptions, canonical, hreflang | QA script | ✅ 32/32 pages |
| Local links, `srcset`, anchors, language-switch targets | QA script | ✅ all resolve |
| Interactions (menus, filters, pagination, lightbox, FAQ, form, newsletter, share) | Playwright | ✅ **20/20** |
| Lighthouse — 10 pages, mobile & desktop | Lighthouse 13.6 | ✅ Mobile perf **94–99**, desktop **100**; A11y / Best practices / SEO **100** |
| Screenshots — mobile, tablet, desktop × 32 pages | Playwright | ✅ 96 images in `docs/screenshots/` |

Lighthouse conditions: default mobile profile (simulated slow 4G, 4× CPU) and desktop preset, local gzip server, cold cache, single run per page. **Results on the production host may differ.**

Not tested: real devices, Firefox/Safari, manual screen-reader testing, production hosting. See the report for details.

---

## ⚠️ Known issues & limitations

- **No backend:** the contact form and newsletter only validate input; the contact form offers a pre-filled email instead (by design for this phase).
- **Blog pagination** only appears with more than 6 articles; with today's 3 articles it is hidden (verified by tests with a forced page size).
- **Root `index.html`** redirects automatically by saved choice or browser language; without JavaScript it shows a chooser.
- **`404.html`** uses root-absolute paths, so it renders correctly only when the site is served from the domain root.
- **Canonical / hreflang / sitemap** URLs point to `https://emicrolearn.com/{en|ar}/…` (configurable in `src/data/site.mjs`) — this URL structure must be confirmed, and redirects from current URLs configured.
- **Photo credits:** Unsplash photographer names could not be retrieved automatically (Unsplash API blocked without a key); photo IDs are recorded for traceability.
- Mobile Lighthouse scores vary ±3 points between runs.
- `npm run build:css` may print a harmless "caniuse-lite is outdated" notice.

---

## 🌍 Deployment

The output is a static site — deploy the repository root (or everything except `node_modules`, `src`, `scripts`, `tests`, `docs`) to any static host (GitHub Pages, Netlify, Vercel, Cloudflare Pages, Apache/Nginx).

1. `npm ci && npm run build`
2. Publish the root folder; configure `404.html` as the error page.
3. Enable gzip/brotli and long-term caching for `/assets/*`.
4. Add 301 redirects from the old site URLs (see [Awaiting approval](#-awaiting-approval)).

**Not performed in this phase:** no pull request workflow or preview deployment was set up. The code was pushed directly to the `main` branch of this repository, as requested.

---

<div align="center">
<sub>Prepared for <b>EMicroLearn</b> · supervised by <b>Grids Apps</b> · November 2026 · Frontend phase — content pending approval</sub>
</div>
