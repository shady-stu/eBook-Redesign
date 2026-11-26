import { icon } from '../../components/icons.mjs';
import { img, pixels, btn, sectionHeading, serviceCard, articleCard, ctaBanner, iconTile, arrow } from '../../components/ui.mjs';
import { services, partners, partnerTypes, site } from '../data/site.mjs';
import { articles, categories } from '../data/articles.mjs';

export const file = 'index.html';
export const preloadImage = 'student-smiling';

export const meta = (c) => ({
  title: c.t('EMicroLearn — Digital Learning for a Brighter Future', 'إيمايكرو ليرن — تعلّم رقمي لمستقبل أكثر إشراقًا'),
  description: c.t(
    'EMicroLearn creates interactive books, language learning resources, live virtual lessons, a digital library and educational games for learners, teachers and institutions.',
    'تقدّم إيمايكرو ليرن كتبًا تفاعلية وموارد لتعلّم اللغات ودروسًا افتراضية مباشرة ومكتبة إلكترونية وألعابًا تعليمية للمتعلمين والمعلمين والمؤسسات.'
  ),
  jsonLd: {
    '@context': 'https://schema.org', '@type': 'Organization', name: 'EMicroLearn', url: site.domain,
    logo: `${site.domain}/assets/images/brand/emicrolearn_logo.png`, email: 'info@emicrolearn.com',
    sameAs: ['https://www.facebook.com/emicrolearn/', 'https://twitter.com/Emicrolearn1', 'https://www.linkedin.com/company/emicrolearn/'],
  },
});

export function render(c) {
  const chip = (name, cls, tone) => `<span class="absolute ${cls} hidden h-14 w-14 items-center justify-center rounded-2xl border border-slate-100 bg-white shadow-lift sm:inline-flex ${tone}" aria-hidden="true">${icon(name, 'h-7 w-7')}</span>`;
  const highlights = [
    ['layers', 'pink', c.t('Rich, varied content', 'محتوى تعليمي غني ومتنوع')],
    ['gamepad-2', 'blue', c.t('Interactive and enjoyable', 'تجربة تعلّم تفاعلية وممتعة')],
    ['users', 'cyan', c.t('Support for teachers & institutions', 'دعم للمعلمين والمؤسسات')],
    ['monitor-smartphone', 'navy', c.t('Available on any device', 'متاح على أي جهاز')],
  ];
  const benefits = [
    ['book-text', c.t('From textbook to interactive', 'من الكتاب المدرسي إلى تجربة تفاعلية'), c.t('Our in-house experts convert textbooks into engaging interactive programmes — whether it is a module, a subject, a course or an entire curriculum.', 'يحوّل خبراؤنا الكتب المدرسية إلى برامج تفاعلية محفّزة، سواء كانت وحدة أو مادة أو دورة أو منهجًا كاملًا.')],
    ['languages', c.t('Multilingual by design', 'دعم متعدد اللغات'), c.t('English, Arabic, German, French and Spanish are some of the languages we support.', 'الإنجليزية والعربية والألمانية والفرنسية والإسبانية من بين اللغات التي ندعمها.')],
    ['monitor-smartphone', c.t('Works on any device', 'يعمل على أي جهاز'), c.t('Browser-based HTML5 experiences, with apps available for iPad and Android tablets.', 'تجارب HTML5 تعمل من المتصفح، مع تطبيقات متاحة لأجهزة iPad وأجهزة Android اللوحية.')],
    ['globe', c.t('An international partner', 'شريك دولي'), c.t('We work with schools, institutions and organisations wherever they are to meet their needs.', 'نعمل مع المدارس والمؤسسات والجهات أينما كانت لتلبية احتياجاتها.')],
  ];

  return `
<section class="bg-hero relative overflow-hidden" aria-labelledby="page-title">
  ${pixels('top-10 start-4 hidden md:block', 0)}
  <div class="container relative grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-2 lg:py-20">
    <div>
      <p class="pill">${icon('sparkles', 'h-4 w-4')}${c.t('Integrating technology into future learning', 'دمج التكنولوجيا في تعلّم المستقبل')}</p>
      <h1 id="page-title" class="h-display mt-5">${c.t('Digital learning for a brighter <span class="text-gradient">future</span>', 'تعلّم رقمي لمستقبل <span class="text-gradient">أكثر إشراقًا</span>')}</h1>
      <p class="lead mt-5 max-w-xl">${c.t('Interactive books, language learning, live virtual lessons, a digital library and educational games — designed to make learning more engaging for students, teachers and institutions.', 'كتب تفاعلية، وتعلّم لغات، ودروس افتراضية مباشرة، ومكتبة إلكترونية، وألعاب تعليمية؛ صُمّمت لتجعل التعلّم أكثر متعة وفاعلية للطلبة والمعلمين والمؤسسات.')}</p>
      <div class="mt-8 flex flex-wrap gap-3">
        ${btn('services.html', c.t('Explore our services', 'استكشف خدماتنا'))}
        ${btn('about.html', c.t('About EMicroLearn', 'تعرّف على إيمايكرو ليرن'), 'btn-outline', { iconName: '' })}
      </div>
    </div>
    <div class="relative mx-auto w-full max-w-xl lg:max-w-none">
      <div class="glow absolute -inset-10 -z-10" aria-hidden="true"></div>
      <div class="overflow-hidden rounded-[2rem] border-4 border-white shadow-lift">
        ${img(c, 'student-smiling', { eager: true, cls: 'aspect-[4/3] w-full object-cover', sizes: '(min-width: 1024px) 45vw, 100vw' })}
      </div>
      ${chip('book-open', '-start-5 top-8 animate-float', 'text-brand-blue')}
      ${chip('play', '-end-4 top-1/3 animate-float-delay', 'text-brand-pink-700')}
      ${chip('gamepad-2', 'bottom-10 -start-6 animate-float-delay', 'text-[#06718A]')}
      ${chip('languages', '-bottom-5 end-12 animate-float', 'text-brand-blue')}
    </div>
  </div>
  <div class="container relative pb-12">
    <ul class="card grid gap-px overflow-hidden bg-slate-200/70 sm:grid-cols-2 lg:grid-cols-4">
      ${highlights.map(([ic, tone, label]) => `<li class="flex items-center gap-4 bg-white p-5">${iconTile(ic, tone)}<span class="font-semibold text-brand-navy">${label}</span></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section" aria-labelledby="welcome-title">
  <div class="container grid items-center gap-12 lg:grid-cols-2">
    <div class="relative order-last lg:order-first">
      <div class="overflow-hidden rounded-4xl shadow-lift">${img(c, 'welcome-books', { cls: 'aspect-[4/3] w-full object-cover', sizes: '(min-width: 1024px) 45vw, 100vw' })}</div>
      ${pixels('-top-5 -start-3 h-12 w-16', 1)}
    </div>
    <div>
      ${sectionHeading(c, { id: 'welcome-title', eyebrow: c.t('Welcome to EMicroLearn', 'مرحبًا بكم في إيمايكرو ليرن'), title: c.t('Turning learning content into interactive experiences', 'نحوّل المحتوى التعليمي إلى تجارب تفاعلية'), center: false })}
      <div class="mt-5 space-y-4 text-[1.05rem] leading-relaxed text-slate-600">
        <p>${c.t('We are committed to exceptional online learning and curriculum development. Our team of in-house experts has converted a school curriculum into interactive books and built deep experience in turning textbooks into stimulating interactive learning programmes.', 'نلتزم بتطوير مناهج وتجارب تعلّم إلكتروني استثنائية. وقد حوّل فريق خبرائنا منهجًا مدرسيًا كاملًا إلى كتب تفاعلية، واكتسب خبرة واسعة في تحويل الكتب المدرسية إلى برامج تعليمية تفاعلية محفّزة.')}</p>
        <p>${c.t('However large or small your learning or training content, our experts can help you convert it into interactive online learning.', 'ومهما كان حجم المحتوى التعليمي أو التدريبي لديكم، يستطيع خبراؤنا مساعدتكم على تحويله إلى تعلّم تفاعلي عبر الإنترنت.')}</p>
      </div>
      <div class="mt-8">${btn('about.html', c.t('More about us', 'المزيد عنّا'), 'btn-blue')}</div>
    </div>
  </div>
</section>

<section class="section bg-brand-soft" aria-labelledby="services-title">
  <div class="container">
    ${sectionHeading(c, { id: 'services-title', eyebrow: c.t('Our services', 'خدماتنا'), title: c.t('A complete ecosystem for digital learning', 'منظومة متكاملة للتعلّم الرقمي'), text: c.t('Six connected solutions for learners, teachers and educational institutions.', 'ستة حلول مترابطة للمتعلمين والمعلمين والمؤسسات التعليمية.') })}
    <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">${services.map((s) => serviceCard(c, s)).join('')}</div>
  </div>
</section>

<section class="section" aria-labelledby="why-title">
  <div class="container grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
    <div>
      ${sectionHeading(c, { id: 'why-title', eyebrow: c.t('Why EMicroLearn', 'لماذا إيمايكرو ليرن؟'), title: c.t('A modern, complete learning experience', 'تجربة تعليمية حديثة وشاملة'), text: c.t('We combine technology with creative content to build flexible, interactive learning for everyone.', 'نمزج التكنولوجيا بالمحتوى الإبداعي لنبني تجربة تعلّم مرنة وتفاعلية للجميع.'), center: false })}
      <ul class="mt-8 grid gap-5 sm:grid-cols-2">
        ${benefits.map(([ic, t, d], i) => `<li class="card p-5">${iconTile(ic, ['blue', 'pink', 'cyan', 'navy'][i])}<h3 class="mt-3 text-lg font-bold">${t}</h3><p class="mt-1.5 text-[0.95rem] leading-relaxed text-slate-600">${d}</p></li>`).join('')}
      </ul>
    </div>
    <div class="relative">
      <div class="overflow-hidden rounded-4xl shadow-lift">${img(c, 'student-library-laptop', { cls: 'aspect-[4/5] w-full object-cover sm:aspect-[4/3] lg:aspect-[4/5]', sizes: '(min-width: 1024px) 45vw, 100vw' })}</div>
      ${pixels('-bottom-5 -end-3 h-12 w-16', 0)}
    </div>
  </div>
</section>

<section class="section bg-brand-soft" aria-labelledby="articles-title">
  <div class="container">
    <div class="flex flex-wrap items-end justify-between gap-4">
      ${sectionHeading(c, { id: 'articles-title', eyebrow: c.t('Blog & insights', 'المدونة والمقالات'), title: c.t('Latest articles', 'أحدث المقالات'), center: false })}
      <a href="blog.html" class="link-arrow">${c.t('View all articles', 'عرض جميع المقالات')}${arrow()}</a>
    </div>
    <div class="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">${articles.map((a) => articleCard(c, a, categories)).join('')}</div>
  </div>
</section>

<section class="section" aria-labelledby="partners-title">
  <div class="container">
    ${sectionHeading(c, { id: 'partners-title', eyebrow: c.t('Our partners', 'شركاؤنا'), title: c.t('Working together for better learning', 'نعمل معًا من أجل تعلّم أفضل'), text: c.t('Long-term partnerships with local and international organisations.', 'شراكات طويلة الأمد مع جهات محلية ودولية.') })}
    <ul class="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
      ${partners.map((p) => `<li class="card flex h-full flex-col items-center justify-center gap-1 px-4 py-6 text-center"><span class="text-lg font-extrabold text-brand-navy" ${c.lang === 'ar' && p.ar === p.name ? 'dir="ltr"' : ''}>${c.lang === 'ar' ? p.ar : p.name}</span><span class="text-xs font-semibold uppercase tracking-wide text-slate-600">${c.L(partnerTypes[p.type])}</span></li>`).join('')}
    </ul>
    <p class="mt-4 text-center text-sm text-slate-600">${c.t('Partner names as listed on the current EMicroLearn website. Official logos will be added once usage is approved.', 'أسماء الشركاء كما تظهر في موقع إيمايكرو ليرن الحالي، وستُضاف الشعارات الرسمية بعد اعتماد استخدامها.')}</p>
    <div class="mt-8 text-center"><a href="partners.html" class="link-arrow">${c.t('Meet our partners', 'تعرّف على شركائنا')}${arrow()}</a></div>
  </div>
</section>

${ctaBanner(c, {
    title: c.t('Let’s shape the future of learning together', 'لنصنع مستقبل التعلّم معًا'),
    text: c.t('Tell us about your learners and goals — we’ll help you find the right digital learning solution.', 'أخبرونا عن متعلميكم وأهدافكم، وسنساعدكم على اختيار حل التعلّم الرقمي المناسب.'),
    actions: `${btn('contact.html', c.t('Contact us', 'تواصل معنا'))}${btn('contact.html?subject=demo', c.t('Request a demo', 'اطلب عرضًا تجريبيًا'), 'btn-outline-light', { iconName: 'play' })}`,
  })}`;
}
