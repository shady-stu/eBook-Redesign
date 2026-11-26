import { icon } from '../../components/icons.mjs';
import { btn, pageHero, sectionHeading, featureCard, ctaBanner, provisional, newTab, esc } from '../../components/ui.mjs';
import { services } from '../data/site.mjs';

export const file = 'digital-library.html';
export const preloadImage = 'library-hall';
const svc = services.find((s) => s.key === 'library');

const cats = {
  stories: { en: 'Children’s stories', ar: 'قصص الأطفال', icon: 'book-open', grad: 'from-brand-pink-600 to-[#F08BBE]' },
  science: { en: 'Science', ar: 'العلوم', icon: 'flask-conical', grad: 'from-[#06718A] to-brand-cyan' },
  languages: { en: 'Languages', ar: 'اللغات', icon: 'languages', grad: 'from-brand-blue to-[#38A6D6]' },
  maths: { en: 'Mathematics', ar: 'الرياضيات', icon: 'calculator', grad: 'from-brand-navy to-[#2C5A8C]' },
  teachers: { en: 'Teacher resources', ar: 'مصادر المعلمين', icon: 'presentation', grad: 'from-[#5B3FA8] to-[#9277D6]' },
};

/** SAMPLE catalogue for the design preview — not real library titles. */
const items = [
  ['stories', 'The Curious Little Seed', 'البذرة الصغيرة الفضولية', 'Picture book · PDF', 'كتاب مصوّر · PDF', 'free', 'Ages 4–7', 'من 4 إلى 7 سنوات'],
  ['stories', 'A Day at the Market', 'يوم في السوق', 'Picture book · PDF', 'كتاب مصوّر · PDF', 'free', 'Ages 5–8', 'من 5 إلى 8 سنوات'],
  ['science', 'Stars and the Night Sky', 'النجوم وسماء الليل', 'Illustrated e-book', 'كتاب إلكتروني مصوّر', 'paid', 'Ages 8–11', 'من 8 إلى 11 سنة'],
  ['science', 'How Plants Grow', 'كيف تنمو النباتات', 'Picture book · PDF', 'كتاب مصوّر · PDF', 'free', 'Ages 6–9', 'من 6 إلى 9 سنوات'],
  ['science', 'The Water Cycle Story', 'حكاية دورة الماء', 'Picture book · PDF', 'كتاب مصوّر · PDF', 'free', 'Ages 7–10', 'من 7 إلى 10 سنوات'],
  ['languages', 'My First English Words', 'كلماتي الإنجليزية الأولى', 'Picture dictionary', 'قاموس مصوّر', 'free', 'Ages 4–7', 'من 4 إلى 7 سنوات'],
  ['languages', 'Arabic Letters Adventure', 'مغامرة الحروف العربية', 'Activity book', 'كتاب أنشطة', 'paid', 'Ages 5–7', 'من 5 إلى 7 سنوات'],
  ['languages', 'French for Beginners', 'الفرنسية للمبتدئين', 'E-book', 'كتاب إلكتروني', 'paid', 'Teens & adults', 'لليافعين والكبار'],
  ['maths', 'Fun with Fractions', 'متعة الكسور', 'Workbook · PDF', 'كرّاسة تمارين · PDF', 'free', 'Ages 8–10', 'من 8 إلى 10 سنوات'],
  ['maths', 'Shapes All Around Us', 'الأشكال من حولنا', 'Picture book · PDF', 'كتاب مصوّر · PDF', 'free', 'Ages 4–6', 'من 4 إلى 6 سنوات'],
  ['teachers', 'Planning Interactive Lessons', 'تخطيط الدروس التفاعلية', 'Teacher guide', 'دليل المعلم', 'free', 'Teachers', 'للمعلمين'],
  ['teachers', 'Classroom Games Toolkit', 'حقيبة الألعاب الصفية', 'Resource pack', 'حقيبة مصادر', 'paid', 'Teachers', 'للمعلمين'],
];

export const meta = (c) => ({
  title: c.t('Digital Library', 'المكتبة الإلكترونية'),
  description: c.t('Search and browse the EMicroLearn digital library: illustrated books and learning resources in PDF for phones, tablets and computers — free and paid titles.', 'ابحث وتصفّح المكتبة الإلكترونية من إيمايكرو ليرن: كتب مصوّرة ومصادر تعليمية بصيغة PDF للهواتف والأجهزة اللوحية والحواسيب، مجانية ومدفوعة.'),
});

export function render(c) {
  const chips = [['all', c.t('All', 'الكل')], ...Object.entries(cats).map(([k, v]) => [k, v[c.lang]])];
  const cards = items.map(([cat, en, ar, typeEn, typeAr, access, ageEn, ageAr]) => {
    const k = cats[cat];
    const title = c.t(en, ar);
    const search = [en, ar, typeEn, typeAr, k.en, k.ar, ageEn, ageAr].join(' ').toLowerCase();
    return `<li data-filter-item data-category="${cat}" data-search="${esc(search)}">
      <article class="card card-hover flex h-full flex-col overflow-hidden">
        <div class="relative flex aspect-[16/10] items-center justify-center bg-gradient-to-br ${k.grad} text-white">
          ${icon(k.icon, 'h-14 w-14 opacity-90')}
          <span class="absolute start-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-bold ${access === 'free' ? 'text-emerald-800' : 'text-brand-navy'}">${access === 'free' ? c.t('Free', 'مجاني') : c.t('Paid', 'مدفوع')}</span>
        </div>
        <div class="flex flex-1 flex-col p-5">
          <p class="text-sm font-semibold text-brand-pink-700">${k[c.lang]}</p>
          <h3 class="mt-1 text-lg font-bold leading-snug">${title}</h3>
          <dl class="mt-3 space-y-1 text-sm text-slate-600">
            <div class="flex items-center gap-2"><dt class="sr-only">${c.t('Format', 'النوع')}</dt>${icon('file-text', 'h-4 w-4 shrink-0')}<dd>${c.t(typeEn, typeAr)}</dd></div>
            <div class="flex items-center gap-2"><dt class="sr-only">${c.t('Audience', 'الفئة')}</dt>${icon('users', 'h-4 w-4 shrink-0')}<dd>${c.t(ageEn, ageAr)}</dd></div>
          </dl>
          <a href="${svc.external}" target="_blank" rel="noopener noreferrer" class="link-arrow mt-4 self-start">${c.t('Open in library', 'افتح في المكتبة')}<span class="sr-only">: ${title}${newTab(c)}</span>${icon('external-link', 'h-4 w-4')}</a>
        </div>
      </article>
    </li>`;
  }).join('');

  return `
${pageHero(c, {
    crumbs: [{ label: c.t('Services', 'خدماتنا'), href: 'services.html' }, { label: c.t('Digital Library', 'المكتبة الإلكترونية') }],
    pill: c.t('Digital library', 'المكتبة الإلكترونية'), pillIcon: 'library',
    title: c.t('A digital library <span class="text-gradient">in every pocket</span>', 'مكتبة إلكترونية <span class="text-gradient">في متناول يدك</span>'),
    text: c.t('An online collection of digital books and resources — text, images, audio and video — to read and download on smartphones, tablets and computers, with free and paid titles.', 'مجموعة رقمية من الكتب والمصادر، نصوصًا وصورًا وصوتًا وفيديو، للقراءة والتحميل على الهواتف الذكية والأجهزة اللوحية والحواسيب، منها المجاني والمدفوع.'),
    actions: `${btn('#catalogue', c.t('Browse resources', 'تصفّح المصادر'))}${btn(svc.external, c.t('Open the full library', 'افتح المكتبة الكاملة'), 'btn-outline', { external: true, srLabel: newTab(c) })}`,
    image: 'library-hall',
  })}

<section id="catalogue" class="section" aria-labelledby="catalogue-title">
  <div class="container" data-filter data-page-size="0" data-count-template="${c.t('Showing {shown} of {total} resources', 'عرض {shown} من أصل {total} مصدرًا')}">
    ${sectionHeading(c, { id: 'catalogue-title', eyebrow: c.t('Browse & search', 'تصفّح وابحث'), title: c.t('Find learning resources', 'ابحث عن المصادر التعليمية'), center: false })}
    <div class="mt-6">${provisional(c, c.t('Sample catalogue for the design preview — titles below are illustrative. The complete, live collection is on library.emicrolearn.com.', 'فهرس نموذجي لمعاينة التصميم؛ العناوين أدناه توضيحية. المجموعة الكاملة متاحة على library.emicrolearn.com.'))}</div>

    <div class="card mt-8 p-4 sm:p-6">
      <form role="search" class="relative" data-filter-form>
        <label for="lib-search" class="field-label">${c.t('Search the library', 'ابحث في المكتبة')}</label>
        <div class="relative">
          <span class="pointer-events-none absolute inset-y-0 start-4 flex items-center text-slate-500">${icon('search', 'h-5 w-5')}</span>
          <input id="lib-search" type="search" class="field ps-12" placeholder="${c.t('Search by title, subject or age…', 'ابحث بالعنوان أو المادة أو العمر…')}" autocomplete="off" data-filter-search>
        </div>
      </form>
      <div class="mt-5" role="group" aria-label="${c.t('Filter by category', 'التصفية حسب التصنيف')}">
        <div class="flex flex-wrap gap-2">${chips.map(([k, l], i) => `<button type="button" class="chip" aria-pressed="${i === 0}" data-filter-cat="${k}">${l}</button>`).join('')}</div>
      </div>
    </div>

    <p class="mt-6 text-sm font-semibold text-slate-600" role="status" aria-live="polite" data-filter-count></p>
    <ul class="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" data-filter-list>${cards}</ul>

    <div class="card mt-4 flex flex-col items-center px-6 py-14 text-center" data-filter-empty hidden>
      <span class="icon-tile icon-pink h-16 w-16 rounded-2xl">${icon('search-x', 'h-8 w-8')}</span>
      <h3 class="mt-4 text-xl font-bold">${c.t('No resources found', 'لم نعثر على مصادر')}</h3>
      <p class="mt-2 max-w-md text-slate-600">${c.t('Try different keywords or another category, or clear the filters to see everything.', 'جرّب كلمات بحث أخرى أو تصنيفًا مختلفًا، أو امسح عوامل التصفية لعرض جميع المصادر.')}</p>
      <button type="button" class="btn-outline mt-6" data-filter-reset>${icon('refresh-cw', 'h-4 w-4')}${c.t('Clear filters', 'مسح عوامل التصفية')}</button>
    </div>
  </div>
</section>

<section class="section bg-brand-soft" aria-labelledby="lib-features-title">
  <div class="container">
    ${sectionHeading(c, { id: 'lib-features-title', eyebrow: c.t('Why use the library', 'لماذا المكتبة الإلكترونية؟'), title: c.t('Reading made simple', 'القراءة أصبحت أسهل') })}
    <ul class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      ${[
        ['monitor-smartphone', 'blue', c.t('Any device', 'أي جهاز'), c.t('Read online on phones, tablets and computers.', 'اقرأ عبر الإنترنت على الهواتف والأجهزة اللوحية والحواسيب.')],
        ['download', 'pink', c.t('Download PDFs', 'تحميل PDF'), c.t('Download illustrated books in high-quality PDF.', 'حمّل الكتب المصوّرة بصيغة PDF عالية الجودة.')],
        ['images', 'cyan', c.t('Rich media', 'وسائط غنية'), c.t('Text, still images, audio and video.', 'نصوص وصور ثابتة وصوت وفيديو.')],
        ['star', 'navy', c.t('Free & paid', 'مجاني ومدفوع'), c.t('A mix of free titles and premium content.', 'مزيج من العناوين المجانية والمحتوى المميز.')],
      ].map(([ic, tone, t, d]) => `<li>${featureCard({ iconName: ic, tone, title: t, text: d })}</li>`).join('')}
    </ul>
  </div>
</section>

${ctaBanner(c, {
    title: c.t('Explore the full digital library', 'استكشف المكتبة الإلكترونية الكاملة'),
    text: c.t('Browse every available title on the EMicroLearn library platform.', 'تصفّح جميع العناوين المتاحة على منصة مكتبة إيمايكرو ليرن.'),
    actions: btn(svc.external, c.t('Go to library.emicrolearn.com', 'الانتقال إلى library.emicrolearn.com'), 'btn-primary', { external: true, srLabel: newTab(c) }),
  })}`;
}
