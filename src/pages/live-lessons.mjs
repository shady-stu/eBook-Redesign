import { icon } from '../../components/icons.mjs';
import { img, pixels, btn, pageHero, sectionHeading, featureCard, ctaBanner, provisional, steps, newTab, checkList } from '../../components/ui.mjs';
import { services, contact } from '../data/site.mjs';

export const file = 'live-lessons.html';
export const preloadImage = 'live-video-call';
const svc = services.find((s) => s.key === 'live');

export const meta = (c) => ({
  title: c.t('Live Virtual Lessons', 'الدروس الافتراضية المباشرة'),
  description: c.t('EMicroLearn live virtual lessons deliver interactive, real-time online classes that support teachers and bring the curriculum to life. Request information.', 'تقدّم إيمايكرو ليرن دروسًا افتراضية مباشرة وتفاعلية عبر الإنترنت تدعم المعلمين وتضفي الحيوية على المنهج. اطلب المزيد من المعلومات.'),
});

export function render(c) {
  const benefits = [
    ['messages-square', 'blue', c.t('Real-time interaction', 'تفاعل لحظي'), c.t('Learners ask questions and take part as the lesson happens.', 'يطرح المتعلمون الأسئلة ويشاركون أثناء الدرس.')],
    ['presentation', 'pink', c.t('Supports teachers', 'دعم المعلمين'), c.t('Interactive programmes that complement classroom teaching.', 'برامج تفاعلية تكمّل التدريس داخل الصف.')],
    ['globe', 'cyan', c.t('Learn from anywhere', 'تعلّم من أي مكان'), c.t('Join from home or school using a browser.', 'انضم من المنزل أو المدرسة باستخدام المتصفح.')],
    ['sparkles', 'navy', c.t('Curriculum brought to life', 'منهج ينبض بالحياة'), c.t('Engaging presentation of curriculum content.', 'عرض جذّاب لمحتوى المنهج الدراسي.')],
  ];
  return `
${pageHero(c, {
    crumbs: [{ label: c.t('Services', 'خدماتنا'), href: 'services.html' }, { label: c.t('Live Virtual Lessons', 'الدروس المباشرة') }],
    pill: c.t('Live virtual lessons', 'الدروس الافتراضية المباشرة'), pillIcon: 'video',
    title: c.t('Live lessons that bring <span class="text-gradient">subjects to life</span>', 'دروس مباشرة تجعل <span class="text-gradient">المواد تنبض بالحياة</span>'),
    text: c.L(svc.desc),
    actions: `${btn('contact.html?subject=live-lessons', c.t('Request information', 'اطلب معلومات'))}${btn(svc.external, c.t('Live sessions platform', 'منصة الجلسات المباشرة'), 'btn-outline', { external: true, srLabel: newTab(c) })}`,
    image: 'live-video-call',
  })}

<section class="section" aria-labelledby="explain-title">
  <div class="container grid items-center gap-12 lg:grid-cols-2">
    <div class="relative order-last lg:order-first">
      <div class="overflow-hidden rounded-4xl shadow-lift">${img(c, 'live-join-online', { cls: 'aspect-[4/3] w-full object-cover', sizes: '(min-width: 1024px) 45vw, 100vw' })}</div>
      ${pixels('-top-5 -start-3 h-12 w-16', 0)}
    </div>
    <div>
      ${sectionHeading(c, { id: 'explain-title', eyebrow: c.t('About the service', 'عن الخدمة'), title: c.t('What are live virtual lessons?', 'ما هي الدروس الافتراضية المباشرة؟'), center: false })}
      <div class="mt-5 space-y-4 text-[1.05rem] leading-relaxed text-slate-600">
        <p>${c.t('Virtual lessons deliver content over the internet. They can take place live on educational platforms or through distance-learning systems.', 'الدروس الافتراضية هي نقل المحتوى عبر الإنترنت، ويمكن أن تُقدَّم بشكل حي ومباشر على المنصات التعليمية أو من خلال أنظمة التعليم عن بُعد.')}</p>
        <p>${c.t('EMicroLearn live lessons are interactive programmes designed to support teachers and bring curriculum content to life — helping learners access information, communication and training online through audio, images, video and e-books.', 'دروس إيمايكرو ليرن المباشرة برامج تفاعلية صُمّمت لدعم المعلمين وإضفاء الحيوية على محتوى المناهج، وتساعد المتعلمين على الوصول إلى المعلومات والتواصل والتدريب عبر الإنترنت بالصوت والصورة والفيديو والكتب الإلكترونية.')}</p>
      </div>
    </div>
  </div>
</section>

<section class="section bg-brand-soft" aria-labelledby="process-title">
  <div class="container">
    ${sectionHeading(c, { id: 'process-title', eyebrow: c.t('How lessons work', 'آلية الحصص'), title: c.t('From request to live lesson', 'من الطلب إلى الدرس المباشر') })}
    <div class="mt-12">${steps(c, [
      { icon: 'clipboard-list', title: c.t('Share your needs', 'شاركنا احتياجاتك'), text: c.t('Tell us the subject, grade, language and group size.', 'أخبرنا بالمادة والصف واللغة وعدد المتعلمين.') },
      { icon: 'calendar', title: c.t('Plan & schedule', 'التخطيط والجدولة'), text: c.t('We agree on the lesson plan and a convenient time.', 'نتفق على خطة الدرس والموعد المناسب.') },
      { icon: 'video', title: c.t('Join live', 'انضم مباشرة'), text: c.t('Learners join the interactive session from their device.', 'ينضم المتعلمون إلى الجلسة التفاعلية من أجهزتهم.') },
      { icon: 'book-marked', title: c.t('Follow up', 'المتابعة'), text: c.t('Supporting resources help reinforce what was learned.', 'تساعد المصادر الداعمة على ترسيخ ما تم تعلّمه.') },
    ])}</div>
    <div class="mx-auto mt-8 max-w-3xl">${provisional(c, c.t('The lesson process is a provisional description and needs confirmation, including which platform is used for live sessions.', 'آلية الحصص وصف مؤقت وتحتاج إلى تأكيد، بما في ذلك المنصة المستخدمة للجلسات المباشرة.'))}</div>
  </div>
</section>

<section class="section" aria-labelledby="benefits-title">
  <div class="container">
    ${sectionHeading(c, { id: 'benefits-title', eyebrow: c.t('Benefits', 'المزايا'), title: c.t('Why learn live with EMicroLearn', 'لماذا تتعلّم مباشرة مع إيمايكرو ليرن؟') })}
    <ul class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">${benefits.map(([ic, tone, t, d]) => `<li>${featureCard({ iconName: ic, tone, title: t, text: d })}</li>`).join('')}</ul>
  </div>
</section>

<section class="section-tight" aria-labelledby="info-title">
  <div class="container">
    <div class="card grid gap-8 p-8 lg:grid-cols-[1.2fr_1fr] lg:p-12">
      <div>
        <p class="eyebrow">${c.t('Information request', 'طلب معلومات')}</p>
        <h2 id="info-title" class="h-section mt-3">${c.t('Interested in live lessons for your school or group?', 'هل تهتم بالدروس المباشرة لمدرستك أو مجموعتك؟')}</h2>
        <p class="lead mt-4">${c.t('Send us a short message with the details below and our team will follow up.', 'أرسل لنا رسالة قصيرة تتضمن التفاصيل التالية، وسيتابع فريقنا معك.')}</p>
        <div class="mt-6">${checkList([c.t('Subject and grade level', 'المادة والمرحلة الدراسية'), c.t('Language of instruction', 'لغة التدريس'), c.t('Number of learners', 'عدد المتعلمين'), c.t('Preferred days and times', 'الأيام والأوقات المفضلة')])}</div>
      </div>
      <div class="flex flex-col justify-center gap-3 rounded-3xl bg-brand-soft p-6">
        ${btn('contact.html?subject=live-lessons', c.t('Open the request form', 'افتح نموذج الطلب'), 'btn-primary')}
        <a href="mailto:${contact.email}?subject=${encodeURIComponent(c.t('Live virtual lessons — information request', 'طلب معلومات — الدروس الافتراضية المباشرة'))}" class="btn-outline">${icon('mail', 'h-4 w-4')}${c.t('Email us directly', 'راسلنا مباشرة بالبريد')}</a>
        <p class="text-center text-sm text-slate-600" dir="ltr">${contact.email}</p>
      </div>
    </div>
  </div>
</section>

${ctaBanner(c, {
    title: c.t('Bring live, interactive teaching to your learners', 'قدّم لمتعلميك تعليمًا مباشرًا وتفاعليًا'),
    text: c.t('Let’s talk about the subjects, schedule and format that suit you.', 'لنتحدث عن المواد والجدول والصيغة التي تناسبك.'),
    actions: btn('contact.html?subject=live-lessons', c.t('Request information', 'اطلب معلومات')),
  })}`;
}
