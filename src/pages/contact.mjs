import { icon, brandIcon } from '../../components/icons.mjs';
import { pageHero, sectionHeading, provisional, btn, newTab, pixels } from '../../components/ui.mjs';
import { contact } from '../data/site.mjs';

export const file = 'contact.html';
export const preloadImage = 'contact-desk';

export const meta = (c) => ({
  title: c.t('Contact Us', 'اتصل بنا'),
  description: c.t('Contact EMicroLearn: email, phone and address, an enquiry form for demos, partnerships and services, and answers to frequently asked questions.', 'تواصل مع إيمايكرو ليرن: البريد الإلكتروني والهاتف والعنوان، ونموذج للاستفسار عن العروض التجريبية والشراكات والخدمات، وإجابات عن الأسئلة الشائعة.'),
});

export function render(c) {
  const subjects = [
    ['general', c.t('General enquiry', 'استفسار عام')],
    ['demo', c.t('Request a demo', 'طلب عرض تجريبي')],
    ['partnership', c.t('Partnership', 'شراكة')],
    ['books', c.t('Interactive books (IBOOK)', 'الكتب التفاعلية IBOOK')],
    ['languages', c.t('Language learning', 'تعلّم اللغات')],
    ['live-lessons', c.t('Live virtual lessons', 'الدروس الافتراضية المباشرة')],
    ['library', c.t('Digital library', 'المكتبة الإلكترونية')],
    ['games', c.t('Educational games', 'الألعاب التعليمية')],
    ['strategies', c.t('Education strategies', 'استراتيجيات التعليم')],
  ];
  const faqs = [
    [c.t('What services does EMicroLearn offer?', 'ما الخدمات التي تقدّمها إيمايكرو ليرن؟'), c.t('We offer interactive books (IBOOK), language learning, live virtual lessons, a digital library, educational games and support with education strategies. See the <a class="font-semibold text-brand-blue underline" href="services.html">services page</a> for details.', 'نقدّم الكتب التفاعلية IBOOK، وتعلّم اللغات، والدروس الافتراضية المباشرة، والمكتبة الإلكترونية، والألعاب التعليمية، والدعم في استراتيجيات التعليم. اطّلع على <a class="font-semibold text-brand-blue underline" href="services.html">صفحة الخدمات</a> للتفاصيل.')],
    [c.t('Can you convert our existing textbooks into interactive books?', 'هل يمكنكم تحويل كتبنا المدرسية الحالية إلى كتب تفاعلية؟'), c.t('Yes. However large or small your learning or training content is, our experts can help convert it into interactive online learning — from a single module to an entire curriculum.', 'نعم. مهما كان حجم المحتوى التعليمي أو التدريبي، يستطيع خبراؤنا مساعدتكم على تحويله إلى تعلّم تفاعلي عبر الإنترنت، من وحدة واحدة إلى منهج كامل.')],
    [c.t('Which languages do you support?', 'ما اللغات التي تدعمونها؟'), c.t('English, Arabic, German, French and Spanish are some of the languages we support.', 'الإنجليزية والعربية والألمانية والفرنسية والإسبانية من بين اللغات التي ندعمها.')],
    [c.t('Do you work with schools and institutions in other countries?', 'هل تعملون مع مدارس ومؤسسات في دول أخرى؟'), c.t('Yes. EMicroLearn works internationally and can support you wherever you are.', 'نعم. تعمل إيمايكرو ليرن على المستوى الدولي ويمكنها دعمكم أينما كنتم.')],
    [c.t('How can I request a demo or discuss a partnership?', 'كيف أطلب عرضًا تجريبيًا أو أناقش شراكة؟'), c.t(`Choose “Request a demo” or “Partnership” as the subject below, or email us at <a class="font-semibold text-brand-blue underline" href="mailto:${contact.email}">${contact.email}</a>.`, `اختر «طلب عرض تجريبي» أو «شراكة» موضوعًا في النموذج أدناه، أو راسلنا على <a class="font-semibold text-brand-blue underline" href="mailto:${contact.email}" dir="ltr">${contact.email}</a>.`)],
  ];
  const card = (ic, tone, title, body) => `<li class="card flex h-full items-start gap-4 p-5">${`<span class="icon-tile icon-${tone}">${ic}</span>`}<div class="min-w-0"><h2 class="text-base font-bold">${title}</h2><div class="mt-1 break-words text-[0.95rem] text-slate-600">${body}</div></div></li>`;

  return `
${pageHero(c, {
    crumbs: [{ label: c.t('Contact us', 'اتصل بنا') }],
    pill: c.t('We’re here to help', 'نحن هنا لمساعدتك'), pillIcon: 'message-circle',
    title: c.t('Get in touch with <span class="text-gradient">EMicroLearn</span>', 'تواصل مع <span class="text-gradient">إيمايكرو ليرن</span>'),
    text: c.t('Have a question, need support or want to explore a partnership? We’d love to hear from you.', 'لديك سؤال، أو تحتاج إلى دعم، أو ترغب في استكشاف شراكة؟ يسعدنا أن نسمع منك.'),
    actions: `${btn('#contact-form', c.t('Send an enquiry', 'أرسل استفسارًا'))}${btn('services.html', c.t('Explore our services', 'استكشف خدماتنا'), 'btn-outline', { iconName: '' })}`,
    image: 'contact-desk',
  })}

<section class="section-tight" aria-label="${c.t('Contact details', 'بيانات التواصل')}">
  <div class="container">
    <ul class="grid gap-5 sm:grid-cols-2 xl:grid-cols-[1.1fr_1fr_1fr_1.15fr]">
      ${card(icon('mail', 'h-6 w-6'), 'pink', c.t('Email us', 'راسلنا'), `<a href="mailto:${contact.email}" class="font-semibold text-brand-blue hover:underline" dir="ltr">${contact.email}</a>`)}
      ${card(icon('phone', 'h-6 w-6'), 'blue', c.t('Call us', 'اتصل بنا'), `<a href="tel:${contact.phone.tel}" class="font-semibold text-brand-blue hover:underline" dir="ltr">${contact.phone.display}</a>`)}
      ${card(brandIcon('whatsapp', 'h-6 w-6'), 'cyan', c.t('Mobile & WhatsApp', 'الجوال وواتساب'), `<a href="tel:${contact.mobile.tel}" class="font-semibold text-brand-blue hover:underline" dir="ltr">${contact.mobile.display}</a><br><a href="${contact.mobile.whatsapp}" target="_blank" rel="noopener noreferrer" class="text-sm font-semibold text-brand-pink-700 hover:underline">${c.t('Chat on WhatsApp', 'محادثة عبر واتساب')}<span class="sr-only">${newTab(c)}</span></a>`)}
      ${card(icon('map-pin', 'h-6 w-6'), 'navy', c.t('Our office', 'مكتبنا'), `<address class="not-italic">${contact.address[c.lang].map((l, i) => (i === 1 || i === 2 ? `<span dir="ltr">${l}</span>` : l)).join('<br>')}</address>`)}
    </ul>
    <div class="mt-5">${provisional(c, c.t('Contact details are as published on the current emicrolearn.com website and must be confirmed before launch. Office hours are not listed until approved.', 'بيانات التواصل كما هي منشورة في موقع emicrolearn.com الحالي ويجب تأكيدها قبل الإطلاق، ولن تُذكر ساعات العمل حتى تُعتمد.'))}</div>
  </div>
</section>

<section id="contact-form" class="section pt-6" aria-labelledby="form-title">
  <div class="container grid gap-8 lg:grid-cols-[1.25fr_1fr]">
    <div class="card relative p-6 sm:p-8">
      ${pixels('top-6 end-6 hidden h-10 w-14 sm:block', 1)}
      <h2 id="form-title" class="text-2xl font-extrabold">${c.t('Send us a message', 'أرسل لنا رسالة')}</h2>
      <p class="mt-2 text-slate-600">${c.t('Fields marked with * are required.', 'الحقول المميّزة بعلامة * إلزامية.')}</p>
      <div class="notice-info mt-5">${icon('info', 'mt-0.5 h-5 w-5 shrink-0 text-brand-blue')}<span>${c.t('Online sending is not connected yet in this preview. After checking your details, we will help you send the message from your own email app — nothing is sent from this page.', 'الإرسال عبر الإنترنت غير مفعّل بعد في نسخة المعاينة هذه. بعد التحقق من بياناتك سنساعدك على إرسال الرسالة من تطبيق البريد لديك، ولن يُرسل أي شيء من هذه الصفحة.')}</span></div>

      <div class="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-red-800" role="alert" tabindex="-1" hidden data-form-summary>
        <p class="flex items-center gap-2 font-bold">${icon('circle-alert', 'h-5 w-5')}${c.t('Please correct the following:', 'يرجى تصحيح ما يلي:')}</p>
        <ul class="mt-2 list-disc space-y-1 ps-6 text-sm" data-form-summary-list></ul>
      </div>

      <form class="mt-6 grid gap-5 sm:grid-cols-2" novalidate data-contact-form data-email="${contact.email}"
        data-msg-required="${c.t('This field is required.', 'هذا الحقل مطلوب.')}"
        data-msg-name="${c.t('Please enter your full name (at least 2 characters).', 'يرجى إدخال الاسم الكامل (حرفان على الأقل).')}"
        data-msg-email="${c.t('Please enter a valid email address, e.g. name@example.com.', 'يرجى إدخال بريد إلكتروني صحيح، مثل name@example.com.')}"
        data-msg-phone="${c.t('Please enter a valid phone number (digits, spaces, + or -).', 'يرجى إدخال رقم هاتف صحيح (أرقام أو مسافات أو + أو -).')}"
        data-msg-subject="${c.t('Please choose a subject.', 'يرجى اختيار موضوع الرسالة.')}"
        data-msg-message="${c.t('Please write a message of at least 20 characters.', 'يرجى كتابة رسالة لا تقل عن 20 حرفًا.')}"
        data-msg-consent="${c.t('Please confirm you agree to be contacted.', 'يرجى تأكيد موافقتك على التواصل معك.')}">
        <div>
          <label for="cf-name" class="field-label">${c.t('Full name', 'الاسم الكامل')} <span class="req" aria-hidden="true">*</span></label>
          <input id="cf-name" name="name" type="text" class="field" autocomplete="name" required minlength="2" aria-describedby="cf-name-error">
          <p id="cf-name-error" class="field-error" hidden></p>
        </div>
        <div>
          <label for="cf-email" class="field-label">${c.t('Email address', 'البريد الإلكتروني')} <span class="req" aria-hidden="true">*</span></label>
          <input id="cf-email" name="email" type="email" class="field rtl:text-right" dir="ltr" autocomplete="email" inputmode="email" required aria-describedby="cf-email-error">
          <p id="cf-email-error" class="field-error" hidden></p>
        </div>
        <div>
          <label for="cf-phone" class="field-label">${c.t('Phone number', 'رقم الهاتف')} <span class="font-normal text-slate-600">${c.t('(optional)', '(اختياري)')}</span></label>
          <input id="cf-phone" name="phone" type="tel" class="field rtl:text-right" dir="ltr" autocomplete="tel" inputmode="tel" aria-describedby="cf-phone-error">
          <p id="cf-phone-error" class="field-error" hidden></p>
        </div>
        <div>
          <label for="cf-subject" class="field-label">${c.t('Subject', 'الموضوع')} <span class="req" aria-hidden="true">*</span></label>
          <select id="cf-subject" name="subject" class="field" required aria-describedby="cf-subject-error">
            <option value="">${c.t('Choose a subject…', 'اختر الموضوع…')}</option>
            ${subjects.map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}
          </select>
          <p id="cf-subject-error" class="field-error" hidden></p>
        </div>
        <div class="sm:col-span-2">
          <label for="cf-message" class="field-label">${c.t('Your message', 'رسالتك')} <span class="req" aria-hidden="true">*</span></label>
          <textarea id="cf-message" name="message" rows="6" class="field resize-y" required minlength="20" aria-describedby="cf-message-hint cf-message-error"></textarea>
          <p id="cf-message-hint" class="mt-1.5 text-sm text-slate-600">${c.t('At least 20 characters.', '20 حرفًا على الأقل.')}</p>
          <p id="cf-message-error" class="field-error" hidden></p>
        </div>
        <div class="sm:col-span-2">
          <div class="flex items-start gap-3">
            <input id="cf-consent" name="consent" type="checkbox" class="mt-1 h-5 w-5 shrink-0 rounded border-slate-400 text-brand-blue focus:ring-brand-blue" required aria-describedby="cf-consent-error">
            <label for="cf-consent" class="text-[0.95rem] text-slate-700">${c.t('I agree that EMicroLearn may contact me about this enquiry.', 'أوافق على أن تتواصل معي إيمايكرو ليرن بخصوص هذا الاستفسار.')} <span class="req" aria-hidden="true">*</span></label>
          </div>
          <p id="cf-consent-error" class="field-error" hidden></p>
        </div>
        <div class="flex flex-wrap items-center gap-4 sm:col-span-2">
          <button type="submit" class="btn-primary">${c.t('Check & prepare message', 'تحقّق وجهّز الرسالة')}${icon('send', 'h-4 w-4 flip-rtl')}</button>
        </div>
      </form>

      <div class="mt-6 rounded-2xl border border-amber-300 bg-amber-50 p-5 text-amber-950" role="status" tabindex="-1" hidden data-form-result>
        <p class="flex items-center gap-2 font-bold">${icon('circle-alert', 'h-5 w-5')}${c.t('Your message has not been sent yet', 'لم تُرسل رسالتك بعد')}</p>
        <p class="mt-2 text-sm leading-relaxed">${c.t('Online form submission is not available in this preview. Your details look complete — use the button below to open your email app with the message ready to send, or email us directly.', 'إرسال النموذج عبر الإنترنت غير متاح في نسخة المعاينة. بياناتك مكتملة، استخدم الزر أدناه لفتح تطبيق البريد والرسالة جاهزة للإرسال، أو راسلنا مباشرة.')}</p>
        <div class="mt-4 flex flex-wrap gap-3">
          <a href="mailto:${contact.email}" class="btn-blue btn-sm" data-mailto>${icon('mail', 'h-4 w-4')}${c.t('Open in my email app', 'افتح في تطبيق البريد')}</a>
          <button type="button" class="btn-outline btn-sm" data-copy-message>${icon('copy', 'h-4 w-4')}<span data-copy-message-label>${c.t('Copy message text', 'نسخ نص الرسالة')}</span></button>
        </div>
      </div>
    </div>

    <div class="space-y-6">
      <div class="card overflow-hidden">
        <div class="relative flex aspect-[16/10] flex-col items-center justify-center gap-3 bg-[linear-gradient(135deg,#e8f5fb_0%,#f4f8fc_50%,#fde8f3_100%)] p-6 text-center">
          <svg class="absolute inset-0 h-full w-full opacity-40" aria-hidden="true" focusable="false"><defs><pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="#0076A8" stroke-opacity=".18"/></pattern></defs><rect width="100%" height="100%" fill="url(#grid)"/></svg>
          <span class="relative inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand-pink-600 text-white shadow-lift">${icon('map-pin', 'h-7 w-7')}</span>
          <p class="relative font-bold text-brand-navy">${c.t('EMicroLearn — UK Headquarters', 'إيمايكرو ليرن — المقر الرئيسي في المملكة المتحدة')}</p>
          <p class="relative text-sm text-slate-600" dir="ltr">Wellsprings, Howell Croft S, Bolton, BL1 1SB</p>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-3 p-5">
          <p class="text-sm text-slate-600">${c.t('An interactive map will be embedded once approved.', 'ستُضاف خريطة تفاعلية بعد الاعتماد.')}</p>
          <a href="${contact.mapsUrl}" target="_blank" rel="noopener noreferrer" class="link-arrow">${c.t('Open in Google Maps', 'افتح في خرائط Google')}<span class="sr-only">${newTab(c)}</span>${icon('external-link', 'h-4 w-4')}</a>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section bg-brand-soft" aria-labelledby="faq-title">
  <div class="container grid gap-10 lg:grid-cols-[1fr_1.6fr]">
    <div>
      ${sectionHeading(c, { id: 'faq-title', eyebrow: c.t('FAQ', 'الأسئلة الشائعة'), title: c.t('Frequently asked questions', 'الأسئلة الشائعة'), text: c.t('Quick answers to common questions.', 'إجابات سريعة عن أكثر الأسئلة تكرارًا.'), center: false })}
    </div>
    <div class="space-y-3" data-accordion>
      ${faqs.map(([q, a], i) => `<div class="card overflow-hidden">
        <h3 class="text-base">
          <button type="button" id="faq-btn-${i}" class="flex w-full items-center justify-between gap-4 p-5 text-start text-[1.02rem] font-bold text-brand-navy transition hover:text-brand-blue" aria-expanded="${i === 0}" aria-controls="faq-panel-${i}" data-accordion-trigger>
            <span>${q}</span>
            <span class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-blue"><span data-icon-plus ${i === 0 ? 'hidden' : ''}>${icon('plus', 'h-5 w-5')}</span><span data-icon-minus ${i === 0 ? '' : 'hidden'}>${icon('minus', 'h-5 w-5')}</span></span>
          </button>
        </h3>
        <div id="faq-panel-${i}" role="region" aria-labelledby="faq-btn-${i}" class="px-5 pb-5 leading-relaxed text-slate-600" ${i === 0 ? '' : 'hidden'}>${a}</div>
      </div>`).join('')}
      <p class="pt-2 text-sm text-slate-600">${c.t('FAQ answers are based on the current website content and are pending approval.', 'الإجابات مبنية على محتوى الموقع الحالي وبانتظار الاعتماد.')}</p>
    </div>
  </div>
</section>`;
}
