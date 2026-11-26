/** Shared site footer (dark): white logo, links, approved-source contact details, newsletter (not connected). */
import { icon, brandIcon } from './icons.mjs';
import { pixels } from './ui.mjs';
import { services, social, contact, site } from '../src/data/site.mjs';

export function footer(c) {
  const link = (href, label) => `<li><a href="${href}" class="inline-flex min-h-[32px] items-center text-slate-300 transition hover:text-brand-cyan hover:underline underline-offset-4">${label}</a></li>`;
  const quick = [
    ['index.html', c.t('Home', 'الرئيسية')], ['about.html', c.t('About us', 'من نحن')], ['services.html', c.t('Our services', 'خدماتنا')],
    ['blog.html', c.t('Blog & insights', 'المدونة والمقالات')], ['gallery.html', c.t('Photo gallery', 'معرض الصور')],
    ['partners.html', c.t('Our partners', 'شركاؤنا')], ['contact.html', c.t('Contact us', 'اتصل بنا')],
  ];
  const socials = social.map((s) => `<li><a href="${s.url}" target="_blank" rel="noopener noreferrer" class="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-brand-cyan hover:text-brand-navy">${brandIcon(s.name, 'h-[18px] w-[18px]')}<span class="sr-only">${s.label}${c.t(' (opens in a new tab)', ' (يفتح في علامة تبويب جديدة)')}</span></a></li>`).join('');

  return `<footer class="on-dark relative mt-8 overflow-hidden bg-brand-navy text-slate-300">
  ${pixels('top-8 end-6 h-12 w-16 opacity-50', 1)}
  <div class="absolute -start-32 -top-32 h-96 w-96 rounded-full bg-[radial-gradient(closest-side,rgba(0,118,168,.35),transparent)]" aria-hidden="true"></div>
  <div class="container relative grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
    <div class="sm:col-span-2 lg:col-span-4">
      <a href="index.html" class="inline-block rounded-lg">
        <img src="${c.asset('images/brand/emicrolearn_logo_white.png')}" width="260" height="87" alt="EMicroLearn" class="h-14 w-auto" loading="lazy">
        <span class="sr-only">${c.t(' — home page', ' — الصفحة الرئيسية')}</span>
      </a>
      <p class="mt-4 max-w-sm leading-relaxed">${c.t('Integrating technology into future learning — interactive books, languages, live lessons, a digital library and educational games.', 'دمج التكنولوجيا في تعلّم المستقبل: كتب تفاعلية، وتعلّم لغات، ودروس مباشرة، ومكتبة إلكترونية، وألعاب تعليمية.')}</p>
      <ul class="mt-6 flex gap-3" aria-label="${c.t('Social media', 'وسائل التواصل الاجتماعي')}">${socials}</ul>
    </div>
    <nav class="lg:col-span-2" aria-labelledby="f-quick">
      <h2 id="f-quick" class="text-base font-bold text-white">${c.t('Quick links', 'روابط سريعة')}</h2>
      <ul class="mt-4 space-y-1.5">${quick.map(([h, l]) => link(h, l)).join('')}</ul>
    </nav>
    <nav class="lg:col-span-3" aria-labelledby="f-services">
      <h2 id="f-services" class="text-base font-bold text-white">${c.t('Our services', 'خدماتنا')}</h2>
      <ul class="mt-4 space-y-1.5">${services.map((s) => link(s.file, c.L(s.name))).join('')}</ul>
    </nav>
    <div class="lg:col-span-3">
      <h2 class="text-base font-bold text-white">${c.t('Get in touch', 'تواصل معنا')}</h2>
      <ul class="mt-4 space-y-3">
        <li class="flex items-start gap-3">${icon('mail', 'mt-1 h-5 w-5 shrink-0 text-brand-cyan')}<a href="mailto:${contact.email}" class="hover:text-brand-cyan hover:underline">${contact.email}</a></li>
        <li class="flex items-start gap-3">${icon('phone', 'mt-1 h-5 w-5 shrink-0 text-brand-cyan')}<a href="tel:${contact.phone.tel}" class="hover:text-brand-cyan hover:underline" dir="ltr">${contact.phone.display}</a></li>
        <li class="flex items-start gap-3">${icon('map-pin', 'mt-1 h-5 w-5 shrink-0 text-brand-cyan')}<address class="not-italic leading-relaxed">${contact.address[c.lang].slice(1).join('<br>')}</address></li>
      </ul>
    </div>
  </div>

  <div class="container relative">
    <div class="grid items-center gap-6 rounded-3xl border border-white/10 bg-white/5 p-6 lg:grid-cols-2 lg:p-8">
      <div class="flex items-start gap-4">
        <span class="icon-tile bg-white/10 text-brand-cyan">${icon('mail', 'h-6 w-6')}</span>
        <div>
          <h2 class="text-lg font-bold text-white">${c.t('Subscribe to our newsletter', 'اشترك في نشرتنا البريدية')}</h2>
          <p class="mt-1 text-sm leading-relaxed">${c.t('Updates on new resources and articles from EMicroLearn.', 'آخر المستجدات حول المصادر والمقالات الجديدة من إيمايكرو ليرن.')}</p>
        </div>
      </div>
      <form class="w-full" novalidate data-newsletter>
        <label for="nl-email" class="mb-1.5 block text-sm font-semibold text-white">${c.t('Email address', 'البريد الإلكتروني')}</label>
        <div class="flex flex-col gap-2 sm:flex-row">
          <input id="nl-email" name="email" type="email" autocomplete="email" inputmode="email" dir="ltr" class="field min-w-0 flex-1 rtl:text-right" placeholder="name@example.com" aria-describedby="nl-status">
          <button type="submit" class="btn-primary shrink-0">${c.t('Subscribe', 'اشترك')}</button>
        </div>
        <p id="nl-status" class="mt-2 min-h-[1.25rem] text-sm" role="status" aria-live="polite"></p>
      </form>
    </div>
  </div>

  <div class="container relative mt-10 flex flex-col gap-3 border-t border-white/10 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
    <p>© ${site.year} EMicroLearn. ${c.t('All rights reserved.', 'جميع الحقوق محفوظة.')}</p>
    <p class="text-slate-400">${c.t('Redesign preview — some content is provisional and awaiting approval.', 'نسخة معاينة لإعادة التصميم — بعض المحتوى مؤقت وبانتظار الاعتماد.')}</p>
  </div>
</footer>`;
}
