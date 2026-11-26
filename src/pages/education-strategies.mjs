import { icon } from '../../components/icons.mjs';
import { img, pixels, btn, pageHero, sectionHeading, featureCard, ctaBanner, iconTile, provisional, checkList, arrow } from '../../components/ui.mjs';
import { services } from '../data/site.mjs';

export const file = 'education-strategies.html';
export const preloadImage = 'strategies-classroom';
const svc = services.find((s) => s.key === 'strategies');

export const meta = (c) => ({
  title: c.t('Education Strategies', 'استراتيجيات التعليم'),
  description: c.t('Modern education strategies from EMicroLearn — active learning, microlearning, personalisation, gamification and more — with support for teachers and institutions.', 'استراتيجيات تعليم حديثة من إيمايكرو ليرن، كالتعلّم النشط والتعلّم المصغّر والتخصيص والتلعيب، مع دعم للمعلمين والمؤسسات.'),
});

export function render(c) {
  const methods = [
    ['mouse-pointer-click', 'blue', c.t('Active learning', 'التعلّم النشط'), c.t('Learners do, discuss and reflect instead of only listening.', 'يشارك المتعلّم ويناقش ويتأمّل بدلًا من الاستماع فقط.')],
    ['timer', 'pink', c.t('Microlearning', 'التعلّم المصغّر'), c.t('Short, focused segments with one clear outcome each.', 'أجزاء قصيرة ومركّزة لكل منها هدف واضح.')],
    ['user-check', 'cyan', c.t('Personalised learning', 'التعلّم المخصّص'), c.t('Paths and formats adapted to each learner’s needs.', 'مسارات وصيغ تتكيّف مع احتياجات كل متعلّم.')],
    ['gamepad-2', 'navy', c.t('Gamification', 'التلعيب'), c.t('Game elements that motivate and reward progress.', 'عناصر من الألعاب تحفّز التقدّم وتكافئه.')],
    ['users', 'blue', c.t('Cooperative learning', 'التعلّم التعاوني'), c.t('Learners work together to reach shared goals.', 'يعمل المتعلمون معًا لتحقيق أهداف مشتركة.')],
    ['refresh-cw', 'pink', c.t('Spaced learning', 'التعلّم المتباعد'), c.t('Revisiting key ideas over time to strengthen memory.', 'العودة إلى الأفكار الرئيسية على فترات لتقوية الذاكرة.')],
  ];
  return `
${pageHero(c, {
    crumbs: [{ label: c.t('Services', 'خدماتنا'), href: 'services.html' }, { label: c.t('Education Strategies', 'استراتيجيات التعليم') }],
    pill: c.t('Education strategies', 'استراتيجيات التعليم'), pillIcon: 'lightbulb',
    title: c.t('Modern strategies for <span class="text-gradient">meaningful learning</span>', 'استراتيجيات حديثة من أجل <span class="text-gradient">تعلّم ذي معنى</span>'),
    text: c.t('Applying modern education strategies has a positive, lasting effect on learners at every stage, helping them build a wide range of skills and knowledge.', 'لتطبيق استراتيجيات التعليم الحديثة أثر إيجابي على المتعلمين في مختلف المراحل، إذ أثبتت جدواها في إكسابهم الكثير من المهارات والمعارف.'),
    actions: `${btn('contact.html?subject=strategies', c.t('Talk to our team', 'تحدّث مع فريقنا'))}${btn('#methods', c.t('Explore methodologies', 'استكشف المنهجيات'), 'btn-outline', { iconName: '' })}`,
    image: 'strategies-classroom',
  })}

<section id="methods" class="section" aria-labelledby="methods-title">
  <div class="container">
    ${sectionHeading(c, { id: 'methods-title', eyebrow: c.t('Methodologies', 'المنهجيات'), title: c.t('Approaches we build into our learning', 'مناهج ندمجها في تجارب التعلّم'), text: c.t('Different learners and subjects need different strategies. These approaches shape how we design content.', 'يحتاج كل متعلّم وكل مادة إلى استراتيجية مختلفة، وهذه المناهج توجّه طريقة تصميمنا للمحتوى.') })}
    <ul class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">${methods.map(([ic, tone, t, d]) => `<li>${featureCard({ iconName: ic, tone, title: t, text: d })}</li>`).join('')}</ul>
    <p class="mt-8 text-center"><a href="article-instructional-design-strategies.html" class="link-arrow">${c.t('Read: 5 instructional design strategies for effective eLearning', 'اقرأ: خمس استراتيجيات للتصميم التعليمي من أجل تعلّم إلكتروني فعّال')}${arrow()}</a></p>
  </div>
</section>

<section class="section bg-brand-soft" aria-labelledby="objectives-title">
  <div class="container grid items-center gap-12 lg:grid-cols-2">
    <div class="relative order-last lg:order-first">
      <div class="overflow-hidden rounded-4xl shadow-lift">${img(c, 'kids-hands-up', { cls: 'aspect-[4/3] w-full object-cover', sizes: '(min-width: 1024px) 45vw, 100vw' })}</div>
      ${pixels('-top-5 -end-3 h-12 w-16', 0)}
    </div>
    <div>
      ${sectionHeading(c, { id: 'objectives-title', eyebrow: c.t('Learning objectives', 'الأهداف التعليمية'), title: c.t('What these strategies aim to achieve', 'ما الذي تسعى إليه هذه الاستراتيجيات؟'), center: false })}
      <div class="mt-6 text-[1.05rem]">${checkList([
        c.t('Deeper understanding of concepts, not just memorisation', 'فهم أعمق للمفاهيم بدلًا من الحفظ فقط'),
        c.t('Applying knowledge in real-life situations', 'تطبيق المعرفة في مواقف حياتية حقيقية'),
        c.t('Critical thinking and problem-solving skills', 'مهارات التفكير الناقد وحل المشكلات'),
        c.t('Confidence, independence and motivation to learn', 'الثقة بالنفس والاستقلالية والدافعية للتعلّم'),
        c.t('Collaboration and communication skills', 'مهارات التعاون والتواصل'),
      ])}</div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="support-title">
  <div class="container">
    ${sectionHeading(c, { id: 'support-title', eyebrow: c.t('Support', 'الدعم'), title: c.t('Support for teachers and institutions', 'دعم المعلمين والمؤسسات') })}
    <div class="mt-12 grid gap-6 lg:grid-cols-2">
      <div class="card p-8">
        <div class="flex items-center gap-4">${iconTile('presentation', 'blue')}<h3 class="text-xl font-bold">${c.t('For teachers', 'للمعلمين')}</h3></div>
        <div class="mt-5">${checkList([c.t('Ready-made interactive resources for lessons', 'مصادر تفاعلية جاهزة للدروس'), c.t('Ideas for using games and media in class', 'أفكار لتوظيف الألعاب والوسائط في الصف'), c.t('Live virtual lessons that complement teaching', 'دروس افتراضية مباشرة تكمّل التدريس')])}</div>
      </div>
      <div class="card p-8">
        <div class="flex items-center gap-4">${iconTile('school', 'pink')}<h3 class="text-xl font-bold">${c.t('For schools & institutions', 'للمدارس والمؤسسات')}</h3></div>
        <div class="mt-5">${checkList([c.t('Converting curricula into interactive books', 'تحويل المناهج إلى كتب تفاعلية'), c.t('Digital library access for learners', 'إتاحة المكتبة الإلكترونية للمتعلمين'), c.t('Guidance on integrating digital learning tools', 'إرشاد حول دمج أدوات التعلّم الرقمي')], 'text-brand-pink-700')}</div>
      </div>
    </div>
    <div class="mx-auto mt-8 max-w-3xl">${provisional(c, c.t('The scope of teacher and institutional support listed here is provisional and needs approval.', 'نطاق دعم المعلمين والمؤسسات الوارد هنا مؤقت ويحتاج إلى اعتماد.'))}</div>
  </div>
</section>

${ctaBanner(c, {
    title: c.t('Let’s design better learning together', 'لنصمّم تعلّمًا أفضل معًا'),
    text: c.t('Discuss your learners, subjects and goals with our team.', 'ناقش مع فريقنا متعلميك وموادك وأهدافك.'),
    actions: btn('contact.html?subject=strategies', c.t('Contact us', 'تواصل معنا')),
  })}`;
}
