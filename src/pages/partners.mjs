import { icon } from '../../components/icons.mjs';
import { btn, pageHero, sectionHeading, featureCard, ctaBanner, iconTile, provisional, newTab } from '../../components/ui.mjs';
import { partners, partnerTypes } from '../data/site.mjs';

export const file = 'partners.html';
export const preloadImage = 'partners-meeting';

export const meta = (c) => ({
  title: c.t('Our Partners', 'شركاؤنا'),
  description: c.t('EMicroLearn works with technology, training and corporate partners to deliver better digital learning. Learn about partnership opportunities.', 'تعمل إيمايكرو ليرن مع شركاء في مجالات التقنية والتدريب والقطاع المؤسسي لتقديم تعلّم رقمي أفضل. تعرّف على فرص الشراكة.'),
});

export function render(c) {
  const toneFor = { tech: 'blue', corporate: 'navy', training: 'pink' };
  const iconFor = { tech: 'laptop', corporate: 'building-2', training: 'graduation-cap' };
  const ways = [
    ['book-text', 'blue', c.t('Content partners', 'شركاء المحتوى'), c.t('Publishers and schools that want to turn their content into interactive learning.', 'ناشرون ومدارس يرغبون في تحويل محتواهم إلى تعلّم تفاعلي.')],
    ['laptop', 'cyan', c.t('Technology partners', 'شركاء التقنية'), c.t('Platforms and providers that help deliver learning at scale.', 'منصات وجهات تقنية تساعد على تقديم التعلّم على نطاق واسع.')],
    ['graduation-cap', 'pink', c.t('Training partners', 'شركاء التدريب'), c.t('Colleges and training organisations that extend learning opportunities.', 'كليات وجهات تدريبية توسّع فرص التعلّم.')],
    ['school', 'navy', c.t('Educational institutions', 'المؤسسات التعليمية'), c.t('Schools and institutions that bring our solutions to their learners.', 'مدارس ومؤسسات توصل حلولنا إلى متعلميها.')],
  ];
  return `
${pageHero(c, {
    crumbs: [{ label: c.t('Our partners', 'شركاؤنا') }],
    pill: c.t('Partners', 'الشركاء'), pillIcon: 'handshake',
    title: c.t('Stronger learning <span class="text-gradient">through partnership</span>', 'تعلّم أقوى <span class="text-gradient">بالشراكة</span>'),
    text: c.t('We build long-term partnerships with local and international organisations to deliver better learning experiences.', 'نبني شراكات طويلة الأمد مع جهات محلية ودولية لتقديم تجارب تعلّم أفضل.'),
    actions: `${btn('contact.html?subject=partnership', c.t('Become a partner', 'كن شريكًا'))}${btn('#partners-list', c.t('Our partners', 'شركاؤنا'), 'btn-outline', { iconName: '' })}`,
    image: 'partners-meeting',
  })}

<section id="partners-list" class="section" aria-labelledby="list-title">
  <div class="container">
    ${sectionHeading(c, { id: 'list-title', eyebrow: c.t('Who we work with', 'مع من نعمل'), title: c.t('Our partners', 'شركاؤنا') })}
    <ul class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      ${partners.map((p) => `<li class="card card-hover flex h-full flex-col p-6">
        <div class="flex items-center gap-4">
          ${iconTile(iconFor[p.type], toneFor[p.type])}
          <div>
            <h3 class="text-xl font-extrabold" ${c.lang === 'ar' && p.ar === p.name ? 'dir="ltr"' : ''}>${c.lang === 'ar' ? p.ar : p.name}</h3>
            <p class="text-sm font-semibold text-brand-pink-700">${c.t(`${partnerTypes[p.type].en} partner`, `شريك ${partnerTypes[p.type].ar}`)}</p>
          </div>
        </div>
        <p class="mt-4 flex-1 leading-relaxed text-slate-600">${c.L(p.desc)}</p>
        ${p.url ? `<a href="${p.url}" target="_blank" rel="noopener noreferrer" class="link-arrow mt-4 self-start">${c.t('Visit website', 'زيارة الموقع')}<span class="sr-only">: ${p.name}${newTab(c)}</span>${icon('external-link', 'h-4 w-4')}</a>` : ''}
      </li>`).join('')}
    </ul>
    <div class="mx-auto mt-8 max-w-3xl">${provisional(c, c.t('Partner names are taken from the current EMicroLearn website and must be re-confirmed. Collaboration descriptions are provisional, and official partner logos will only be shown with written permission.', 'أسماء الشركاء مأخوذة من موقع إيمايكرو ليرن الحالي ويجب إعادة تأكيدها. أوصاف التعاون مؤقتة، ولن تُعرض الشعارات الرسمية إلا بإذن مكتوب.'))}</div>
  </div>
</section>

<section class="section bg-brand-soft" aria-labelledby="ways-title">
  <div class="container">
    ${sectionHeading(c, { id: 'ways-title', eyebrow: c.t('Collaboration', 'التعاون'), title: c.t('Ways to partner with us', 'مجالات الشراكة معنا') })}
    <ul class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">${ways.map(([ic, tone, t, d]) => `<li>${featureCard({ iconName: ic, tone, title: t, text: d })}</li>`).join('')}</ul>
  </div>
</section>

${ctaBanner(c, {
    title: c.t('Interested in partnering with EMicroLearn?', 'هل ترغب في الشراكة مع إيمايكرو ليرن؟'),
    text: c.t('Tell us about your organisation and the impact you want to create — let’s explore what we can build together.', 'حدّثنا عن مؤسستك والأثر الذي تطمح إليه، ولنستكشف معًا ما يمكننا بناؤه.'),
    actions: `${btn('contact.html?subject=partnership', c.t('Start a conversation', 'ابدأ المحادثة'))}`,
  })}`;
}
