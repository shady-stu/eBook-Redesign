import { icon } from '../../components/icons.mjs';
import { img, pixels, btn, pageHero, sectionHeading, featureCard, ctaBanner, iconTile, provisional, newTab, checkList } from '../../components/ui.mjs';
import { services } from '../data/site.mjs';

export const file = 'educational-games.html';
export const preloadImage = 'games-letter-dice';
const svc = services.find((s) => s.key === 'games');

export const meta = (c) => ({
  title: c.t('Educational Games', 'الألعاب التعليمية'),
  description: c.t('EMicroLearn educational games are built with HTML5 to play in any browser, with iPad and Android tablet apps. Explore game categories and learning objectives.', 'ألعاب إيمايكرو ليرن التعليمية مبنية بتقنية HTML5 لتعمل على أي متصفح، مع تطبيقات لأجهزة iPad وأجهزة Android اللوحية. تعرّف على تصنيفات الألعاب وأهدافها التعليمية.'),
});

export function render(c) {
  const categories = [
    ['games-letter-dice', 'languages', c.t('Language & literacy', 'اللغة ومهارات القراءة'), c.t('Letters, spelling, vocabulary and reading games.', 'ألعاب للحروف والتهجئة والمفردات والقراءة.')],
    ['games-chess', 'puzzle', c.t('Logic & problem solving', 'المنطق وحل المشكلات'), c.t('Puzzles and strategy challenges that build reasoning.', 'ألغاز وتحديات استراتيجية تنمّي التفكير المنطقي.')],
    ['math-board', 'calculator', c.t('Maths & numbers', 'الرياضيات والأعداد'), c.t('Counting, operations and number sense through play.', 'العدّ والعمليات الحسابية والحس العددي من خلال اللعب.')],
    ['science-lab', 'flask-conical', c.t('Science & discovery', 'العلوم والاستكشاف'), c.t('Explore the world through playful experiments.', 'استكشف العالم من خلال تجارب ممتعة.')],
  ];
  const objectives = [
    ['brain', 'blue', c.t('Critical thinking', 'التفكير الناقد'), c.t('Analyse, compare and make decisions.', 'التحليل والمقارنة واتخاذ القرار.')],
    ['puzzle', 'pink', c.t('Problem solving', 'حل المشكلات'), c.t('Try strategies, learn from mistakes, try again.', 'تجربة الاستراتيجيات والتعلّم من الأخطاء والمحاولة من جديد.')],
    ['target', 'cyan', c.t('Reinforcing lessons', 'ترسيخ الدروس'), c.t('Practise curriculum skills in a fun context.', 'التدرّب على مهارات المنهج في سياق ممتع.')],
    ['trophy', 'navy', c.t('Motivation', 'التحفيز'), c.t('Rewards and challenges that keep learners going.', 'مكافآت وتحديات تحافظ على حماس المتعلّم.')],
  ];
  return `
${pageHero(c, {
    crumbs: [{ label: c.t('Services', 'خدماتنا'), href: 'services.html' }, { label: c.t('Educational Games', 'الألعاب التعليمية') }],
    pill: c.t('Play anytime, anywhere', 'العب في أي وقت ومن أي مكان'), pillIcon: 'gamepad-2',
    title: c.t('Educational games that make <span class="text-gradient">learning fun</span>', 'ألعاب تعليمية تجعل <span class="text-gradient">التعلّم ممتعًا</span>'),
    text: c.L(svc.desc),
    actions: `${btn(svc.external, c.t('Play on EduGames24', 'العب على EduGames24'), 'btn-primary', { external: true, srLabel: newTab(c) })}${btn('#categories', c.t('Game categories', 'تصنيفات الألعاب'), 'btn-outline', { iconName: '' })}`,
    image: 'games-letter-dice',
  })}

<section id="categories" class="section" aria-labelledby="cats-title">
  <div class="container">
    ${sectionHeading(c, { id: 'cats-title', eyebrow: c.t('Game categories', 'تصنيفات الألعاب'), title: c.t('Something to play for every subject', 'لكل مادة لعبة') })}
    <ul class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      ${categories.map(([im, ic, t, d]) => `<li class="card card-hover overflow-hidden">
        <div class="relative">${img(c, im, { cls: 'aspect-[4/3] w-full object-cover', sizes: '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw' })}
        <span class="absolute bottom-3 start-3 icon-tile bg-white text-brand-pink-700 shadow-card">${icon(ic, 'h-6 w-6')}</span></div>
        <div class="p-5"><h3 class="text-lg font-bold">${t}</h3><p class="mt-1.5 text-[0.95rem] leading-relaxed text-slate-600">${d}</p></div>
      </li>`).join('')}
    </ul>
    <div class="mx-auto mt-8 max-w-3xl">${provisional(c, c.t('Categories and photos are illustrative. Screenshots of actual EMicroLearn games should replace these stock images after approval.', 'التصنيفات والصور توضيحية، ويُفضّل استبدال الصور بلقطات من ألعاب إيمايكرو ليرن الفعلية بعد الاعتماد.'))}</div>
  </div>
</section>

<section class="section bg-brand-soft" aria-labelledby="objectives-title">
  <div class="container">
    ${sectionHeading(c, { id: 'objectives-title', eyebrow: c.t('Learning objectives', 'الأهداف التعليمية'), title: c.t('Play with a purpose', 'لعب بهدف') })}
    <ul class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">${objectives.map(([ic, tone, t, d]) => `<li>${featureCard({ iconName: ic, tone, title: t, text: d })}</li>`).join('')}</ul>
  </div>
</section>

<section class="section" aria-labelledby="devices-title">
  <div class="container grid items-center gap-12 lg:grid-cols-2">
    <div>
      ${sectionHeading(c, { id: 'devices-title', eyebrow: c.t('Built for every device', 'مصممة لكل الأجهزة'), title: c.t('No installation needed', 'دون الحاجة إلى تثبيت'), text: c.t('Our games are built with modern HTML5 technology, so they play smoothly on any device with a web browser.', 'ألعابنا مبنية بتقنية HTML5 الحديثة، لذا تعمل بسلاسة على أي جهاز يحتوي على متصفح ويب.'), center: false })}
      <div class="mt-6 text-[1.05rem]">${checkList([c.t('Play in any modern web browser', 'العب على أي متصفح حديث'), c.t('Apps available for iPad', 'تطبيقات متاحة لأجهزة iPad'), c.t('Apps available for Android tablets', 'تطبيقات متاحة لأجهزة Android اللوحية')])}</div>
    </div>
    <div class="relative">
      <div class="overflow-hidden rounded-4xl shadow-lift">${img(c, 'games-controller', { cls: 'aspect-[4/3] w-full object-cover', sizes: '(min-width: 1024px) 45vw, 100vw' })}</div>
      ${pixels('-bottom-5 -start-3 h-12 w-16', 1)}
    </div>
  </div>
</section>

${ctaBanner(c, {
    title: c.t('Ready to play and learn?', 'هل أنت مستعد لتلعب وتتعلّم؟'),
    text: c.t('Explore the games, or contact us about using them with your classes.', 'استكشف الألعاب، أو تواصل معنا لاستخدامها مع صفوفك.'),
    actions: `${btn(svc.external, c.t('Explore the games', 'استكشف الألعاب'), 'btn-primary', { external: true, srLabel: newTab(c) })}${btn('contact.html?subject=games', c.t('Contact us', 'تواصل معنا'), 'btn-outline-light', { iconName: '' })}`,
  })}`;
}
