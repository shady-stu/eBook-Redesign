/**
 * Blog articles — migrated from emicrolearn.com/blog (published 2022-02-23).
 * Bodies are CONDENSED summaries of the originals, rewritten for this redesign.
 * ⚠ Review required: the originals reference third-party material (e.g. SHIFT eLearning,
 *   Bersin by Deloitte, Gallup); confirm ownership/permission before republishing in full.
 * ⚠ The original "5 Mistakes to Avoid in eLearning" body actually describes five
 *   instructional-design strategies; the title below follows the body — confirm.
 */
export const categories = {
  analytics: { en: 'Learning analytics', ar: 'تحليلات التعلّم' },
  workplace: { en: 'Workplace learning', ar: 'التعلّم في بيئة العمل' },
  design: { en: 'Instructional design', ar: 'التصميم التعليمي' },
};

export const articles = [
  {
    slug: 'learning-analytics', file: 'article-learning-analytics.html', category: 'analytics', date: '2022-02-23', minutes: 4, image: 'article-analytics',
    title: { en: 'What Is Learning Analytics?', ar: 'ما هي تحليلات التعلّم؟' },
    excerpt: {
      en: 'How measuring and analysing learner data helps organisations improve learning experiences — and five common mistakes to avoid.',
      ar: 'كيف يساعد قياس بيانات المتعلمين وتحليلها المؤسسات على تحسين تجارب التعلّم، وما الأخطاء الخمسة الشائعة التي ينبغي تجنّبها.',
    },
    body: {
      en: `
<p>Learning analytics is commonly defined as <em>“the measurement, collection, analysis and reporting of data about learners and their contexts, for the purpose of understanding and optimising learning and the environments in which it occurs”</em> (Siemens &amp; Gašević, 2012).</p>
<p>Analysing how learners interact with eLearning content makes their behaviour visible. That insight helps teams improve learning experiences, check whether programmes are working and raise performance.</p>
<h2>Why it matters</h2>
<ul>
<li>It aligns learning with organisational goals and helps demonstrate return on investment.</li>
<li>It supports continuous improvement of learning and development activities.</li>
<li>It has a positive influence on learner engagement.</li>
<li>It connects different sources of information for better decisions.</li>
</ul>
<h2>Five common mistakes to avoid</h2>
<h3>1. No strategy linked to clear goals</h3>
<p>Start by identifying business and programme goals, then map them to the data your platform can track. Collecting thousands of data points nobody uses is a common trap.</p>
<h3>2. Limited support from leadership</h3>
<p>Clear charts that connect learning activity with real outcomes help decision-makers see training as an investment rather than a cost.</p>
<h3>3. Tools that are too complicated</h3>
<p>Choose tools whose reports are simple to read and act on. If analysis is a burden, it will not happen.</p>
<h3>4. No data culture</h3>
<p>Teams need to understand the benefits — less manual work and better-organised information — before they adopt new tools with confidence.</p>
<h3>5. Collecting data without acting on it</h3>
<p>Analytics only creates value when the findings change what you do next. Encourage every team to use learning data when making decisions.</p>
<p>Useful starting metrics include visit frequency, time spent per module, completion time, learner satisfaction and assessment results.</p>`,
      ar: `
<p>تُعرَّف تحليلات التعلّم عادةً بأنها <em>«قياس البيانات المتعلقة بالمتعلمين وسياقاتهم وجمعها وتحليلها وإعداد التقارير عنها، بهدف فهم عملية التعلّم والبيئة التي تحدث فيها وتحسينهما»</em> (Siemens &amp; Gašević، 2012).</p>
<p>يكشف تحليل تفاعل المتعلمين مع المحتوى الإلكتروني عن أنماط سلوكهم، مما يساعد الفرق على تحسين تجارب التعلّم والتحقق من فاعلية البرامج ورفع مستوى الأداء.</p>
<h2>لماذا تهمّ تحليلات التعلّم؟</h2>
<ul>
<li>تربط التعلّم بأهداف المؤسسة وتساعد على إثبات العائد من الاستثمار في التدريب.</li>
<li>تدعم التحسين المستمر لأنشطة التعلّم والتطوير.</li>
<li>تؤثر إيجابًا في تفاعل المتعلمين واندماجهم.</li>
<li>تربط مصادر المعلومات المختلفة لاتخاذ قرارات أفضل.</li>
</ul>
<h2>خمسة أخطاء شائعة ينبغي تجنّبها</h2>
<h3>1. غياب استراتيجية مرتبطة بأهداف واضحة</h3>
<p>ابدأ بتحديد أهداف المؤسسة والبرنامج، ثم اربطها بالبيانات التي تستطيع منصتك تتبّعها. جمع آلاف البيانات دون استخدامها خطأ شائع.</p>
<h3>2. ضعف دعم الإدارة</h3>
<p>الرسوم البيانية الواضحة التي تربط نشاط التعلّم بنتائج فعلية تساعد صنّاع القرار على رؤية التدريب استثمارًا لا تكلفة.</p>
<h3>3. أدوات معقّدة أكثر من اللازم</h3>
<p>اختر أدوات تقدّم تقارير سهلة القراءة وقابلة للتطبيق؛ فإذا أصبح التحليل عبئًا فلن يُنجَز.</p>
<h3>4. غياب ثقافة البيانات</h3>
<p>يحتاج الفريق إلى فهم الفوائد، مثل تقليل العمل اليدوي وتنظيم المعلومات، ليتبنّى الأدوات الجديدة بثقة.</p>
<h3>5. جمع البيانات دون العمل بها</h3>
<p>لا تتحقق قيمة التحليلات إلا عندما تغيّر النتائج ما نفعله لاحقًا. شجّع كل فريق على الاستناد إلى بيانات التعلّم في قراراته.</p>
<p>من المؤشرات المفيدة للبداية: عدد مرات الزيارة، والوقت المستغرق في كل وحدة، ومدة إتمام الدورة، ورضا المتعلمين، ونتائج التقييمات.</p>`,
    },
  },
  {
    slug: 'overwhelmed-employee', file: 'article-overwhelmed-employee.html', category: 'workplace', date: '2022-02-23', minutes: 3, image: 'article-overwhelmed',
    title: { en: 'Meet the “Overwhelmed” Employee', ar: 'تعرّف على الموظف «المُرهَق»' },
    excerpt: {
      en: 'Hyper-connected and constantly distracted, many talented employees struggle to focus — and to learn. What does that mean for training?',
      ar: 'كثير من الموظفين الموهوبين متصلون دائمًا ومشتّتون باستمرار، فيصعب عليهم التركيز والتعلّم. فما أثر ذلك في التدريب؟',
    },
    body: {
      en: `
<p>You meet them in the corridor, rushing from one meeting to the next. You see them hunched over a screen, juggling more windows than anyone could comfortably manage.</p>
<p>Most employees are talented, intelligent and dedicated. Yet many are so caught up in a maze of tools, notifications and messages that they struggle to concentrate on their work — and to perform to their true potential.</p>
<h2>Always on</h2>
<p>Industry research, including reports by Bersin by Deloitte, describes this worker as permanently “on”: hyper-connected and overloaded with information. Smartphones and mobile internet keep many people tethered to work long after office hours.</p>
<h2>The cost of constant distraction</h2>
<ul>
<li>Attention is fragmented, so deep work becomes rare.</li>
<li>Creativity and productivity decline.</li>
<li>Learning is impaired, because an overloaded mind can absorb only so much.</li>
<li>Working hours grow while work–life balance suffers.</li>
</ul>
<h2>What this means for learning</h2>
<p>HR and training leaders widely recognise how hard it is to help overwhelmed employees learn. Short, focused and well-designed learning — available on the devices people already use — is one way to respect their limited attention and make training stick.</p>`,
      ar: `
<p>تقابله في الممر مسرعًا من اجتماع إلى آخر، وتراه منحنيًا أمام شاشته يتنقّل بين نوافذ أكثر مما يستطيع أي شخص إدارته بارتياح.</p>
<p>معظم الموظفين موهوبون وأذكياء ومخلصون، لكن كثيرًا منهم عالقون في متاهة من الأدوات والإشعارات والرسائل، فيصعب عليهم التركيز في عملهم وإظهار قدراتهم الحقيقية.</p>
<h2>متّصل على الدوام</h2>
<p>تصف أبحاث في هذا المجال، منها تقارير Bersin by Deloitte، هذا الموظف بأنه في حالة «تشغيل» دائمة: متصل بشكل مفرط ومثقل بالمعلومات. وتُبقي الهواتف الذكية والإنترنت المحمول كثيرين مرتبطين بالعمل بعد انتهاء الدوام بوقت طويل.</p>
<h2>ثمن التشتّت المستمر</h2>
<ul>
<li>يتجزأ الانتباه فيندر العمل العميق المركّز.</li>
<li>يتراجع الإبداع والإنتاجية.</li>
<li>يضعف التعلّم، لأن العقل المثقل لا يستوعب إلا القليل.</li>
<li>تطول ساعات العمل ويختل التوازن بين العمل والحياة.</li>
</ul>
<h2>ماذا يعني ذلك للتعلّم؟</h2>
<p>يدرك قادة الموارد البشرية والتدريب صعوبة مساعدة الموظف المرهق على التعلّم. والتعلّم القصير المركّز وحسن التصميم، المتاح على الأجهزة التي يستخدمها الناس أصلًا، أحد السبل لاحترام انتباههم المحدود وترسيخ أثر التدريب.</p>`,
    },
  },
  {
    slug: 'instructional-design-strategies', file: 'article-instructional-design-strategies.html', category: 'design', date: '2022-02-23', minutes: 5, image: 'article-design',
    title: { en: '5 Instructional Design Strategies for Effective eLearning', ar: 'خمس استراتيجيات للتصميم التعليمي من أجل تعلّم إلكتروني فعّال' },
    excerpt: {
      en: 'Microlearning, personalisation, content curation, spaced learning and evaluation: five strategies that put the learner at the centre.',
      ar: 'التعلّم المصغّر، والتخصيص، وتنظيم المحتوى، والتعلّم المتباعد، والتقييم: خمس استراتيجيات تضع المتعلّم في المركز.',
    },
    body: {
      en: `
<p>Effective instructional design puts the learner at the centre. It focuses on high-quality, personalised, intuitive and enjoyable experiences rooted in real needs. Here are five strategies that make online programmes more effective.</p>
<h2>1. Microlearning</h2>
<p>Break learning into short, focused segments, each with one clear outcome. Chunking keeps cognitive load manageable and helps learners absorb, recall and retain. Aim for 5–7 minutes and one key takeaway per chunk; microlearning works especially well on mobile and as follow-up to formal training.</p>
<h2>2. Personalisation</h2>
<p>Tailor the course to each learner: let them choose formats (audio, video or text), adjust the level of interaction, and build learning paths from a short pre-assessment. Diagnose gaps before the course starts and show content that matches each learner’s needs.</p>
<h2>3. Content curation</h2>
<p>Identify the most relevant information for your audience, organise it into learning paths and add context — a title, a short explanation and tags — so learners understand why it matters.</p>
<h2>4. Spaced learning</h2>
<p>Revisit key ideas at intervals — days, weeks or months after the first session — instead of repeating them immediately. Short sessions with breaks in between strengthen long-term memory.</p>
<h2>5. Evaluate and improve</h2>
<p>Instructional design does not end at launch. Track progress, see where learners get stuck and ask for feedback through short surveys. Useful metrics include enrolment, engagement, progress per learner and returning learners.</p>`,
      ar: `
<p>يضع التصميم التعليمي الفعّال المتعلّمَ في المركز، ويركّز على تقديم تجارب عالية الجودة ومخصّصة وسهلة وممتعة تنطلق من احتياجات حقيقية. إليك خمس استراتيجيات تجعل البرامج الإلكترونية أكثر فاعلية.</p>
<h2>1. التعلّم المصغّر</h2>
<p>قسّم التعلّم إلى أجزاء قصيرة ومركّزة، لكل منها هدف واضح واحد. فالتجزئة تُبقي العبء المعرفي في حدود معقولة وتساعد على الاستيعاب والتذكّر. اجعل كل جزء بين 5 و7 دقائق مع فكرة رئيسية واحدة، وهو أسلوب مناسب جدًا للأجهزة المحمولة ولمتابعة التدريب الرسمي.</p>
<h2>2. التخصيص</h2>
<p>كيّف الدورة وفق كل متعلّم: اسمح له باختيار الصيغة (صوت أو فيديو أو نص)، وبضبط مستوى التفاعل، وابنِ مسارات تعلّم انطلاقًا من تقييم قبلي قصير. حدّد الفجوات قبل بدء الدورة واعرض المحتوى الذي يناسب احتياجاته.</p>
<h2>3. تنظيم المحتوى وانتقاؤه</h2>
<p>حدّد أكثر المعلومات صلة بجمهورك، ونظّمها في مسارات تعلّم، وأضف إليها سياقًا، كعنوان وشرح موجز ووسوم، ليفهم المتعلّم أهميتها.</p>
<h2>4. التعلّم المتباعد</h2>
<p>عُد إلى الأفكار الرئيسية على فترات، بعد أيام أو أسابيع أو أشهر من الجلسة الأولى، بدلًا من تكرارها مباشرة. فالجلسات القصيرة التي تتخللها فترات راحة تقوّي الذاكرة طويلة المدى.</p>
<h2>5. التقييم والتحسين</h2>
<p>لا ينتهي التصميم التعليمي عند الإطلاق. تابع التقدّم، واكتشف المواضع التي يتعثّر فيها المتعلّمون، واطلب آراءهم عبر استبانات قصيرة. ومن المؤشرات المفيدة: التسجيل، والتفاعل، وتقدّم كل متعلّم، والمتعلّمون العائدون.</p>`,
    },
  },
];
