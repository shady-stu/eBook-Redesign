/** Document shell: <head> (SEO, hreflang, preloads), header, <main>, footer, scripts. */
import { header } from './header.mjs';
import { footer } from './footer.mjs';
import { esc } from './ui.mjs';
import { site } from '../src/data/site.mjs';

export function layout(c, { title, description, body, ogImage = 'hero-learner', preloadImage, jsonLd }) {
  const url = (lang) => `${site.domain}/${lang}/${c.file}`;
  const fullTitle = c.file === 'index.html' ? title : `${title} | EMicroLearn`;
  const font = c.lang === 'ar' ? 'cairo-arabic-wght-normal.woff2' : 'inter-latin-wght-normal.woff2';
  const preload = preloadImage
    ? `<link rel="preload" as="image" type="image/webp" href="${c.asset(`images/photos/${preloadImage}-800.webp`)}" imagesrcset="${[480, 800, 1200].map((w) => `${c.asset(`images/photos/${preloadImage}-${w}.webp`)} ${w}w`).join(', ')}" imagesizes="(min-width: 1024px) 45vw, 100vw" fetchpriority="high">`
    : '';
  return `<!doctype html>
<html lang="${c.lang}" dir="${c.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url(c.lang)}">
<link rel="alternate" hreflang="en" href="${url('en')}">
<link rel="alternate" hreflang="ar" href="${url('ar')}">
<link rel="alternate" hreflang="x-default" href="${url('en')}">
<meta property="og:type" content="${c.file.startsWith('article-') ? 'article' : 'website'}">
<meta property="og:site_name" content="EMicroLearn">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url(c.lang)}">
<meta property="og:image" content="${site.domain}/assets/images/photos/${ogImage}-1200.webp">
<meta property="og:locale" content="${c.lang === 'ar' ? 'ar_AR' : 'en_GB'}">
<meta property="og:locale:alternate" content="${c.lang === 'ar' ? 'en_GB' : 'ar_AR'}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0076A8">
<link rel="icon" href="${c.asset('images/favicon.svg')}" type="image/svg+xml">
<link rel="preload" href="${c.asset(`fonts/${font}`)}" as="font" type="font/woff2" crossorigin>
${preload}
<link rel="stylesheet" href="${c.asset('css/main.css')}">
<script src="${c.asset('js/main.js')}" defer></script>
${jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>` : ''}
</head>
<body>
${header(c)}
<main id="main" tabindex="-1" class="focus:outline-none">
${body}
</main>
${footer(c)}
</body>
</html>
`;
}
