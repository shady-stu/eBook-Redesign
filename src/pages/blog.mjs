import { icon } from '../../components/icons.mjs';
import { pageHero, articleCard, ctaBanner, btn, esc } from '../../components/ui.mjs';
import { articles, categories } from '../data/articles.mjs';

export const file = 'blog.html';

export const meta = (c) => ({
  title: c.t('Blog & Insights', 'المدونة والمقالات'),
  description: c.t('Articles and insights from EMicroLearn on learning analytics, workplace learning and instructional design. Search and filter by category.', 'مقالات ورؤى من إيمايكرو ليرن حول تحليلات التعلّم والتعلّم في بيئة العمل والتصميم التعليمي. ابحث وصفِّ حسب التصنيف.'),
  ogImage: 'article-analytics',
});

export function render(c) {
  const chips = [['all', c.t('All', 'الكل')], ...Object.entries(categories).map(([k, v]) => [k, v[c.lang]])];
  const cards = articles.map((a) => {
    const search = [a.title.en, a.title.ar, a.excerpt.en, a.excerpt.ar, categories[a.category].en, categories[a.category].ar].join(' ').toLowerCase();
    return `<li data-filter-item data-category="${a.category}" data-search="${esc(search)}">${articleCard(c, a, categories, { level: 2 })}</li>`;
  }).join('');

  return `
${pageHero(c, {
    crumbs: [{ label: c.t('Blog', 'المدونة') }],
    pill: c.t('Blog & insights', 'المدونة والمقالات'), pillIcon: 'book-text',
    title: c.t('Ideas and insights on <span class="text-gradient">digital learning</span>', 'أفكار ورؤى حول <span class="text-gradient">التعلّم الرقمي</span>'),
    text: c.t('Practical articles on learning analytics, workplace learning and instructional design.', 'مقالات عملية حول تحليلات التعلّم والتعلّم في بيئة العمل والتصميم التعليمي.'),
    compact: true,
  })}

<section class="section pt-10" aria-label="${c.t('Articles', 'المقالات')}">
  <div class="container" data-filter data-page-size="6" data-count-template="${c.t('Showing {shown} of {total} articles', 'عرض {shown} من أصل {total} مقالات')}"
    data-label-prev="${c.t('Previous page', 'الصفحة السابقة')}" data-label-next="${c.t('Next page', 'الصفحة التالية')}" data-label-page="${c.t('Page {n}', 'الصفحة {n}')}">
    <div class="card p-4 sm:p-6">
      <form role="search" data-filter-form>
        <label for="blog-search" class="field-label">${c.t('Search articles', 'ابحث في المقالات')}</label>
        <div class="relative">
          <span class="pointer-events-none absolute inset-y-0 start-4 flex items-center text-slate-500">${icon('search', 'h-5 w-5')}</span>
          <input id="blog-search" type="search" class="field ps-12" placeholder="${c.t('Search by keyword…', 'ابحث بكلمة مفتاحية…')}" autocomplete="off" data-filter-search>
        </div>
      </form>
      <div class="mt-5 flex flex-wrap gap-2" role="group" aria-label="${c.t('Filter by category', 'التصفية حسب التصنيف')}">
        ${chips.map(([k, l], i) => `<button type="button" class="chip" aria-pressed="${i === 0}" data-filter-cat="${k}">${l}</button>`).join('')}
      </div>
    </div>

    <p class="mt-6 text-sm font-semibold text-slate-600" role="status" aria-live="polite" data-filter-count></p>
    <ul class="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3" data-filter-list>${cards}</ul>

    <div class="card mt-4 flex flex-col items-center px-6 py-14 text-center" data-filter-empty hidden>
      <span class="icon-tile icon-pink h-16 w-16 rounded-2xl">${icon('search-x', 'h-8 w-8')}</span>
      <h2 class="mt-4 text-xl font-bold">${c.t('No articles match your search', 'لا توجد مقالات مطابقة لبحثك')}</h2>
      <p class="mt-2 max-w-md text-slate-600">${c.t('Try another keyword or category, or clear the filters.', 'جرّب كلمة أو تصنيفًا آخر، أو امسح عوامل التصفية.')}</p>
      <button type="button" class="btn-outline mt-6" data-filter-reset>${icon('refresh-cw', 'h-4 w-4')}${c.t('Clear filters', 'مسح عوامل التصفية')}</button>
    </div>

    <nav class="mt-10 flex justify-center" aria-label="${c.t('Article pages', 'صفحات المقالات')}" data-filter-pagination hidden></nav>
  </div>
</section>

${ctaBanner(c, {
    title: c.t('Want to put these ideas into practice?', 'هل تريد تطبيق هذه الأفكار عمليًا؟'),
    text: c.t('Talk to us about interactive content and strategies for your learners.', 'تحدّث معنا عن المحتوى التفاعلي والاستراتيجيات المناسبة لمتعلميك.'),
    actions: btn('contact.html', c.t('Contact us', 'تواصل معنا')),
  })}`;
}
