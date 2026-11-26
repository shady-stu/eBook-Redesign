import { icon } from '../../components/icons.mjs';
import { img, pixels, btn, pageHero, sectionHeading, featureCard, ctaBanner, iconTile, provisional, arrow } from '../../components/ui.mjs';
import { services, partners } from '../data/site.mjs';

export const file = 'about.html';
export const preloadImage = 'students-laptops';

export const meta = (c) => ({
  title: c.t('About Us', 'من نحن'),
  description: c.t('Learn about EMicroLearn: our story, vision, mission and values, our in-house expertise in interactive learning, and the partners we work with.', 'تعرّف على إيمايكرو ليرن: قصتنا ورؤيتنا ورسالتنا وقيمنا، وخبرتنا في التعلّم التفاعلي، والشركاء الذين نعمل معهم.'),
});

export function render(c) {
  const values = [
    ['lightbulb', 'blue', c.t('Innovation', 'الابتكار'), c.t('Turning ideas into meaningful learning experiences.', 'تحويل الأفكار إلى تجارب تعلّم ذات معنى.')],
    ['users', 'pink', c.t('Learner-centred', 'المتعلّم أولًا'), c.t('Designing for real learning needs and better outcomes.', 'التصميم وفق احتياجات التعلّم الحقيقية من أجل نتائج أفضل.')],
    ['award', 'cyan', c.t('Quality', 'الجودة'), c.t('Delivering reliable, rich and effective educational content.', 'تقديم محتوى تعليمي موثوق وغني وفعّال.')],
    ['handshake', 'navy', c.t('Collaboration', 'التعاون'), c.t('Building strong partnerships for a wider impact.', 'بناء شراكات قوية من أجل أثر أوسع.')],
    ['leaf', 'blue', c.t('Inclusion', 'الشمول'), c.t('Making learning accessible to everyone, everywhere.', 'إتاحة التعلّم للجميع وفي كل مكان.')],
  ];
  const expertise = [
    ['notebook-pen', 'blue', c.t('Instructional design', 'التصميم التعليمي'), c.t('Structuring content into clear, engaging learning journeys.', 'تنظيم المحتوى في رحلات تعلّم واضحة وجذّابة.')],
    ['book-text', 'pink', c.t('Curriculum & content', 'المناهج والمحتوى'), c.t('Converting textbooks and courses into interactive programmes.', 'تحويل الكتب المدرسية والدورات إلى برامج تفاعلية.')],
    ['palette', 'cyan', c.t('Multimedia & interaction', 'الوسائط والتفاعل'), c.t('Video, audio, animation and activities that bring lessons to life.', 'فيديو وصوت ورسوم متحركة وأنشطة تضفي الحيوية على الدروس.')],
    ['laptop', 'navy', c.t('Technology & platforms', 'التقنية والمنصات'), c.t('Web and app experiences that work across devices.', 'تجارب ويب وتطبيقات تعمل على مختلف الأجهزة.')],
  ];

  return `
${pageHero(c, {
    crumbs: [{ label: c.t('About us', 'من نحن') }],
    pill: c.t('About EMicroLearn', 'عن إيمايكرو ليرن'), pillIcon: 'info',
    title: c.t('A digital learning partner for a <span class="text-gradient">better future</span>', 'شريك في التعلّم الرقمي من أجل <span class="text-gradient">مستقبل أفضل</span>'),
    text: c.t('EMicroLearn integrates technology into future learning — creating interactive, accessible learning experiences for learners, teachers and institutions.', 'تدمج إيمايكرو ليرن التكنولوجيا في تعلّم المستقبل، وتصمّم تجارب تعلّم تفاعلية وميسّرة للمتعلمين والمعلمين والمؤسسات.'),
    actions: `${btn('services.html', c.t('Our services', 'خدماتنا'))}${btn('contact.html', c.t('Contact us', 'تواصل معنا'), 'btn-outline', { iconName: '' })}`,
    image: 'students-laptops',
  })}

<section class="section" aria-labelledby="story-title">
  <div class="container grid gap-12 lg:grid-cols-2">
    <div>
      ${sectionHeading(c, { id: 'story-title', eyebrow: c.t('Our story', 'قصتنا'), title: c.t('From textbooks to interactive learning', 'من الكتاب المدرسي إلى التعلّم التفاعلي'), center: false })}
      <div class="mt-5 space-y-4 text-[1.05rem] leading-relaxed text-slate-600">
        <p>${c.t('We are committed to exceptional online learning and curriculum development. Our in-house experts converted a school curriculum into interactive books, building a high level of competence in turning textbooks into stimulating interactive learning programmes.', 'نلتزم بتطوير مناهج وتجارب تعلّم إلكتروني استثنائية. وقد حوّل خبراؤنا منهجًا مدرسيًا إلى كتب تفاعلية، واكتسبوا كفاءة عالية في تحويل الكتب المدرسية إلى برامج تعليمية تفاعلية محفّزة.')}</p>
        <p>${c.t('EMicroLearn is an international company that can work with you wherever you are — whether you need a single module, a subject, a course or an entire school curriculum.', 'إيمايكرو ليرن شركة دولية تستطيع العمل معكم أينما كنتم، سواء احتجتم إلى وحدة واحدة أو مادة أو دورة أو منهج مدرسي كامل.')}</p>
        <p>${c.t('With the launch of our IBOOK interactive books and apps, we continue our commitment to developing leading online learning platforms.', 'ومع إطلاق كتب IBOOK التفاعلية وتطبيقاتها، نواصل التزامنا بتطوير منصات تعلّم إلكتروني رائدة.')}</p>
      </div>
    </div>
    <div class="grid content-start gap-5">
      <div class="card p-7">
        <div class="flex items-start gap-4">${iconTile('eye', 'blue')}<div>
          <h3 class="text-xl font-bold">${c.t('Our vision', 'رؤيتنا')}</h3>
          <p class="mt-2 leading-relaxed text-slate-600">${c.t('Integrating technology into future learning, so that high-quality education is engaging, flexible and accessible for everyone, everywhere.', 'دمج التكنولوجيا في تعلّم المستقبل، ليصبح التعليم عالي الجودة ممتعًا ومرنًا ومتاحًا للجميع في كل مكان.')}</p>
        </div></div>
      </div>
      <div class="card p-7">
        <div class="flex items-start gap-4">${iconTile('target', 'pink')}<div>
          <h3 class="text-xl font-bold">${c.t('Our mission', 'رسالتنا')}</h3>
          <p class="mt-2 leading-relaxed text-slate-600">${c.t('To turn learning content into innovative, interactive and inclusive digital experiences that improve teaching and learning.', 'تحويل المحتوى التعليمي إلى تجارب رقمية مبتكرة وتفاعلية وشاملة تُحسّن عمليتي التعليم والتعلّم.')}</p>
        </div></div>
      </div>
      ${provisional(c, c.t('Vision, mission and values are provisional wording for this redesign and need approval.', 'صياغة الرؤية والرسالة والقيم مؤقتة لهذا التصميم وتحتاج إلى اعتماد.'))}
    </div>
  </div>
</section>

<section class="section bg-brand-soft" aria-labelledby="values-title">
  <div class="container">
    ${sectionHeading(c, { id: 'values-title', eyebrow: c.t('What guides us', 'ما يوجّهنا'), title: c.t('Our core values', 'قيمنا الأساسية') })}
    <ul class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
      ${values.map(([ic, tone, t, d]) => `<li>${featureCard({ iconName: ic, tone, title: t, text: d })}</li>`).join('')}
    </ul>
  </div>
</section>

<section class="section" aria-labelledby="ecosystem-title">
  <div class="container">
    ${sectionHeading(c, { id: 'ecosystem-title', eyebrow: c.t('What we do', 'ماذا نقدّم'), title: c.t('Our learning ecosystem', 'منظومتنا التعليمية'), text: c.t('A connected suite of digital learning solutions.', 'مجموعة مترابطة من حلول التعلّم الرقمي.') })}
    <ul class="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
      ${services.map((s) => `<li><a href="${s.file}" class="card card-hover flex h-full flex-col items-center gap-3 p-5 text-center font-bold text-brand-navy hover:text-brand-blue">${iconTile(s.icon, s.tone)}<span>${c.L(s.short)}</span></a></li>`).join('')}
    </ul>
  </div>
</section>

<section class="section bg-brand-soft" aria-labelledby="team-title">
  <div class="container grid items-center gap-12 lg:grid-cols-2">
    <div class="relative">
      <div class="overflow-hidden rounded-4xl shadow-lift">${img(c, 'team-collaboration', { cls: 'aspect-[4/3] w-full object-cover', sizes: '(min-width: 1024px) 45vw, 100vw' })}</div>
      ${pixels('-top-5 -end-3 h-12 w-16', 0)}
    </div>
    <div>
      ${sectionHeading(c, { id: 'team-title', eyebrow: c.t('Our team', 'فريقنا'), title: c.t('In-house experts in interactive learning', 'خبراء متخصصون في التعلّم التفاعلي'), text: c.t('A team of educators, designers and technologists united by a shared mission to make learning better.', 'فريق من التربويين والمصممين والتقنيين يجمعهم هدف واحد: تعلّم أفضل.'), center: false })}
      <ul class="mt-8 grid gap-4 sm:grid-cols-2">
        ${expertise.map(([ic, tone, t, d]) => `<li class="card p-5"><div class="flex items-center gap-3">${iconTile(ic, tone, 'h-5 w-5')}<h3 class="font-bold">${t}</h3></div><p class="mt-2 text-[0.95rem] leading-relaxed text-slate-600">${d}</p></li>`).join('')}
      </ul>
      <div class="mt-6">${provisional(c, c.t('Individual team profiles (names, roles and photos) will be added once approved. The photo shown is a temporary stock image.', 'ستُضاف الملفات التعريفية لأعضاء الفريق (الأسماء والأدوار والصور) بعد اعتمادها. الصورة المعروضة صورة مؤقتة.'))}</div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="about-partners-title">
  <div class="container">
    <div class="flex flex-wrap items-end justify-between gap-4">
      ${sectionHeading(c, { id: 'about-partners-title', eyebrow: c.t('Partners', 'الشركاء'), title: c.t('Organisations we work with', 'جهات نعمل معها'), center: false })}
      <a href="partners.html" class="link-arrow">${c.t('All partners', 'جميع الشركاء')}${arrow()}</a>
    </div>
    <ul class="mt-8 flex flex-wrap gap-3">
      ${partners.map((p) => `<li class="card px-5 py-3 font-bold text-brand-navy" ${c.lang === 'ar' && p.ar === p.name ? 'dir="ltr"' : ''}>${c.lang === 'ar' ? p.ar : p.name}</li>`).join('')}
    </ul>
  </div>
</section>

${ctaBanner(c, {
    title: c.t('Let’s shape the future of learning together', 'لنصنع مستقبل التعلّم معًا'),
    text: c.t('Explore our solutions, partner with us, or get in touch to discuss how EMicroLearn can support your goals.', 'استكشفوا حلولنا، أو كونوا شركاء لنا، أو تواصلوا معنا لنناقش كيف يمكن لإيمايكرو ليرن دعم أهدافكم.'),
    actions: `${btn('contact.html', c.t('Contact us now', 'تواصل معنا الآن'), 'btn-primary')}${btn('partners.html', c.t('Become a partner', 'كن شريكًا'), 'btn-outline-light', { iconName: 'handshake' })}`,
  })}`;
}
