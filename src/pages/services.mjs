import { img, pixels, btn, pageHero, sectionHeading, serviceCard, ctaBanner, iconTile, steps, provisional } from '../../components/ui.mjs';
import { services } from '../data/site.mjs';

export const file = 'services.html';
export const preloadImage = 'services-classroom';

export const meta = (c) => ({
  title: c.t('Our Services', 'خدماتنا'),
  description: c.t('Explore EMicroLearn services: interactive books (IBOOK), language learning, live virtual lessons, digital library, educational games and education strategies.', 'استكشف خدمات إيمايكرو ليرن: الكتب التفاعلية IBOOK، وتعلّم اللغات، والدروس الافتراضية المباشرة، والمكتبة الإلكترونية، والألعاب التعليمية، واستراتيجيات التعليم.'),
});

export function render(c) {
  const why = [
    ['layers', c.t('All-in-one', 'منظومة متكاملة'), c.t('Several learning solutions that work together.', 'حلول تعليمية متعددة تعمل معًا.')],
    ['mouse-pointer-click', c.t('Engaging & interactive', 'تفاعلية وجذّابة'), c.t('Rich, modern and learner-centred content.', 'محتوى غني وحديث يتمحور حول المتعلّم.')],
    ['users', c.t('For everyone', 'للجميع'), c.t('Children, young people, adults, teachers and institutions.', 'للأطفال والشباب والكبار والمعلمين والمؤسسات.')],
    ['monitor-smartphone', c.t('Anytime, anywhere', 'في أي وقت ومن أي مكان'), c.t('Learn on the web, on tablets and on mobile.', 'تعلّم عبر الويب والأجهزة اللوحية والهواتف.')],
    ['languages', c.t('Multilingual', 'متعدد اللغات'), c.t('Support for English, Arabic, German, French, Spanish and more.', 'دعم للإنجليزية والعربية والألمانية والفرنسية والإسبانية وغيرها.')],
    ['book-text', c.t('Any size of project', 'مشاريع بأي حجم'), c.t('From a single module to an entire curriculum.', 'من وحدة واحدة إلى منهج كامل.')],
  ];
  return `
${pageHero(c, {
    crumbs: [{ label: c.t('Our services', 'خدماتنا') }],
    pill: c.t('Our services', 'خدماتنا'), pillIcon: 'layout-grid',
    title: c.t('Comprehensive <span class="text-gradient">digital learning</span> solutions', 'حلول <span class="text-gradient">تعلّم رقمي</span> متكاملة'),
    text: c.t('A complete suite of educational services that give learners, teachers and institutions engaging, flexible and effective learning experiences.', 'مجموعة متكاملة من الخدمات التعليمية التي تمنح المتعلمين والمعلمين والمؤسسات تجارب تعلّم ممتعة ومرنة وفعّالة.'),
    actions: `${btn('#services-list', c.t('Explore services', 'استعرض الخدمات'))}${btn('contact.html', c.t('Contact us', 'تواصل معنا'), 'btn-outline', { iconName: '' })}`,
    image: 'services-classroom',
  })}

<section id="services-list" class="section" aria-labelledby="services-title">
  <div class="container">
    ${sectionHeading(c, { id: 'services-title', eyebrow: c.t('What we offer', 'ما نقدّمه'), title: c.t('Explore our educational services', 'استكشف خدماتنا التعليمية'), text: c.t('Integrated solutions that make learning more interactive, accessible and effective.', 'حلول متكاملة تجعل التعلّم أكثر تفاعلًا ويسرًا وفاعلية.') })}
    <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">${services.map((s) => serviceCard(c, s)).join('')}</div>
  </div>
</section>

<section class="section bg-brand-soft relative overflow-hidden" aria-labelledby="how-title">
  ${pixels('top-10 end-6 hidden md:block', 1)}
  <div class="container">
    ${sectionHeading(c, { id: 'how-title', eyebrow: c.t('How it works', 'كيف نعمل'), title: c.t('Getting started is simple', 'البدء سهل وواضح') })}
    <div class="mt-12">${steps(c, [
      { icon: 'compass', title: c.t('Choose a service', 'اختر الخدمة'), text: c.t('Explore our solutions and pick what fits your learners and goals.', 'استكشف حلولنا واختر ما يناسب متعلميك وأهدافك.') },
      { icon: 'messages-square', title: c.t('Talk to our team', 'تحدّث مع فريقنا'), text: c.t('Share your needs, content and timeline through the contact page.', 'شاركنا احتياجاتك ومحتواك وجدولك الزمني عبر صفحة التواصل.') },
      { icon: 'blocks', title: c.t('We tailor and build', 'نصمّم وننفّذ'), text: c.t('We prepare or adapt interactive content and set up the right platform.', 'نُعدّ المحتوى التفاعلي أو نكيّفه ونجهّز المنصة المناسبة.') },
      { icon: 'rocket', title: c.t('Launch and learn', 'انطلق وتعلّم'), text: c.t('Learners start using the content while we support you along the way.', 'يبدأ المتعلمون باستخدام المحتوى ونرافقكم بالدعم خلال الرحلة.') },
    ])}</div>
    <div class="mx-auto mt-8 max-w-3xl">${provisional(c, c.t('These onboarding steps are a provisional description of the process and need approval.', 'هذه الخطوات وصف مؤقت لآلية العمل وتحتاج إلى اعتماد.'))}</div>
  </div>
</section>

<section class="section" aria-labelledby="why-title">
  <div class="container grid items-center gap-12 lg:grid-cols-2">
    <div class="relative">
      <div class="overflow-hidden rounded-4xl shadow-lift">${img(c, 'hero-learner', { cls: 'aspect-[4/3] w-full object-cover', sizes: '(min-width: 1024px) 45vw, 100vw' })}</div>
      ${pixels('-bottom-5 -start-3 h-12 w-16', 0)}
    </div>
    <div>
      ${sectionHeading(c, { id: 'why-title', eyebrow: c.t('Why EMicroLearn', 'لماذا إيمايكرو ليرن؟'), title: c.t('The right partner for digital education', 'الشريك المناسب للتعليم الرقمي'), center: false })}
      <ul class="mt-8 grid gap-5 sm:grid-cols-2">
        ${why.map(([ic, t, d], i) => `<li class="flex items-start gap-4">${iconTile(ic, ['blue', 'pink', 'cyan', 'navy'][i % 4], 'h-5 w-5')}<div><h3 class="font-bold">${t}</h3><p class="mt-1 text-[0.95rem] leading-relaxed text-slate-600">${d}</p></div></li>`).join('')}
      </ul>
    </div>
  </div>
</section>

${ctaBanner(c, {
    title: c.t('Start your digital learning journey today', 'ابدأ رحلتك في التعلّم الرقمي اليوم'),
    text: c.t('Tell us what you need and we’ll suggest the right combination of services.', 'أخبرنا بما تحتاج، وسنقترح عليك المزيج المناسب من الخدمات.'),
    actions: `${btn('contact.html', c.t('Get started', 'ابدأ الآن'))}${btn('contact.html?subject=demo', c.t('Request a demo', 'اطلب عرضًا تجريبيًا'), 'btn-light', { iconName: 'play' })}`,
  })}`;
}
