/**
 * Site-wide data. Content sources:
 *  [LIVE]  = taken/adapted from the current emicrolearn.com website (reviewed 26 Nov 2026) — still needs sign-off
 *  [PROV]  = provisional copy written for this redesign — needs approval
 * Nothing here comes from the AI-generated reference images (their numbers,
 * partners, phone numbers and addresses are NOT official).
 */
export const site = {
  name: 'EMicroLearn',
  // Production domain from the brief ("الموقع المستهدف: emicrolearn.com"). Used for canonical/hreflang/sitemap.
  domain: 'https://emicrolearn.com',
  year: 2026,
  languages: ['en', 'ar'],
};

/** [LIVE] As published on emicrolearn.com/sitepages/topic/39 — confirmation required before launch. */
export const contact = {
  email: 'info@emicrolearn.com',
  phone: { display: '+44 1204 813175', tel: '+441204813175' },
  mobile: { display: '+44 7927 767111', tel: '+447927767111', whatsapp: 'https://wa.me/447927767111' },
  address: {
    en: ['UK Headquarters', 'Wellsprings, Howell Croft S', 'Bolton, BL1 1SB', 'United Kingdom'],
    ar: ['المقر الرئيسي في المملكة المتحدة', 'Wellsprings, Howell Croft S', 'Bolton, BL1 1SB', 'المملكة المتحدة'],
  },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Wellsprings%2C%20Howell%20Croft%20South%2C%20Bolton%20BL1%201SB',
};

/** [LIVE] Only the profiles actually linked from the current site footer. */
export const social = [
  { name: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/emicrolearn/' },
  { name: 'x', label: 'X (Twitter)', url: 'https://twitter.com/Emicrolearn1' },
  { name: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/company/emicrolearn/' },
];

/** Six services. Descriptions [LIVE] (lightly edited). External platform links [LIVE]. */
export const services = [
  {
    key: 'books', file: 'interactive-books.html', icon: 'book-open', tone: 'blue', image: 'ibook-tablet',
    external: 'https://book.ibook.ps/home',
    name: { en: 'Interactive Books (IBOOK)', ar: 'الكتب الرقمية التفاعلية IBOOK' },
    short: { en: 'Interactive Books', ar: 'الكتب التفاعلية' },
    desc: {
      en: 'High-quality interactive books enriched with educational media — a growing digital library of tools and resources organised by subject and grade.',
      ar: 'كتب تفاعلية عالية الجودة معززة بالوسائط التعليمية، لتشكّل مكتبة رقمية متنامية من الأدوات والمصادر حسب المادة والصف الدراسي.',
    },
  },
  {
    key: 'languages', file: 'language-learning.html', icon: 'languages', tone: 'pink', image: 'language-words',
    name: { en: 'Language Learning', ar: 'تعلّم اللغات' },
    short: { en: 'Language Learning', ar: 'تعلّم اللغات' },
    desc: {
      en: 'Digital resources that help children, young people and adults learn languages — videos, mobile apps, games, stories and listening activities.',
      ar: 'موارد إلكترونية تساعد الأطفال والشباب والكبار على تعلّم اللغات، من مقاطع الفيديو وتطبيقات الهاتف إلى الألعاب والقصص وأنشطة الاستماع.',
    },
  },
  {
    key: 'live', file: 'live-lessons.html', icon: 'video', tone: 'cyan', image: 'live-video-call',
    external: 'https://livesessions.emicrolearn.com/',
    name: { en: 'Live Virtual Lessons', ar: 'الدروس الافتراضية المباشرة' },
    short: { en: 'Live Virtual Lessons', ar: 'الدروس المباشرة' },
    desc: {
      en: 'Interactive live lessons delivered online that support teachers and bring curriculum content to life.',
      ar: 'دروس تفاعلية مباشرة عبر الإنترنت تدعم المعلمين وتضفي الحيوية على محتوى المناهج الدراسية.',
    },
  },
  {
    key: 'library', file: 'digital-library.html', icon: 'library', tone: 'navy', image: 'library-hall',
    external: 'https://library.emicrolearn.com/',
    name: { en: 'Digital Library', ar: 'المكتبة الإلكترونية' },
    short: { en: 'Digital Library', ar: 'المكتبة الإلكترونية' },
    desc: {
      en: 'Read and download illustrated books in PDF on phones, tablets and computers, with both free and paid titles.',
      ar: 'اقرأ الكتب المصوّرة وحمّلها بصيغة PDF على الهواتف والأجهزة اللوحية والحواسيب، مع عناوين مجانية وأخرى مدفوعة.',
    },
  },
  {
    key: 'games', file: 'educational-games.html', icon: 'gamepad-2', tone: 'pink', image: 'games-letter-dice',
    external: 'https://edugames24.com/',
    name: { en: 'Educational Games', ar: 'الألعاب التعليمية' },
    short: { en: 'Educational Games', ar: 'الألعاب التعليمية' },
    desc: {
      en: 'Play anytime, anywhere: HTML5 games that run smoothly in any web browser, with apps for iPad and Android tablets.',
      ar: 'العب في أي وقت ومن أي مكان: ألعاب بتقنية HTML5 تعمل بسلاسة على أي متصفح، مع تطبيقات لأجهزة iPad وأجهزة Android اللوحية.',
    },
  },
  {
    key: 'strategies', file: 'education-strategies.html', icon: 'lightbulb', tone: 'blue', image: 'strategies-classroom',
    name: { en: 'Education Strategies', ar: 'استراتيجيات التعليم' },
    short: { en: 'Education Strategies', ar: 'استراتيجيات التعليم' },
    desc: {
      en: 'Modern teaching strategies that have a positive, lasting effect on learners at every stage and help them build a wide range of skills.',
      ar: 'استراتيجيات تعليم حديثة ذات أثر إيجابي على المتعلمين في مختلف المراحل، تساعدهم على اكتساب مهارات ومعارف متنوعة.',
    },
  },
];

/** [LIVE] Partner names as listed on the current homepage. Descriptions are [PROV]. Logos not used (permission pending). */
export const partners = [
  {
    name: 'IBOOK', ar: 'آيبوك', type: 'tech', url: 'https://book.ibook.ps/home',
    desc: { en: 'Interactive book platform used to publish and deliver EMicroLearn interactive books.', ar: 'منصة الكتب التفاعلية المستخدمة لنشر كتب إيمايكرو ليرن التفاعلية وإتاحتها للمتعلمين.' },
  },
  {
    name: 'Grids Apps', ar: 'Grids Apps', type: 'tech',
    desc: { en: 'Technology partner supporting digital product development.', ar: 'شريك تقني يدعم تطوير المنتجات الرقمية.' },
  },
  {
    name: 'PALTEL', ar: 'الاتصالات الفلسطينية (PALTEL)', type: 'corporate',
    desc: { en: 'Telecommunications partner.', ar: 'شريك في قطاع الاتصالات.' },
  },
  {
    name: 'Liverpool Colleges', ar: 'Liverpool Colleges', type: 'training',
    desc: { en: 'Education and training partner.', ar: 'شريك في مجال التعليم والتدريب.' },
  },
  {
    name: 'Liverpool Training', ar: 'Liverpool Training', type: 'training',
    desc: { en: 'Professional training partner.', ar: 'شريك في التدريب المهني.' },
  },
  {
    name: 'Pitman Training', ar: 'Pitman Training', type: 'training',
    desc: { en: 'Professional and vocational training partner.', ar: 'شريك في التدريب المهني والتطبيقي.' },
  },
];

export const partnerTypes = {
  tech: { en: 'Technology', ar: 'تقنية' },
  corporate: { en: 'Corporate', ar: 'مؤسسي' },
  training: { en: 'Training', ar: 'تدريب' },
};

/** Primary navigation. `children` → dropdown. */
export const nav = [
  { file: 'index.html', label: { en: 'Home', ar: 'الرئيسية' } },
  { file: 'about.html', label: { en: 'About', ar: 'من نحن' } },
  {
    file: 'services.html', label: { en: 'Services', ar: 'خدماتنا' },
    children: [{ file: 'services.html', label: { en: 'All services', ar: 'جميع الخدمات' }, icon: 'layout-grid', tone: 'navy' }, ...services.map((s) => ({ file: s.file, label: s.short, icon: s.icon, tone: s.tone }))],
  },
  { file: 'blog.html', label: { en: 'Blog', ar: 'المدونة' }, match: (f) => f === 'blog.html' || f.startsWith('article-') },
  { file: 'gallery.html', label: { en: 'Gallery', ar: 'معرض الصور' } },
  { file: 'partners.html', label: { en: 'Partners', ar: 'شركاؤنا' } },
  { file: 'contact.html', label: { en: 'Contact', ar: 'اتصل بنا' } },
];
