/** Shared site header: logo, desktop nav with Services dropdown, language switcher, mobile menu. */
import { icon } from './icons.mjs';
import { nav } from '../src/data/site.mjs';

const isActive = (item, file) => (item.match ? item.match(file) : item.file === file || (item.children || []).some((ch) => ch.file === file));

export function languageSwitch(c, cls = '') {
  const otherLabel = c.lang === 'en' ? 'العربية' : 'English';
  const hint = c.lang === 'en' ? 'Arabic version of this page' : 'النسخة الإنجليزية من هذه الصفحة';
  return `<a href="${c.altHref}" hreflang="${c.other}" lang="${c.other}" class="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm font-bold text-brand-navy transition hover:border-brand-blue hover:text-brand-blue ${cls}" data-lang-switch>${icon('globe', 'h-4 w-4')}<span>${otherLabel}</span><span class="sr-only"> — ${hint}</span></a>`;
}

export function header(c) {
  const { file } = c;
  const desktop = nav.map((item, i) => {
    const active = isActive(item, file);
    if (item.children) {
      const panelId = `dd-${i}`;
      const kids = item.children.map((ch) => `<li><a href="${ch.file}" class="dropdown-item" ${ch.file === file ? 'aria-current="page"' : ''}><span class="icon-tile icon-${ch.tone} h-9 w-9 rounded-lg">${icon(ch.icon, 'h-[18px] w-[18px]')}</span>${c.L(ch.label)}</a></li>`).join('');
      return `<li class="dropdown relative" data-dropdown>
        <button type="button" class="nav-link ${active ? 'is-active' : ''}" aria-expanded="false" aria-controls="${panelId}" data-dropdown-trigger>${c.L(item.label)}${icon('chevron-down', 'h-4 w-4 transition-transform duration-200')}</button>
        <ul id="${panelId}" class="dropdown-panel" hidden>${kids}</ul>
      </li>`;
    }
    return `<li><a href="${item.file}" class="nav-link" ${active ? 'aria-current="page"' : ''}>${c.L(item.label)}</a></li>`;
  }).join('');

  const mobile = nav.map((item, i) => {
    const active = isActive(item, file);
    if (item.children) {
      const id = `m-sub-${i}`;
      const kids = item.children.map((ch) => `<li><a href="${ch.file}" class="mobile-link !min-h-[44px] !justify-start gap-3 !text-[0.95rem] !font-medium" ${ch.file === file ? 'aria-current="page"' : ''}>${icon(ch.icon, 'h-5 w-5 text-brand-blue')}${c.L(ch.label)}</a></li>`).join('');
      return `<li>
        <button type="button" class="mobile-link ${active ? 'text-brand-blue' : ''}" aria-expanded="${active}" aria-controls="${id}" data-submenu-trigger>${c.L(item.label)}${icon('chevron-down', 'h-5 w-5 transition-transform duration-200')}</button>
        <ul id="${id}" class="ms-3 mt-1 space-y-0.5 border-s-2 border-brand-cyan/40 ps-2" ${active ? '' : 'hidden'}>${kids}</ul>
      </li>`;
    }
    return `<li><a href="${item.file}" class="mobile-link" ${active && !item.children ? 'aria-current="page"' : ''}>${c.L(item.label)}</a></li>`;
  }).join('');

  return `<a href="#main" class="skip-link">${c.t('Skip to main content', 'انتقل إلى المحتوى الرئيسي')}</a>
<header class="sticky top-0 z-50 border-b border-slate-200/0 bg-white/95 transition-[box-shadow,border-color] duration-300" data-header>
  <div class="container flex h-[var(--header-h)] items-center justify-between gap-3">
    <a href="index.html" class="shrink-0 rounded-lg">
      <img src="${c.asset('images/brand/emicrolearn_logo.png')}" width="260" height="60" alt="EMicroLearn" class="h-9 w-auto sm:h-10">
      <span class="sr-only">${c.t(' — home page', ' — الصفحة الرئيسية')}</span>
    </a>
    <nav aria-label="${c.t('Main', 'القائمة الرئيسية')}" class="hidden lg:block">
      <ul class="flex items-center">${desktop}</ul>
    </nav>
    <div class="flex items-center gap-2">
      ${languageSwitch(c)}
      <a href="contact.html?subject=demo" class="btn-primary btn-sm hidden xl:inline-flex">${c.t('Request a demo', 'اطلب عرضًا تجريبيًا')}</a>
      <button type="button" class="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-brand-navy transition hover:border-brand-blue hover:text-brand-blue lg:hidden" aria-controls="mobile-menu" aria-expanded="false" data-menu-toggle data-label-open="${c.t('Open menu', 'فتح القائمة')}" data-label-close="${c.t('Close menu', 'إغلاق القائمة')}" aria-label="${c.t('Open menu', 'فتح القائمة')}">
        <span data-icon-open>${icon('menu', 'h-6 w-6')}</span><span data-icon-close hidden>${icon('x', 'h-6 w-6')}</span>
      </button>
    </div>
  </div>
  <div id="mobile-menu" class="border-t border-slate-200 bg-white lg:hidden" hidden data-mobile-menu>
    <nav aria-label="${c.t('Mobile', 'قائمة الجوال')}" class="container max-h-[calc(100dvh-var(--header-h))] overflow-y-auto py-4">
      <ul class="space-y-1">${mobile}</ul>
      <div class="mt-4 border-t border-slate-200 pt-4">
        <a href="contact.html?subject=demo" class="btn-primary w-full">${c.t('Request a demo', 'اطلب عرضًا تجريبيًا')}</a>
      </div>
    </nav>
  </div>
</header>`;
}
