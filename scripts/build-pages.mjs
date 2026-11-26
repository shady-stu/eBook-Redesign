/**
 * Static page generator. Renders every page template in both languages:
 *   src/pages/*.mjs  ×  ['en', 'ar']  →  /en/*.html, /ar/*.html
 * plus /index.html (language chooser), /404.html, /sitemap.xml and /robots.txt.
 * Usage: `npm run build:pages` (then `npm run build:css`).
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { layout } from '../components/layout.mjs';
import { site } from '../src/data/site.mjs';
import { articles } from '../src/data/articles.mjs';
import * as article from '../src/pages/article.mjs';

const pageModules = await Promise.all(
  ['home', 'about', 'services', 'interactive-books', 'language-learning', 'live-lessons', 'digital-library',
    'educational-games', 'education-strategies', 'gallery', 'blog', 'partners', 'contact'].map((n) => import(`../src/pages/${n}.mjs`))
);
const pages = [...pageModules, ...articles.map((a) => article.make(a))];

const makeCtx = (lang, file) => {
  const other = lang === 'en' ? 'ar' : 'en';
  return {
    lang, other, file,
    dir: lang === 'ar' ? 'rtl' : 'ltr',
    t: (en, ar) => (lang === 'ar' ? ar : en),
    L: (obj) => obj[lang],
    asset: (p) => `../assets/${p}`,
    altHref: `../${other}/${file}`,
  };
};

const written = [];
for (const lang of site.languages) {
  await fs.mkdir(lang, { recursive: true });
  for (const p of pages) {
    const c = makeCtx(lang, p.file);
    const m = p.meta(c);
    const html = layout(c, { ...m, body: p.render(c), preloadImage: p.preloadImage, ogImage: m.ogImage || p.preloadImage || 'hero-learner' });
    await fs.writeFile(path.join(lang, p.file), html, 'utf8');
    written.push(`${lang}/${p.file}`);
  }
}

// Remove stale generated pages (e.g. renamed templates)
for (const lang of site.languages) {
  for (const f of await fs.readdir(lang)) {
    if (f.endsWith('.html') && !written.includes(`${lang}/${f}`)) { await fs.unlink(path.join(lang, f)); console.log('removed stale', `${lang}/${f}`); }
  }
}

// Sitemap with hreflang alternates
const urls = pages.map((p) => site.languages.map((lang) => `  <url>
    <loc>${site.domain}/${lang}/${p.file}</loc>
${site.languages.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${site.domain}/${l}/${p.file}"/>`).join('\n')}
    <xhtml:link rel="alternate" hreflang="x-default" href="${site.domain}/en/${p.file}"/>
  </url>`).join('\n')).join('\n');
await fs.writeFile('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`);
await fs.writeFile('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site.domain}/sitemap.xml\n`);

// Root language chooser (remembers the visitor's choice; falls back to browser language)
await fs.writeFile('index.html', `<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>EMicroLearn — Choose your language | اختر اللغة</title>
<meta name="description" content="EMicroLearn digital learning — choose English or Arabic. إيمايكرو ليرن للتعلّم الرقمي — اختر العربية أو الإنجليزية.">
<link rel="canonical" href="${site.domain}/">
<link rel="alternate" hreflang="en" href="${site.domain}/en/index.html">
<link rel="alternate" hreflang="ar" href="${site.domain}/ar/index.html">
<link rel="alternate" hreflang="x-default" href="${site.domain}/en/index.html">
<link rel="icon" href="assets/images/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="assets/css/main.css">
<script>
  (function () {
    try {
      var saved = localStorage.getItem('eml-lang');
      var lang = saved || ((navigator.languages || [navigator.language || 'en']).join(',').toLowerCase().indexOf('ar') === 0 ? 'ar' : 'en');
      location.replace(lang + '/index.html');
    } catch (e) { /* stay on chooser */ }
  })();
</script>
</head>
<body class="bg-hero flex min-h-screen items-center justify-center p-6">
<main class="card w-full max-w-md p-8 text-center">
  <img src="assets/images/brand/emicrolearn_logo.png" width="260" height="60" alt="EMicroLearn" class="mx-auto h-12 w-auto">
  <h1 class="mt-6 text-2xl font-extrabold">Choose your language <span lang="ar" class="font-ar block">اختر اللغة</span></h1>
  <div class="mt-6 grid gap-3 sm:grid-cols-2">
    <a href="en/index.html" hreflang="en" class="btn-blue">English</a>
    <a href="ar/index.html" hreflang="ar" lang="ar" class="btn-primary font-ar">العربية</a>
  </div>
</main>
</body>
</html>
`);

// 404 page (bilingual)
await fs.writeFile('404.html', `<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Page not found | الصفحة غير موجودة — EMicroLearn</title>
<meta name="robots" content="noindex">
<meta name="description" content="The page you requested could not be found.">
<link rel="icon" href="/assets/images/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/assets/css/main.css">
</head>
<body class="bg-hero flex min-h-screen items-center justify-center p-6">
<main class="card w-full max-w-lg p-8 text-center">
  <img src="/assets/images/brand/emicrolearn_logo.png" width="260" height="60" alt="EMicroLearn" class="mx-auto h-12 w-auto">
  <p class="mt-6 text-6xl font-extrabold text-brand-blue">404</p>
  <h1 class="mt-2 text-2xl font-extrabold">Page not found</h1>
  <p class="mt-2 text-slate-600">The page you are looking for doesn’t exist or has moved.</p>
  <div lang="ar" dir="rtl" class="font-ar mt-6 border-t border-slate-200 pt-6">
    <h2 class="text-xl font-bold">الصفحة غير موجودة</h2>
    <p class="mt-1 text-slate-600">الصفحة التي تبحث عنها غير موجودة أو نُقلت إلى مكان آخر.</p>
  </div>
  <div class="mt-6 grid gap-3 sm:grid-cols-2">
    <a href="/en/index.html" class="btn-blue">Go to homepage</a>
    <a href="/ar/index.html" lang="ar" class="btn-primary font-ar">العودة إلى الرئيسية</a>
  </div>
</main>
</body>
</html>
`);

console.log(`generated ${written.length} localized pages + index.html, 404.html, sitemap.xml, robots.txt`);
