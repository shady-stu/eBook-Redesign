import { icon } from '../../components/icons.mjs';
import { img, pixels, btn, pageHero, sectionHeading, featureCard, ctaBanner, iconTile, provisional, newTab, checkList } from '../../components/ui.mjs';
import { services } from '../data/site.mjs';

export const file = 'interactive-books.html';
export const preloadImage = 'ibook-tablet';
const svc = services.find((s) => s.key === 'books');

export const meta = (c) => ({
  title: c.t('Interactive Books (IBOOK)', 'الكتب الرقمية التفاعلية IBOOK'),
  description: c.t('EMicroLearn IBOOK interactive books combine text with video, audio, images and activities, organised by subject and grade. Request a demo.', 'تجمع كتب IBOOK التفاعلية من إيمايكرو ليرن بين النص والفيديو والصوت والصور والأنشطة، منظّمة حسب المادة والصف. اطلب عرضًا تجريبيًا.'),
});

export function render(c) {
  const strip = [
    ['graduation-cap', 'blue', c.t('More engagement', 'تفاعل أكبر'), c.t('Reading becomes an interactive journey', 'تتحوّل القراءة إلى رحلة تفاعلية')],
    ['brain', 'pink', c.t('Better understanding', 'فهم أعمق'), c.t('Visual, audio and hands-on learning', 'تعلّم بصري وسمعي وتطبيقي')],
    ['book-marked', 'cyan', c.t('By subject & grade', 'حسب المادة والصف'), c.t('Resources organised for each class', 'مصادر منظّمة لكل صف دراسي')],
    ['users', 'navy', c.t('For all learners', 'لجميع المتعلمين'), c.t('Students, teachers and institutions', 'للطلبة والمعلمين والمؤسسات')],
  ];
  const features = [
    ['play', 'pink', c.t('Multimedia content', 'محتوى متعدد الوسائط'), c.t('Videos, audio and animations embedded right in the page.', 'مقاطع فيديو وصوت ورسوم متحركة مدمجة داخل الصفحة.')],
    ['mouse-pointer-click', 'blue', c.t('Interactive activities', 'أنشطة تفاعلية'), c.t('Quizzes, matching and practice tasks that check understanding.', 'اختبارات قصيرة وأنشطة مطابقة وتمارين للتحقق من الفهم.')],
    ['layers', 'cyan', c.t('Rich resources', 'مصادر غنية'), c.t('A digital library of tools and items inside each book.', 'مكتبة رقمية من الأدوات والعناصر داخل كل كتاب.')],
    ['gamepad-2', 'navy', c.t('Educational games', 'ألعاب تعليمية'), c.t('Learning through fun challenges that reinforce lessons.', 'تعلّم من خلال تحديات ممتعة تعزّز الدروس.')],
    ['book-marked', 'blue', c.t('Curriculum aligned', 'متوافقة مع المنهج'), c.t('Content arranged according to subject and grade level.', 'محتوى مرتب حسب المادة والمرحلة الدراسية.')],
    ['monitor-smartphone', 'pink', c.t('Across devices', 'على مختلف الأجهزة'), c.t('Use IBOOK on computers, tablets and through dedicated apps.', 'استخدم IBOOK على الحواسيب والأجهزة اللوحية ومن خلال التطبيقات.')],
  ];
  const samples = [
    ['science-lab', 'flask-conical', c.t('Science', 'العلوم')],
    ['math-board', 'calculator', c.t('Mathematics', 'الرياضيات')],
    ['language-words', 'languages', c.t('English language', 'اللغة الإنجليزية')],
    ['ibook-open-book', 'book-open', c.t('Arabic language', 'اللغة العربية')],
    ['language-map', 'globe', c.t('Social studies', 'الدراسات الاجتماعية')],
  ];
  const media = [
    ['video', c.t('Video lessons', 'دروس الفيديو')], ['audio-lines', c.t('Audio & narration', 'الصوت والسرد')], ['image', c.t('Images & illustrations', 'الصور والرسوم')],
    ['list-checks', c.t('Quizzes', 'الاختبارات القصيرة')], ['puzzle', c.t('Drag & drop', 'السحب والإفلات')], ['gamepad-2', c.t('Mini games', 'ألعاب مصغّرة')],
  ];

  return `
${pageHero(c, {
    crumbs: [{ label: c.t('Services', 'خدماتنا'), href: 'services.html' }, { label: c.t('Interactive Books', 'الكتب التفاعلية') }],
    pill: 'IBOOK', pillIcon: 'book-open',
    title: c.t('Interactive books for a more <span class="text-gradient">engaging</span> learning experience', 'كتب تفاعلية من أجل تجربة تعلّم <span class="text-gradient">أكثر متعة</span>'),
    text: c.L(svc.desc),
    actions: `${btn(svc.external, c.t('Visit the IBOOK platform', 'زيارة منصة IBOOK'), 'btn-primary', { external: true, srLabel: newTab(c) })}${btn('contact.html?subject=demo', c.t('Request a demo', 'اطلب عرضًا تجريبيًا'), 'btn-outline', { iconName: 'play' })}`,
    image: 'ibook-tablet',
  })}

<section class="section-tight" aria-label="${c.t('Key benefits', 'أبرز الفوائد')}">
  <div class="container">
    <ul class="card grid gap-px overflow-hidden bg-slate-200/70 sm:grid-cols-2 lg:grid-cols-4">
      ${strip.map(([ic, tone, t, d]) => `<li class="flex items-center gap-4 bg-white p-5">${iconTile(ic, tone)}<div><p class="font-bold text-brand-navy">${t}</p><p class="text-sm text-slate-600">${d}</p></div></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section pt-8" aria-labelledby="features-title">
  <div class="container">
    ${sectionHeading(c, { id: 'features-title', eyebrow: c.t('Features', 'المزايا'), title: c.t('Powerful features for interactive learning', 'مزايا قوية للتعلّم التفاعلي'), text: c.t('Tools that make books smarter, more engaging and more effective.', 'أدوات تجعل الكتاب أذكى وأكثر جاذبية وفاعلية.') })}
    <ul class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">${features.map(([ic, tone, t, d]) => `<li>${featureCard({ iconName: ic, tone, title: t, text: d })}</li>`).join('')}</ul>
  </div>
</section>

<section class="section bg-brand-soft" aria-labelledby="samples-title">
  <div class="container">
    ${sectionHeading(c, { id: 'samples-title', eyebrow: c.t('Content samples', 'نماذج المحتوى'), title: c.t('Explore interactive books by subject', 'استكشف الكتب التفاعلية حسب المادة'), text: c.t('A growing collection across subjects and grade levels.', 'مجموعة متنامية في مختلف المواد والمراحل الدراسية.') })}
    <ul class="mt-12 grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
      ${samples.map(([im, ic, t]) => `<li class="card card-hover overflow-hidden">
        ${img(c, im, { cls: 'aspect-[4/3] w-full object-cover', sizes: '(min-width: 1024px) 20vw, (min-width: 480px) 50vw, 100vw' })}
        <div class="flex items-center gap-3 p-4">${icon(ic, 'h-5 w-5 shrink-0 text-brand-blue')}<div><h3 class="font-bold">${t}</h3><p class="text-sm text-slate-600">${c.t('Sample subject', 'مادة نموذجية')}</p></div></div>
      </li>`).join('')}
    </ul>
    <div class="mx-auto mt-8 max-w-3xl">${provisional(c, c.t('Illustrative subjects only — the actual IBOOK titles, grades and cover images will be added after approval.', 'مواد توضيحية فقط؛ ستُضاف عناوين IBOOK الفعلية وصفوفها وصور أغلفتها بعد الاعتماد.'))}</div>
  </div>
</section>

<section class="section" aria-labelledby="media-title">
  <div class="container grid items-center gap-12 lg:grid-cols-2">
    <div>
      ${sectionHeading(c, { id: 'media-title', eyebrow: c.t('Media & activities', 'الوسائط والأنشطة'), title: c.t('Every page can teach in more than one way', 'كل صفحة تعلّم بأكثر من طريقة'), text: c.t('Interactive books combine reading with media and practice, so learners can watch, listen, try and check their understanding.', 'تجمع الكتب التفاعلية بين القراءة والوسائط والتطبيق، ليشاهد المتعلّم ويستمع ويجرّب ويتحقق من فهمه.'), center: false })}
      <ul class="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
        ${media.map(([ic, t]) => `<li class="card flex items-center gap-3 p-4 font-semibold text-brand-navy">${icon(ic, 'h-5 w-5 shrink-0 text-brand-pink-700')}${t}</li>`).join('')}
      </ul>
    </div>
    <div class="relative">
      <div class="overflow-hidden rounded-4xl shadow-lift">${img(c, 'ibook-open-book', { cls: 'aspect-[4/3] w-full object-cover', sizes: '(min-width: 1024px) 45vw, 100vw' })}</div>
      ${pixels('-bottom-5 -end-3 h-12 w-16', 1)}
    </div>
  </div>
</section>

<section class="section bg-brand-soft" aria-labelledby="convert-title">
  <div class="container">
    <div class="card grid gap-8 p-8 lg:grid-cols-2 lg:p-12">
      <div>
        <p class="eyebrow">${c.t('Curriculum conversion', 'تحويل المناهج')}</p>
        <h2 id="convert-title" class="h-section mt-3">${c.t('Already have content? We can make it interactive.', 'لديك محتوى جاهز؟ نستطيع تحويله إلى تجربة تفاعلية')}</h2>
        <p class="lead mt-4">${c.t('However large or small your learning or training content is, our experts can help convert it into interactive online learning.', 'مهما كان حجم المحتوى التعليمي أو التدريبي، يستطيع خبراؤنا مساعدتكم على تحويله إلى تعلّم تفاعلي عبر الإنترنت.')}</p>
      </div>
      <div class="self-center text-[1.05rem]">${checkList([
        c.t('A single module or unit', 'وحدة أو درس واحد'),
        c.t('A full subject or course', 'مادة أو دورة كاملة'),
        c.t('An entire school curriculum', 'منهج مدرسي كامل'),
        c.t('Content in Arabic, English and other languages', 'محتوى بالعربية والإنجليزية ولغات أخرى'),
      ])}</div>
    </div>
  </div>
</section>

${ctaBanner(c, {
    title: c.t('Bring your curriculum to life', 'اجعل منهجك ينبض بالحياة'),
    text: c.t('Request a demo to see how interactive books could work for your students.', 'اطلب عرضًا تجريبيًا لترى كيف يمكن للكتب التفاعلية أن تخدم طلابك.'),
    actions: `${btn('contact.html?subject=demo', c.t('Request a demo', 'اطلب عرضًا تجريبيًا'))}${btn(svc.external, c.t('Visit IBOOK', 'زيارة IBOOK'), 'btn-outline-light', { external: true, srLabel: newTab(c) })}`,
  })}`;
}
