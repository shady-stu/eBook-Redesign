/**
 * Reusable UI building blocks. Every function receives the page context `c`
 * ({ lang, dir, file, t(en, ar), L(obj), asset(path) }) and returns an HTML string.
 */
import { icon } from './icons.mjs';
import { photoMap } from '../src/data/photos.mjs';

export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const arrow = (cls = 'h-4 w-4') => icon('arrow-right', `${cls} flip-rtl`);
export const extIcon = (cls = 'h-4 w-4') => icon('external-link', cls);

/** Responsive, lazy WebP image from the photo manifest. */
export function img(c, name, { cls = '', sizes = '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw', eager = false, alt } = {}) {
  const p = photoMap[name];
  if (!p) throw new Error(`Unknown photo: ${name}`);
  const base = c.asset(`images/photos/${name}`);
  const srcset = p.widths.map((w) => `${base}-${w}.webp ${w}w`).join(', ');
  const altText = alt ?? p[c.lang];
  const loading = eager ? 'fetchpriority="high"' : 'loading="lazy"';
  return `<img src="${base}-800.webp" srcset="${srcset}" sizes="${sizes}" width="1200" height="800" alt="${esc(altText)}" ${loading} decoding="async" class="${cls}">`;
}

/** Decorative pixel cluster echoing the logo's pixel motif. */
export function pixels(cls = '', variant = 0) {
  const sets = [
    [[0, 0, '#36C4DF', 1], [1, 0, '#E953A0', 0.85], [1, 1, '#0076A8', 1], [2, 1, '#36C4DF', 0.6], [0, 2, '#E953A0', 0.4], [2, 2, '#0076A8', 0.35], [3, 0, '#36C4DF', 0.35]],
    [[2, 0, '#E953A0', 0.9], [1, 1, '#36C4DF', 1], [2, 1, '#0076A8', 0.8], [0, 2, '#36C4DF', 0.5], [1, 2, '#E953A0', 0.45], [3, 2, '#36C4DF', 0.3], [0, 0, '#0076A8', 0.3]],
  ];
  const rects = sets[variant % sets.length].map(([x, y, f, o]) => `<rect x="${x * 14}" y="${y * 14}" width="12" height="12" rx="2" fill="${f}" fill-opacity="${o}"/>`).join('');
  return `<svg class="pixels ${cls}" aria-hidden="true" focusable="false" width="56" height="42" viewBox="0 0 54 40" xmlns="http://www.w3.org/2000/svg">${rects}</svg>`;
}

export function btn(href, label, variant = 'btn-primary', { iconName = 'arrow', attrs = '', external = false, srLabel = '' } = {}) {
  const ic = iconName === 'arrow' ? arrow() : iconName ? icon(iconName, 'h-4 w-4') : '';
  const ext = external ? ` target="_blank" rel="noopener noreferrer"` : '';
  const extNote = external ? `<span class="sr-only">${srLabel}</span>` : '';
  return `<a href="${href}" class="${variant}"${ext} ${attrs}>${label}${extNote}${external ? extIcon() : ic}</a>`;
}

export const newTab = (c) => c.t(' (opens in a new tab)', ' (يفتح في علامة تبويب جديدة)');

export function breadcrumbs(c, items) {
  const parts = [{ label: c.t('Home', 'الرئيسية'), href: 'index.html' }, ...items];
  const lis = parts.map((it, i) => {
    const last = i === parts.length - 1;
    const sep = i > 0 ? icon('chevron-right', 'h-4 w-4 shrink-0 text-slate-400 flip-rtl') : '';
    const inner = last ? `<span aria-current="page" class="font-semibold text-brand-navy">${it.label}</span>` : `<a href="${it.href}">${it.label}</a>`;
    return `<li class="inline-flex items-center gap-1.5">${sep}${inner}</li>`;
  });
  return `<nav class="breadcrumbs" aria-label="${c.t('Breadcrumb', 'مسار التنقل')}"><ol>${lis.join('')}</ol></nav>`;
}

/** Interior page hero with H1. */
export function pageHero(c, { crumbs = [], pill, pillIcon = 'sparkles', title, text, actions = '', image, aside = '', compact = false }) {
  const media = image
    ? `<div class="relative mx-auto w-full max-w-xl lg:max-w-none">
        <div class="glow absolute -inset-8 -z-10" aria-hidden="true"></div>
        <div class="overflow-hidden rounded-4xl border-4 border-white shadow-lift">${img(c, image, { eager: true, cls: 'aspect-[4/3] w-full object-cover', sizes: '(min-width: 1024px) 45vw, 100vw' })}</div>
        ${pixels('-bottom-5 -end-3 h-12 w-16', 1)}
        ${aside}
      </div>`
    : '';
  return `<section class="bg-hero relative overflow-hidden" aria-labelledby="page-title">
  ${pixels('top-24 start-3 hidden opacity-70 md:block', 0)}
  <div class="container relative ${compact ? 'py-10 sm:py-14' : 'py-10 sm:py-14 lg:py-16'}">
    ${breadcrumbs(c, crumbs)}
    <div class="mt-6 grid items-center gap-10 ${image ? 'lg:grid-cols-2 lg:gap-14' : ''}">
      <div class="${image ? '' : 'max-w-3xl'}">
        ${pill ? `<p class="pill">${icon(pillIcon, 'h-4 w-4')}${pill}</p>` : ''}
        <h1 id="page-title" class="h-display mt-4">${title}</h1>
        ${text ? `<p class="lead mt-5 max-w-2xl">${text}</p>` : ''}
        ${actions ? `<div class="mt-8 flex flex-wrap gap-3">${actions}</div>` : ''}
      </div>
      ${media}
    </div>
  </div>
</section>`;
}

export function sectionHeading(c, { id, eyebrow, title, text, center = true, cls = '' }) {
  return `<div class="${center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${cls}">
    ${eyebrow ? `<p class="eyebrow ${center ? 'justify-center' : ''}"><span class="h-0.5 w-6 rounded bg-brand-pink" aria-hidden="true"></span>${eyebrow}${center ? '<span class="h-0.5 w-6 rounded bg-brand-pink" aria-hidden="true"></span>' : ''}</p>` : ''}
    <h2 ${id ? `id="${id}"` : ''} class="h-section mt-3">${title}</h2>
    ${text ? `<p class="lead mt-4">${text}</p>` : ''}
  </div>`;
}

export function iconTile(name, tone = 'blue', size = 'h-6 w-6') {
  return `<span class="icon-tile icon-${tone}">${icon(name, size)}</span>`;
}

/** Simple feature card. */
export function featureCard({ iconName, tone = 'blue', title, text, level = 3 }) {
  return `<div class="card card-hover h-full p-6">
    ${iconTile(iconName, tone)}
    <h${level} class="mt-4 text-lg font-bold">${title}</h${level}>
    <p class="mt-2 text-[0.95rem] leading-relaxed text-slate-600">${text}</p>
  </div>`;
}

export function serviceCard(c, s, { level = 3 } = {}) {
  return `<article class="card card-hover group relative flex h-full flex-col overflow-hidden">
    <div class="relative overflow-hidden">
      ${img(c, s.image, { cls: 'aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105' })}
      <span class="absolute bottom-3 start-3 icon-tile bg-white text-brand-blue shadow-card">${icon(s.icon, 'h-6 w-6')}</span>
    </div>
    <div class="flex flex-1 flex-col p-6">
      <h${level} class="text-xl font-bold">${c.L(s.name)}</h${level}>
      <p class="mt-2 flex-1 text-[0.95rem] leading-relaxed text-slate-600">${c.L(s.desc)}</p>
      <a href="${s.file}" class="link-arrow mt-5 self-start after:absolute after:inset-0">${c.t('Learn more', 'اكتشف المزيد')}<span class="sr-only">: ${c.L(s.name)}</span>${arrow()}</a>
    </div>
  </article>`;
}

export function formatDate(c, iso) {
  return new Intl.DateTimeFormat(c.lang === 'ar' ? 'ar-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(iso));
}

export function articleCard(c, a, categories, { level = 3, attrs = '' } = {}) {
  return `<article class="card card-hover group relative flex h-full flex-col overflow-hidden" ${attrs}>
    <div class="overflow-hidden">${img(c, a.image, { cls: 'aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105' })}</div>
    <div class="flex flex-1 flex-col p-6">
      <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
        <span class="font-semibold text-brand-pink-700">${c.L(categories[a.category])}</span>
        <span class="inline-flex items-center gap-1.5 text-slate-600">${icon('calendar', 'h-4 w-4')}<time datetime="${a.date}">${formatDate(c, a.date)}</time></span>
      </div>
      <h${level} class="mt-3 text-xl font-bold leading-snug"><a href="${a.file}" class="after:absolute after:inset-0 hover:text-brand-blue">${c.L(a.title)}</a></h${level}>
      <p class="mt-2 flex-1 text-[0.95rem] leading-relaxed text-slate-600">${c.L(a.excerpt)}</p>
      <span class="link-arrow mt-5" aria-hidden="true">${c.t('Read article', 'اقرأ المقال')}${arrow()}</span>
    </div>
  </article>`;
}

/** Dark call-to-action banner (dark backgrounds used selectively). */
export function ctaBanner(c, { title, text, actions, id = 'cta-title' }) {
  return `<section class="section-tight" aria-labelledby="${id}">
  <div class="container">
    <div class="bg-banner on-dark relative overflow-hidden rounded-4xl px-6 py-12 text-white shadow-lift sm:px-12 lg:py-14">
      ${pixels('top-5 end-6 hidden h-12 w-16 opacity-90 sm:block', 0)}
      <div class="absolute -end-24 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(closest-side,rgba(54,196,223,.28),transparent)]" aria-hidden="true"></div>
      <div class="relative grid items-center gap-8 lg:grid-cols-[1fr_auto]">
        <div class="max-w-2xl">
          <h2 id="${id}" class="text-2xl font-extrabold text-white sm:text-3xl">${title}</h2>
          <p class="mt-3 text-lg leading-relaxed text-slate-200">${text}</p>
        </div>
        <div class="flex flex-wrap gap-3">${actions}</div>
      </div>
    </div>
  </div>
</section>`;
}

/** Visible marker for provisional / sample content. */
export function provisional(c, text) {
  return `<p class="notice">${icon('info', 'mt-0.5 h-5 w-5 shrink-0')}<span>${text}</span></p>`;
}

export function steps(c, items) {
  return `<ol class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
    ${items.map((s, i) => `<li class="card relative h-full p-6">
      <div class="flex items-center gap-3">
        <span class="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-blue text-base font-extrabold text-white">${i + 1}</span>
        ${iconTile(s.icon, i % 2 ? 'pink' : 'cyan', 'h-5 w-5')}
      </div>
      <h3 class="mt-4 text-lg font-bold">${s.title}</h3>
      <p class="mt-2 text-[0.95rem] leading-relaxed text-slate-600">${s.text}</p>
    </li>`).join('')}
  </ol>`;
}

export function checkList(items, tone = 'text-brand-blue') {
  return `<ul class="space-y-3">${items.map((t) => `<li class="flex items-start gap-3">${icon('circle-check-big', `mt-0.5 h-5 w-5 shrink-0 ${tone}`)}<span>${t}</span></li>`).join('')}</ul>`;
}
