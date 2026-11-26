import { icon } from '../../components/icons.mjs';
import { img, pixels, btn, pageHero, sectionHeading, featureCard, ctaBanner, iconTile, provisional, steps } from '../../components/ui.mjs';
import { services } from '../data/site.mjs';

export const file = 'language-learning.html';
export const preloadImage = 'language-words';
const svc = services.find((s) => s.key === 'languages');

export const meta = (c) => ({
  title: c.t('Language Learning', 'تعلّم اللغات'),
  description: c.t('Learn English, Arabic, German, French and Spanish with EMicroLearn digital resources: videos, apps, games, stories, listening activities and online lessons.', 'تعلّم الإنجليزية والعربية والألمانية والفرنسية والإسبانية مع موارد إيمايكرو ليرن الرقمية: فيديو وتطبيقات وألعاب وقصص وأنشطة استماع ودروس عبر الإنترنت.'),
});

export function render(c) {
  const langs = [
    ['English', 'en', c.t('English', 'الإنجليزية')],
    ['العربية', 'ar', c.t('Arabic', 'العربية')],
    ['Deutsch', 'de', c.t('German', 'الألمانية')],
    ['Français', 'fr', c.t('French', 'الفرنسية')],
    ['Español', 'es', c.t('Spanish', 'الإسبانية')],
  ];
  const audiences = [
    ['shapes', 'pink', c.t('Children', 'الأطفال'), c.t('Playful stories, songs and games that build first words and confidence.', 'قصص وأناشيد وألعاب مرحة تبني المفردات الأولى والثقة بالنفس.')],
    ['graduation-cap', 'blue', c.t('Young people', 'الشباب'), c.t('Structured practice, grammar and listening for school and beyond.', 'تدريب منظّم وقواعد واستماع للمدرسة وما بعدها.')],
    ['user-check', 'cyan', c.t('Adults', 'الكبار'), c.t('Flexible resources and personal online lessons for busy schedules.', 'موارد مرنة ودروس شخصية عبر الإنترنت تناسب الجداول المزدحمة.')],
  ];
  const examples = [
    ['book-open', 'blue', c.t('Interactive stories', 'قصص تفاعلية'), c.t('Read and listen along to build vocabulary in context.', 'اقرأ واستمع في الوقت نفسه لبناء المفردات في سياقها.')],
    ['headphones', 'pink', c.t('Listening activities', 'أنشطة الاستماع'), c.t('Audio tasks that train the ear and pronunciation.', 'مهام صوتية تدرّب السمع وتحسّن النطق.')],
    ['notebook-pen', 'cyan', c.t('Complete English grammar', 'قواعد اللغة الإنجليزية كاملة'), c.t('Clear explanations with practice for every level.', 'شرح واضح مع تمارين لكل مستوى.')],
    ['video', 'navy', c.t('Video lessons', 'دروس الفيديو'), c.t('Short videos that model real-life language.', 'مقاطع قصيرة تعرض اللغة كما تُستخدم في الحياة اليومية.')],
    ['gamepad-2', 'blue', c.t('Language games', 'ألعاب لغوية'), c.t('Fun challenges that make practice stick.', 'تحديات ممتعة ترسّخ ما تعلّمته.')],
    ['smartphone', 'pink', c.t('Mobile apps & online lessons', 'تطبيقات الهاتف والدروس عبر الإنترنت'), c.t('Learn on the go, or book personal online lessons.', 'تعلّم أثناء التنقل، أو احجز دروسًا شخصية عبر الإنترنت.')],
  ];

  return `
${pageHero(c, {
    crumbs: [{ label: c.t('Services', 'خدماتنا'), href: 'services.html' }, { label: c.t('Language Learning', 'تعلّم اللغات') }],
    pill: c.t('Language learning', 'تعلّم اللغات'), pillIcon: 'languages',
    title: c.t('Learn languages the <span class="text-gradient">interactive</span> way', 'تعلّم اللغات بطريقة <span class="text-gradient">تفاعلية</span>'),
    text: c.L(svc.desc),
    actions: `${btn('contact.html?subject=languages', c.t('Ask about language programmes', 'استفسر عن برامج اللغات'))}${btn('#languages', c.t('Available languages', 'اللغات المتاحة'), 'btn-outline', { iconName: '' })}`,
    image: 'language-words',
  })}

<section id="languages" class="section" aria-labelledby="langs-title">
  <div class="container">
    ${sectionHeading(c, { id: 'langs-title', eyebrow: c.t('Languages & levels', 'اللغات والمستويات'), title: c.t('Languages we support', 'اللغات التي ندعمها'), text: c.t('English, Arabic, German, French and Spanish are some of the languages we support.', 'الإنجليزية والعربية والألمانية والفرنسية والإسبانية من بين اللغات التي ندعمها.') })}
    <ul class="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      ${langs.map(([native, code, name], i) => `<li class="card card-hover flex flex-col items-center p-6 text-center">
        <span class="inline-flex h-14 w-14 items-center justify-center rounded-2xl ${['bg-brand-blue', 'bg-brand-pink-600', 'bg-[#06718A]', 'bg-brand-navy', 'bg-brand-blue-dark'][i]} text-lg font-extrabold uppercase text-white" aria-hidden="true">${code}</span>
        <span lang="${code}" class="mt-4 text-xl font-extrabold text-brand-navy ${code === 'ar' ? 'font-ar' : ''}">${native}</span>
        <span class="text-sm text-slate-600">${name}</span>
      </li>`).join('')}
    </ul>
    <h3 class="mt-16 text-center text-2xl font-extrabold">${c.t('For every age and stage', 'لكل عمر ومرحلة')}</h3>
    <ul class="mt-8 grid gap-5 md:grid-cols-3">${audiences.map(([ic, tone, t, d]) => `<li>${featureCard({ iconName: ic, tone, title: t, text: d, level: 4 })}</li>`).join('')}</ul>
    <div class="mx-auto mt-8 max-w-3xl">${provisional(c, c.t('The full list of languages and the levels offered for each one need confirmation.', 'تحتاج القائمة الكاملة للغات والمستويات المتاحة لكل لغة إلى تأكيد.'))}</div>
  </div>
</section>

<section class="section bg-brand-soft relative overflow-hidden" aria-labelledby="method-title">
  ${pixels('top-10 start-6 hidden md:block', 0)}
  <div class="container">
    ${sectionHeading(c, { id: 'method-title', eyebrow: c.t('Methodology', 'المنهجية'), title: c.t('Listen, practise, play, review', 'استمع، تدرّب، العب، راجع') })}
    <div class="mt-12">${steps(c, [
      { icon: 'headphones', title: c.t('Listen & watch', 'استمع وشاهد'), text: c.t('Meet new language through videos, stories and audio.', 'تعرّف على اللغة الجديدة من خلال الفيديو والقصص والصوت.') },
      { icon: 'notebook-pen', title: c.t('Practise', 'تدرّب'), text: c.t('Apply grammar and vocabulary with guided activities.', 'طبّق القواعد والمفردات من خلال أنشطة موجّهة.') },
      { icon: 'gamepad-2', title: c.t('Play', 'العب'), text: c.t('Reinforce learning with games and challenges.', 'عزّز تعلّمك بالألعاب والتحديات.') },
      { icon: 'refresh-cw', title: c.t('Review', 'راجع'), text: c.t('Revisit key ideas over time so they stay with you.', 'عُد إلى الأفكار الرئيسية على فترات لتثبت في ذاكرتك.') },
    ])}</div>
  </div>
</section>

<section class="section" aria-labelledby="examples-title">
  <div class="container">
    <div class="grid items-end gap-8 lg:grid-cols-2">
      ${sectionHeading(c, { id: 'examples-title', eyebrow: c.t('Learning examples', 'نماذج التعلّم'), title: c.t('Many ways to learn a language', 'طرق متعددة لتعلّم اللغة'), center: false })}
      <div class="overflow-hidden rounded-3xl shadow-card">${img(c, 'language-map', { cls: 'aspect-[21/9] w-full object-cover', sizes: '(min-width: 1024px) 45vw, 100vw' })}</div>
    </div>
    <ul class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">${examples.map(([ic, tone, t, d]) => `<li>${featureCard({ iconName: ic, tone, title: t, text: d })}</li>`).join('')}</ul>
  </div>
</section>

${ctaBanner(c, {
    title: c.t('Ready to start learning a new language?', 'هل أنت مستعد لتعلّم لغة جديدة؟'),
    text: c.t('Tell us who is learning and which language — we’ll recommend suitable resources.', 'أخبرنا من سيتعلّم وأي لغة، وسنقترح عليك الموارد المناسبة.'),
    actions: btn('contact.html?subject=languages', c.t('Contact our team', 'تواصل مع فريقنا')),
  })}`;
}
