/** Article details template — one page per article in src/data/articles.mjs. */
import { icon, brandIcon } from '../../components/icons.mjs';
import { img, breadcrumbs, articleCard, formatDate, provisional, arrow } from '../../components/ui.mjs';
import { articles, categories } from '../data/articles.mjs';
import { site } from '../data/site.mjs';

export function make(a) {
  return {
    file: a.file,
    preloadImage: a.image,
    meta: (c) => ({
      title: c.L(a.title),
      description: c.L(a.excerpt),
      ogImage: a.image,
      jsonLd: {
        '@context': 'https://schema.org', '@type': 'BlogPosting', headline: c.L(a.title), description: c.L(a.excerpt),
        datePublished: a.date, inLanguage: c.lang, image: `${site.domain}/assets/images/photos/${a.image}-1200.webp`,
        mainEntityOfPage: `${site.domain}/${c.lang}/${a.file}`, publisher: { '@type': 'Organization', name: 'EMicroLearn' },
      },
    }),
    render: (c) => {
      const url = `${site.domain}/${c.lang}/${a.file}`;
      const title = c.L(a.title);
      const enc = encodeURIComponent;
      const shareLinks = [
        ['facebook', 'Facebook', `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`],
        ['x', 'X', `https://twitter.com/intent/tweet?text=${enc(title)}&url=${enc(url)}`],
        ['linkedin', 'LinkedIn', `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`],
      ];
      const related = articles.filter((x) => x.slug !== a.slug);
      const shareBox = `<div class="card p-5" data-share data-share-title="${title.replace(/"/g, '&quot;')}" data-share-url="${url}"
          data-label-copied="${c.t('Link copied to clipboard', 'تم نسخ الرابط')}" data-label-copy-failed="${c.t('Copy failed — please copy the address bar link', 'تعذّر النسخ، يرجى نسخ الرابط من شريط العنوان')}">
        <h2 class="text-base font-bold">${c.t('Share this article', 'شارك المقال')}</h2>
        <div class="mt-3 flex flex-wrap gap-2">
          <button type="button" class="btn-blue btn-sm" data-share-native hidden>${icon('share-2', 'h-4 w-4')}${c.t('Share', 'مشاركة')}</button>
          <button type="button" class="btn-outline btn-sm" data-share-copy>${icon('link', 'h-4 w-4')}<span data-share-copy-label>${c.t('Copy link', 'نسخ الرابط')}</span></button>
          ${shareLinks.map(([n, l, href]) => `<a href="${href}" target="_blank" rel="noopener noreferrer" class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-brand-navy transition hover:border-brand-blue hover:text-brand-blue">${brandIcon(n, 'h-4 w-4')}<span class="sr-only">${c.t(`Share on ${l} (opens in a new tab)`, `المشاركة عبر ${l} (يفتح في علامة تبويب جديدة)`)}</span></a>`).join('')}
        </div>
        <p class="mt-2 min-h-[1.25rem] text-sm font-medium text-emerald-700" role="status" aria-live="polite" data-share-status></p>
      </div>`;

      return `
<article>
  <header class="bg-hero">
    <div class="container py-10 sm:py-14">
      ${breadcrumbs(c, [{ label: c.t('Blog', 'المدونة'), href: 'blog.html' }, { label: title }])}
      <div class="mx-auto mt-8 max-w-3xl text-center">
        <p class="pill">${icon('book-text', 'h-4 w-4')}${c.L(categories[a.category])}</p>
        <h1 id="page-title" class="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">${title}</h1>
        <p class="lead mt-4">${c.L(a.excerpt)}</p>
        <div class="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-slate-600">
          <span class="inline-flex items-center gap-1.5">${icon('calendar', 'h-4 w-4')}<time datetime="${a.date}">${formatDate(c, a.date)}</time></span>
          <span class="inline-flex items-center gap-1.5">${icon('clock', 'h-4 w-4')}${c.t(`${a.minutes} min read`, `قراءة في ${a.minutes} دقائق`)}</span>
          <span class="inline-flex items-center gap-1.5">${icon('users', 'h-4 w-4')}${c.t('EMicroLearn team', 'فريق إيمايكرو ليرن')}</span>
        </div>
      </div>
      <div class="mx-auto mt-10 max-w-4xl overflow-hidden rounded-4xl border-4 border-white shadow-lift">
        ${img(c, a.image, { eager: true, cls: 'aspect-[16/9] w-full object-cover', sizes: '(min-width: 1024px) 56rem, 100vw' })}
      </div>
    </div>
  </header>

  <div class="container grid gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:py-16">
    <div class="prose-article mx-auto w-full lg:mx-0">
      ${a.body[c.lang]}
    </div>
    <aside class="space-y-5 lg:sticky lg:top-24 lg:self-start" aria-label="${c.t('Article tools', 'أدوات المقال')}">
      ${shareBox}
      ${provisional(c, c.t('Editorial note: condensed version migrated from the current website (originally published 23 Feb 2022). Full text, sources and permissions are pending review.', 'ملاحظة تحريرية: نسخة مختصرة منقولة من الموقع الحالي (نُشرت أصلًا في 23 فبراير 2022)، والنص الكامل والمصادر والأذونات قيد المراجعة.'))}
      <a href="blog.html" class="link-arrow">${icon('arrow-left', 'h-4 w-4 flip-rtl')}${c.t('Back to all articles', 'العودة إلى جميع المقالات')}</a>
    </aside>
  </div>
</article>

<section class="section bg-brand-soft" aria-labelledby="related-title">
  <div class="container">
    <div class="flex flex-wrap items-end justify-between gap-4">
      <h2 id="related-title" class="h-section">${c.t('Related articles', 'مقالات ذات صلة')}</h2>
      <a href="blog.html" class="link-arrow">${c.t('View all articles', 'عرض جميع المقالات')}${arrow()}</a>
    </div>
    <div class="mt-10 grid gap-6 md:grid-cols-2">${related.map((r) => articleCard(c, r, categories)).join('')}</div>
  </div>
</section>`;
    },
  };
}
