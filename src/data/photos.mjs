/**
 * Photo manifest — every photo used on the site.
 * Source: Unsplash (https://unsplash.com/license) via images.unsplash.com.
 * These are TEMPORARY stock images: they do not show EMicroLearn staff,
 * students, offices or events. Replace with approved photography before launch.
 */
const W = [480, 800, 1200];
const R = 1.5; // 3:2

export const photos = [
  { name: 'hero-learner', id: '1610484826967-09c5720778c7', en: 'A young learner wearing headphones takes part in an online lesson on a laptop', ar: 'متعلم صغير يرتدي سماعات ويشارك في درس عبر الإنترنت على حاسوب محمول' },
  { name: 'welcome-books', id: '1503676260728-1c00da094a0b', en: 'Stacked books, an apple, coloured pencils and alphabet blocks on a desk', ar: 'كتب مرتبة وتفاحة وأقلام ملونة ومكعبات حروف على مكتب' },
  { name: 'students-laptops', id: '1522202176988-66273c2fd55f', en: 'Students working together on laptops around a table', ar: 'طلاب يعملون معًا على حواسيب محمولة حول طاولة' },
  { name: 'team-collaboration', id: '1543269865-cbf427effbad', en: 'A small team collaborating and smiling around a tablet', ar: 'فريق صغير يتعاون ويتبادل الأفكار حول جهاز لوحي' },
  { name: 'services-classroom', id: '1571260899304-425eee4c7efc', en: 'Secondary students studying in a bright classroom', ar: 'طلاب في المرحلة الثانوية يدرسون في صف دراسي مضيء' },
  { name: 'ibook-tablet', id: '1596496050827-8299e0220de1', en: 'A learner using a stylus on a tablet screen', ar: 'متعلم يستخدم قلمًا رقميًا على شاشة جهاز لوحي' },
  { name: 'ibook-open-book', id: '1456513080510-7bf3a84b82f8', en: 'An open book on a library table', ar: 'كتاب مفتوح على طاولة في مكتبة' },
  { name: 'language-words', id: '1555431189-0fabf2667795', en: 'Wooden letter tiles spelling "choose your words"', ar: 'قطع حروف خشبية تشكّل عبارة باللغة الإنجليزية' },
  { name: 'language-map', id: '1526778548025-fa2f459cd5c1', en: 'A wooden world map on a wall', ar: 'خريطة خشبية للعالم معلّقة على جدار' },
  { name: 'live-video-call', id: '1588196749597-9ff075ee6b5b', en: 'A laptop showing a video lesson with many participants', ar: 'حاسوب محمول يعرض درسًا مرئيًا بمشاركة عدد من المتعلمين' },
  { name: 'live-join-online', id: '1588702547923-7093a6c3ba33', en: 'A laptop on a desk ready for an online session', ar: 'حاسوب محمول على مكتب جاهز لجلسة عبر الإنترنت' },
  { name: 'library-hall', id: '1481627834876-b7833e8f5570', en: 'Long wooden library shelves filled with books', ar: 'رفوف مكتبة خشبية طويلة مليئة بالكتب' },
  { name: 'library-aisle', id: '1498243691581-b145c3f54a5a', en: 'A bright library aisle between bookshelves', ar: 'ممر مضيء بين رفوف الكتب في مكتبة' },
  { name: 'library-shelves', id: '1544640808-32ca72ac7f37', en: 'Colourful books arranged on library shelves', ar: 'كتب ملونة مرتبة على رفوف مكتبة' },
  { name: 'games-letter-dice', id: '1611996575749-79a3a250f948', en: 'Colourful letter dice spelling the word game', ar: 'مكعبات حروف ملونة تشكّل كلمة لعبة' },
  { name: 'games-chess', id: '1529699211952-734e80c4d42b', en: 'Wooden chess pieces on a chessboard', ar: 'قطع شطرنج خشبية على رقعة الشطرنج' },
  { name: 'games-controller', id: '1612287230202-1ff1d85d1bdf', en: 'A game controller lit in cyan and purple', ar: 'وحدة تحكم ألعاب بإضاءة سماوية وبنفسجية' },
  { name: 'strategies-classroom', id: '1577896851231-70ef18881754', en: 'A teacher leading a lesson while pupils raise their hands', ar: 'معلمة تقود درسًا بينما يرفع التلاميذ أيديهم' },
  { name: 'strategies-workshop', id: '1552664730-d307ca884978', en: 'Educators planning together with sticky notes on a wall', ar: 'تربويون يخططون معًا باستخدام ملاحظات لاصقة على الجدار' },
  { name: 'kids-hands-up', id: '1588075592446-265fd1e6e76f', en: 'Young pupils sitting on the floor raising their hands', ar: 'تلاميذ صغار يجلسون على الأرض ويرفعون أيديهم' },
  { name: 'kids-drawing', id: '1588072432836-e10032774350', en: 'Children drawing and writing at a classroom table', ar: 'أطفال يرسمون ويكتبون على طاولة في الصف' },
  { name: 'classroom-teacher', id: '1509062522246-3755977927d7', en: 'A teacher speaking to a class of students', ar: 'معلم يتحدث إلى طلاب الصف' },
  { name: 'student-writing', id: '1529390079861-591de354faf5', en: 'A student concentrating while writing in a notebook', ar: 'طالب يكتب في دفتره بتركيز' },
  { name: 'kids-group', id: '1497486751825-1233686d5d80', en: 'A group of smiling children outdoors', ar: 'مجموعة من الأطفال المبتسمين في الهواء الطلق' },
  { name: 'classroom-pupils', id: '1567057419565-4349c49d8a04', en: 'Pupils seated at desks in a busy classroom', ar: 'تلاميذ يجلسون على مقاعدهم في صف دراسي' },
  { name: 'graduation', id: '1541339907198-e08756dedf3f', en: 'Graduates throwing their caps into the air', ar: 'خريجون يرمون قبعاتهم في الهواء' },
  { name: 'student-library-laptop', id: '1584697964358-3e14ca57658b', en: 'A student celebrating in front of a laptop in a home library', ar: 'طالبة تحتفل أمام حاسوبها المحمول في مكتبة منزلية' },
  { name: 'article-overwhelmed', id: '1513258496099-48168024aec0', en: 'A thoughtful professional with headphones in front of a laptop', ar: 'موظف يفكر بعمق وهو يرتدي سماعات أمام حاسوبه' },
  { name: 'article-analytics', id: '1519389950473-47ba0277781c', en: 'A team working on laptops viewed from above', ar: 'فريق يعمل على حواسيب محمولة من منظور علوي' },
  { name: 'article-design', id: '1516321318423-f06f85e504b3', en: 'A person pointing at a laptop screen while explaining', ar: 'شخص يشير إلى شاشة حاسوب أثناء الشرح' },
  { name: 'contact-desk', id: '1501504905252-473c47e087f8', en: 'A tidy desk with a laptop, notebook and coffee', ar: 'مكتب مرتب عليه حاسوب محمول ودفتر وفنجان قهوة' },
  { name: 'partners-meeting', id: '1600880292203-757bb62b4baf', en: 'Two colleagues celebrating a successful collaboration', ar: 'زميلان يحتفلان بنجاح تعاون مشترك' },
  { name: 'student-smiling', id: '1596495578065-6e0763fa1178', en: 'A smiling student studying at a desk', ar: 'طالبة مبتسمة تدرس على مكتبها' },
  { name: 'science-lab', id: '1532094349884-543bc11b234d', en: 'Laboratory glassware on a white bench', ar: 'أدوات مخبرية زجاجية على طاولة بيضاء' },
  { name: 'math-board', id: '1509228468518-180dd4864904', en: 'Handwritten maths equations', ar: 'معادلات رياضية مكتوبة بخط اليد' },
  { name: 'physics-board', id: '1636466497217-26a8cbeaf0aa', en: 'Physics formulas written on a green chalkboard', ar: 'معادلات فيزيائية مكتوبة على سبورة خضراء' },
  { name: 'crayons', id: '1453749024858-4bca89bd9edc', en: 'A pot of colourful crayons', ar: 'علبة أقلام تلوين ملونة' },
].map((p) => ({ widths: W, ratio: R, ...p }));

export const photoMap = Object.fromEntries(photos.map((p) => [p.name, p]));
