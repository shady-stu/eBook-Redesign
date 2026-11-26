import { icon } from '../../components/icons.mjs';
import { img, btn, pageHero, ctaBanner, provisional, esc } from '../../components/ui.mjs';
import { photoMap } from '../data/photos.mjs';

export const file = 'gallery.html';

const cats = {
  classrooms: { en: 'Classrooms', ar: 'الصفوف الدراسية' },
  digital: { en: 'Digital learning', ar: 'التعلّم الرقمي' },
  reading: { en: 'Library & reading', ar: 'المكتبة والقراءة' },
  activities: { en: 'Activities', ar: 'الأنشطة' },
};
const items = [
  ['classroom-teacher', 'classrooms'], ['hero-learner', 'digital'], ['library-aisle', 'reading'], ['kids-drawing', 'activities'],
  ['strategies-classroom', 'classrooms'], ['ibook-tablet', 'digital'], ['library-shelves', 'reading'], ['kids-group', 'activities'],
  ['classroom-pupils', 'classrooms'], ['live-video-call', 'digital'], ['student-writing', 'reading'], ['graduation', 'activities'],
];

export const meta = (c) => ({
  title: c.t('Photo Gallery', 'معرض الصور'),
  description: c.t('Browse the EMicroLearn photo gallery by category: classrooms, digital learning, library and reading, and learning activities.', 'تصفّح معرض صور إيمايكرو ليرن حسب التصنيف: الصفوف الدراسية، والتعلّم الرقمي، والمكتبة والقراءة، والأنشطة التعليمية.'),
  ogImage: 'classroom-teacher',
});

export function render(c) {
  const chips = [['all', c.t('All photos', 'جميع الصور')], ...Object.entries(cats).map(([k, v]) => [k, v[c.lang]])];
  const grid = items.map(([name, cat]) => {
    const p = photoMap[name];
    const caption = p[c.lang];
    return `<li data-filter-item data-category="${cat}" data-search="">
      <button type="button" class="group relative block w-full overflow-hidden rounded-2xl bg-slate-100 shadow-card" data-lightbox-item data-src="${c.asset(`images/photos/${name}-1200.webp`)}" data-caption="${esc(caption)}" data-category-label="${esc(cats[cat][c.lang])}">
        ${img(c, name, { cls: 'aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105', sizes: '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw', alt: '' })}
        <span class="absolute inset-0 flex items-end bg-gradient-to-t from-brand-navy/85 via-brand-navy/10 to-transparent p-4 text-start opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
          <span class="flex w-full items-end justify-between gap-3 text-white">
            <span><span class="block text-xs font-semibold uppercase tracking-wide text-brand-cyan">${cats[cat][c.lang]}</span><span class="mt-0.5 block text-sm font-semibold leading-snug">${caption}</span></span>
            <span class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/20">${icon('zoom-in', 'h-5 w-5')}</span>
          </span>
        </span>
        <span class="sr-only">${c.t('Open larger image: ', 'عرض الصورة بحجم أكبر: ')}${caption}</span>
      </button>
    </li>`;
  }).join('');

  return `
${pageHero(c, {
    crumbs: [{ label: c.t('Photo gallery', 'معرض الصور') }],
    pill: c.t('Gallery', 'المعرض'), pillIcon: 'images',
    title: c.t('Moments of <span class="text-gradient">learning</span>', 'لحظات من <span class="text-gradient">التعلّم</span>'),
    text: c.t('A visual look at learning in classrooms, at home and online. Select any photo to view it larger.', 'نظرة مصوّرة على التعلّم في الصفوف وفي المنزل وعبر الإنترنت. اختر أي صورة لعرضها بحجم أكبر.'),
    compact: true,
  })}

<section class="section pt-10" aria-labelledby="gallery-title">
  <div class="container" data-filter data-page-size="0" data-count-template="${c.t('Showing {shown} of {total} photos', 'عرض {shown} من أصل {total} صورة')}">
    <h2 id="gallery-title" class="sr-only">${c.t('Photos', 'الصور')}</h2>
    ${provisional(c, c.t('Placeholder stock photos for the design preview — they do not show EMicroLearn events, staff or learners. The current website gallery is empty; approved photos will replace these.', 'صور مؤقتة لمعاينة التصميم ولا تُظهر فعاليات إيمايكرو ليرن أو موظفيها أو متعلميها. معرض الموقع الحالي فارغ، وستحل الصور المعتمدة محل هذه الصور.'))}
    <div class="mt-8 flex flex-wrap gap-2" role="group" aria-label="${c.t('Filter photos by category', 'تصفية الصور حسب التصنيف')}">
      ${chips.map(([k, l], i) => `<button type="button" class="chip" aria-pressed="${i === 0}" data-filter-cat="${k}">${l}</button>`).join('')}
    </div>
    <p class="mt-5 text-sm font-semibold text-slate-600" role="status" aria-live="polite" data-filter-count></p>
    <ul class="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-filter-list data-lightbox-group>${grid}</ul>
    <div class="card mt-4 flex flex-col items-center px-6 py-14 text-center" data-filter-empty hidden>
      <span class="icon-tile icon-pink h-16 w-16 rounded-2xl">${icon('image', 'h-8 w-8')}</span>
      <h3 class="mt-4 text-xl font-bold">${c.t('No photos in this category yet', 'لا توجد صور في هذا التصنيف بعد')}</h3>
      <button type="button" class="btn-outline mt-6" data-filter-reset>${c.t('Show all photos', 'عرض جميع الصور')}</button>
    </div>
  </div>
</section>

<div class="lightbox" role="dialog" aria-modal="true" aria-labelledby="lb-caption" hidden data-lightbox
  data-label-counter="${c.t('Image {i} of {n}', 'الصورة {i} من {n}')}">
  <figure class="relative flex max-h-full w-full max-w-5xl flex-col">
    <div class="relative flex min-h-0 flex-1 items-center justify-center">
      <img src="" alt="" class="max-h-[72vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl" width="1200" height="800" data-lightbox-img>
    </div>
    <figcaption class="mt-4 flex flex-wrap items-center justify-between gap-3 text-white">
      <span><span class="block text-xs font-semibold uppercase tracking-wide text-brand-cyan" data-lightbox-cat></span><span id="lb-caption" class="block font-semibold" data-lightbox-caption></span></span>
      <span class="text-sm text-slate-300" data-lightbox-counter aria-live="polite"></span>
    </figcaption>
  </figure>
  <button type="button" class="lightbox-btn absolute end-3 top-3 sm:end-6 sm:top-6" data-lightbox-close aria-label="${c.t('Close preview', 'إغلاق المعاينة')}">${icon('x', 'h-6 w-6')}</button>
  <button type="button" class="lightbox-btn absolute start-2 top-1/2 -translate-y-1/2 sm:start-6" data-lightbox-prev aria-label="${c.t('Previous image', 'الصورة السابقة')}">${icon('chevron-left', 'h-7 w-7 flip-rtl')}</button>
  <button type="button" class="lightbox-btn absolute end-2 top-1/2 -translate-y-1/2 sm:end-6" data-lightbox-next aria-label="${c.t('Next image', 'الصورة التالية')}">${icon('chevron-right', 'h-7 w-7 flip-rtl')}</button>
</div>

${ctaBanner(c, {
    title: c.t('Have photos from an EMicroLearn project?', 'لديك صور من مشروع مع إيمايكرو ليرن؟'),
    text: c.t('Share them with our team so we can feature them — with permission — in the gallery.', 'شاركها مع فريقنا لنعرضها في المعرض، بعد الحصول على الإذن.'),
    actions: btn('contact.html?subject=general', c.t('Contact us', 'تواصل معنا')),
  })}`;
}
