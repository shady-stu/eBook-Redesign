/*!
 * EMicroLearn — site interactions (vanilla JS, no dependencies).
 * Modules: header, mobile menu, dropdowns, filters + pagination, lightbox,
 * accordion, contact form validation, newsletter notice, share/copy, language memory.
 */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var isRTL = root.dir === 'rtl';
  var lang = root.lang === 'ar' ? 'ar' : 'en';
  var $ = function (sel, ctx) { return (ctx || doc).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var STR = {
    en: {
      nlInvalid: 'Please enter a valid email address.',
      nlUnavailable: 'Newsletter sign-up isn’t connected yet — your email was not submitted or stored.',
      copied: 'Copied',
      copyFailed: 'Copy failed',
      mailSubject: 'EMicroLearn website enquiry',
      mailLabels: { name: 'Name', email: 'Email', phone: 'Phone', subject: 'Subject', message: 'Message' }
    },
    ar: {
      nlInvalid: 'يرجى إدخال بريد إلكتروني صحيح.',
      nlUnavailable: 'الاشتراك في النشرة البريدية غير مفعّل بعد، ولم يُرسل بريدك الإلكتروني أو يُحفظ.',
      copied: 'تم النسخ',
      copyFailed: 'تعذّر النسخ',
      mailSubject: 'استفسار من موقع إيمايكرو ليرن',
      mailLabels: { name: 'الاسم', email: 'البريد الإلكتروني', phone: 'الهاتف', subject: 'الموضوع', message: 'الرسالة' }
    }
  }[lang];

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = doc.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      doc.body.appendChild(ta); ta.select();
      try { doc.execCommand('copy') ? resolve() : reject(new Error('copy')); } catch (e) { reject(e); }
      doc.body.removeChild(ta);
    });
  }

  /* ---------- Header shadow ---------- */
  var header = $('[data-header]');
  if (header) {
    var onScroll = function () {
      var s = window.scrollY > 8;
      header.classList.toggle('shadow-card', s);
      header.classList.toggle('border-slate-200', s);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Language switch: remember choice & keep query string ---------- */
  $$('[data-lang-switch]').forEach(function (a) {
    if (location.search) a.href = a.getAttribute('href') + location.search;
    a.addEventListener('click', function () {
      try { localStorage.setItem('eml-lang', a.getAttribute('hreflang')); } catch (e) { /* ignore */ }
    });
  });

  /* ---------- Mobile menu ---------- */
  var toggle = $('[data-menu-toggle]');
  var menu = $('[data-mobile-menu]');
  if (toggle && menu) {
    var setMenu = function (open, returnFocus) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? toggle.dataset.labelClose : toggle.dataset.labelOpen);
      $('[data-icon-open]', toggle).hidden = open;
      $('[data-icon-close]', toggle).hidden = !open;
      menu.hidden = !open;
      root.classList.toggle('overflow-hidden', open);
      if (!open && returnFocus) toggle.focus();
    };
    toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
    menu.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false, true); });
    toggle.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false, true); });
    $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    window.addEventListener('resize', function () { if (window.innerWidth >= 1024 && !menu.hidden) setMenu(false); });
  }
  $$('[data-submenu-trigger]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      doc.getElementById(btn.getAttribute('aria-controls')).hidden = !open;
      $('svg', btn).style.transform = open ? 'rotate(180deg)' : '';
    });
    if (btn.getAttribute('aria-expanded') === 'true') $('svg', btn).style.transform = 'rotate(180deg)';
  });

  /* ---------- Desktop dropdowns ---------- */
  $$('[data-dropdown]').forEach(function (dd) {
    var trigger = $('[data-dropdown-trigger]', dd);
    var panel = $('.dropdown-panel', dd);
    var links = $$('a', dd);
    var timer;
    var set = function (open) {
      if (panel.hidden === !open) return;
      panel.hidden = !open;
      dd.dataset.open = String(open);
      trigger.setAttribute('aria-expanded', String(open));
      $('svg', trigger).style.transform = open ? 'rotate(180deg)' : '';
    };
    trigger.addEventListener('click', function () { set(trigger.getAttribute('aria-expanded') !== 'true'); });
    trigger.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); e.stopPropagation(); set(true); links[0].focus(); }
    });
    dd.addEventListener('keydown', function (e) {
      var i = links.indexOf(doc.activeElement);
      if (e.key === 'Escape') { set(false); trigger.focus(); }
      else if (e.key === 'ArrowDown' && i > -1) { e.preventDefault(); links[(i + 1) % links.length].focus(); }
      else if (e.key === 'ArrowUp' && i > -1) { e.preventDefault(); (i === 0 ? trigger : links[i - 1]).focus(); }
      else if (e.key === 'Home' && i > -1) { e.preventDefault(); links[0].focus(); }
      else if (e.key === 'End' && i > -1) { e.preventDefault(); links[links.length - 1].focus(); }
    });
    dd.addEventListener('focusout', function (e) { if (!dd.contains(e.relatedTarget)) set(false); });
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      dd.addEventListener('mouseenter', function () { clearTimeout(timer); set(true); });
      dd.addEventListener('mouseleave', function () { timer = setTimeout(function () { set(false); }, 160); });
    }
    doc.addEventListener('click', function (e) { if (!dd.contains(e.target)) set(false); });
  });

  /* ---------- Filters, search, empty state & pagination ---------- */
  function normalize(s) {
    return String(s || '').toLowerCase()
      .replace(/[\u064B-\u065F\u0670\u0640]/g, '') // Arabic diacritics & tatweel
      .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '') // Latin accents
      .trim();
  }

  $$('[data-filter]').forEach(function (box) {
    var items = $$('[data-filter-item]', box);
    var list = $('[data-filter-list]', box);
    var search = $('[data-filter-search]', box);
    var form = $('[data-filter-form]', box);
    var chips = $$('[data-filter-cat]', box);
    var countEl = $('[data-filter-count]', box);
    var empty = $('[data-filter-empty]', box);
    var pager = $('[data-filter-pagination]', box);
    var state = { cat: 'all', q: '', page: 1 };
    var timer;
    items.forEach(function (it) { it._search = normalize(it.dataset.search); });

    function renderPager(pages) {
      if (!pager) return;
      pager.hidden = pages <= 1;
      if (pages <= 1) { pager.innerHTML = ''; return; }
      var d = box.dataset;
      var chev = function (dir) {
        var path = dir === 'prev' ? 'm15 18-6-6 6-6' : 'm9 18 6-6-6-6';
        return '<svg class="h-5 w-5 flip-rtl" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' + path + '"/></svg>';
      };
      var html = '<ul class="flex flex-wrap items-center gap-2">';
      html += '<li><button type="button" class="chip" data-page="' + (state.page - 1) + '"' + (state.page === 1 ? ' disabled aria-disabled="true"' : '') + '>' + chev('prev') + '<span>' + d.labelPrev + '</span></button></li>';
      for (var n = 1; n <= pages; n++) {
        html += '<li><button type="button" class="chip min-w-[40px] justify-center" data-page="' + n + '" aria-label="' + d.labelPage.replace('{n}', n) + '"' + (n === state.page ? ' aria-current="page" aria-pressed="true"' : '') + '>' + n + '</button></li>';
      }
      html += '<li><button type="button" class="chip" data-page="' + (state.page + 1) + '"' + (state.page === pages ? ' disabled aria-disabled="true"' : '') + '><span>' + d.labelNext + '</span>' + chev('next') + '</button></li></ul>';
      pager.innerHTML = html;
    }

    function render(fromPager) {
      var terms = normalize(state.q).split(/\s+/).filter(Boolean);
      var matches = items.filter(function (it) {
        return (state.cat === 'all' || it.dataset.category === state.cat) &&
          terms.every(function (t) { return it._search.indexOf(t) > -1; });
      });
      var size = parseInt(box.dataset.pageSize, 10) || 0;
      var pages = size ? Math.max(1, Math.ceil(matches.length / size)) : 1;
      state.page = Math.min(Math.max(1, state.page), pages);
      var visible = size ? matches.slice((state.page - 1) * size, state.page * size) : matches;
      items.forEach(function (it) { it.hidden = visible.indexOf(it) === -1; });
      if (list) list.hidden = matches.length === 0;
      if (empty) empty.hidden = matches.length > 0;
      if (countEl) countEl.textContent = (box.dataset.countTemplate || '{shown}/{total}').replace('{shown}', matches.length).replace('{total}', items.length);
      renderPager(pages);
      if (fromPager) {
        box.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        var first = visible[0] && $('a, button', visible[0]);
        if (first) first.focus({ preventScroll: true });
      }
      box.dispatchEvent(new CustomEvent('filter:change'));
    }

    if (form) form.addEventListener('submit', function (e) { e.preventDefault(); state.q = search.value; state.page = 1; render(); });
    if (search) search.addEventListener('input', function () {
      clearTimeout(timer);
      timer = setTimeout(function () { state.q = search.value; state.page = 1; render(); }, 180);
    });
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        state.cat = chip.dataset.filterCat; state.page = 1;
        chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
        render();
      });
    });
    $$('[data-filter-reset]', box).forEach(function (btn) {
      btn.addEventListener('click', function () {
        state = { cat: 'all', q: '', page: 1 };
        if (search) search.value = '';
        chips.forEach(function (c, i) { c.setAttribute('aria-pressed', String(i === 0)); });
        render();
        (search || chips[0]).focus();
      });
    });
    if (pager) pager.addEventListener('click', function (e) {
      var b = e.target.closest('[data-page]');
      if (!b || b.disabled) return;
      state.page = parseInt(b.dataset.page, 10);
      render(true);
    });
    box._filterRender = render; // exposed for automated tests
    render();
  });

  /* ---------- Lightbox (gallery) ---------- */
  var lb = $('[data-lightbox]');
  var group = $('[data-lightbox-group]');
  if (lb && group) {
    var lbImg = $('[data-lightbox-img]', lb);
    var lbCap = $('[data-lightbox-caption]', lb);
    var lbCat = $('[data-lightbox-cat]', lb);
    var lbCount = $('[data-lightbox-counter]', lb);
    var btnClose = $('[data-lightbox-close]', lb);
    var btnPrev = $('[data-lightbox-prev]', lb);
    var btnNext = $('[data-lightbox-next]', lb);
    var current = 0, lastFocus = null, touchX = null;
    var visibleItems = function () {
      return $$('[data-lightbox-item]', group).filter(function (b) { var li = b.closest('[data-filter-item]'); return !li || !li.hidden; });
    };
    var show = function (i) {
      var list = visibleItems();
      if (!list.length) return;
      current = (i + list.length) % list.length;
      var b = list[current];
      lbImg.src = b.dataset.src;
      lbImg.alt = b.dataset.caption;
      lbCap.textContent = b.dataset.caption;
      lbCat.textContent = b.dataset.categoryLabel || '';
      lbCount.textContent = lb.dataset.labelCounter.replace('{i}', current + 1).replace('{n}', list.length);
      var single = list.length < 2;
      btnPrev.hidden = single; btnNext.hidden = single;
    };
    var open = function (i) {
      lastFocus = doc.activeElement;
      show(i);
      lb.hidden = false;
      root.classList.add('overflow-hidden');
      btnClose.focus();
    };
    var close = function () {
      lb.hidden = true;
      lbImg.removeAttribute('src');
      root.classList.remove('overflow-hidden');
      if (lastFocus) lastFocus.focus();
    };
    group.addEventListener('click', function (e) {
      var b = e.target.closest('[data-lightbox-item]');
      if (b) open(visibleItems().indexOf(b));
    });
    btnClose.addEventListener('click', close);
    btnPrev.addEventListener('click', function () { show(current - 1); });
    btnNext.addEventListener('click', function () { show(current + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    lb.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); show(current + (isRTL ? -1 : 1)); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); show(current + (isRTL ? 1 : -1)); }
      else if (e.key === 'Tab') {
        var f = [btnClose, btnPrev, btnNext].filter(function (x) { return !x.hidden; });
        var idx = f.indexOf(doc.activeElement);
        if (e.shiftKey && idx <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && idx === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
    });
    lb.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 50) show(current + ((dx < 0) !== isRTL ? 1 : -1));
      touchX = null;
    });
  }

  /* ---------- Accordion (FAQ) ---------- */
  $$('[data-accordion-trigger]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      doc.getElementById(btn.getAttribute('aria-controls')).hidden = !open;
      $('[data-icon-plus]', btn).hidden = open;
      $('[data-icon-minus]', btn).hidden = !open;
    });
  });

  /* ---------- Contact form validation (no backend — never claims to send) ---------- */
  var form = $('[data-contact-form]');
  if (form) {
    var summary = $('[data-form-summary]');
    var summaryList = $('[data-form-summary-list]');
    var result = $('[data-form-result]');
    var msg = form.dataset;
    var attempted = false;
    var lastBody = '';

    var params = new URLSearchParams(location.search);
    var preset = params.get('subject');
    var subjectEl = form.elements.subject;
    if (preset && subjectEl.querySelector('option[value="' + preset.replace(/["\\]/g, '') + '"]')) subjectEl.value = preset;

    var rules = {
      name: function (v) { return v.trim().length >= 2 ? '' : (v.trim() ? msg.msgName : msg.msgRequired); },
      email: function (v) { return !v.trim() ? msg.msgRequired : EMAIL_RE.test(v.trim()) ? '' : msg.msgEmail; },
      phone: function (v) { return !v.trim() || /^\+?[\d\s\-()]{7,20}$/.test(v.trim()) ? '' : msg.msgPhone; },
      subject: function (v) { return v ? '' : msg.msgSubject; },
      message: function (v) { return v.trim().length >= 20 ? '' : (v.trim() ? msg.msgMessage : msg.msgRequired); },
      consent: function (v, el) { return el.checked ? '' : msg.msgConsent; }
    };
    var check = function (name) {
      var el = form.elements[name];
      var err = rules[name](el.value, el);
      var errEl = doc.getElementById('cf-' + name + '-error');
      el.setAttribute('aria-invalid', err ? 'true' : 'false');
      errEl.hidden = !err;
      errEl.textContent = err;
      return err;
    };
    Object.keys(rules).forEach(function (name) {
      var el = form.elements[name];
      var evt = el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'input';
      el.addEventListener(evt, function () { if (attempted) check(name); result.hidden = true; });
      el.addEventListener('blur', function () { if (attempted) check(name); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      attempted = true;
      var errors = [];
      Object.keys(rules).forEach(function (name) {
        var err = check(name);
        if (err) {
          var label = form.querySelector('label[for="cf-' + name + '"]');
          var text = label ? label.childNodes[0].textContent.trim() : name;
          errors.push('<li><a class="underline" href="#cf-' + name + '">' + text + ': ' + err + '</a></li>');
        }
      });
      if (errors.length) {
        summaryList.innerHTML = errors.join('');
        summary.hidden = false;
        result.hidden = true;
        summary.focus();
        return;
      }
      summary.hidden = true;
      var L = STR.mailLabels;
      var F = form.elements;
      var subjLabel = F.subject.options[F.subject.selectedIndex].text;
      lastBody = [
        L.name + ': ' + F['name'].value.trim(),
        L.email + ': ' + F.email.value.trim(),
        F.phone.value.trim() ? L.phone + ': ' + F.phone.value.trim() : '',
        L.subject + ': ' + subjLabel,
        '',
        F.message.value.trim()
      ].filter(function (x, i) { return x !== '' || i === 4; }).join('\n');
      $('[data-mailto]', result).href = 'mailto:' + msg.email + '?subject=' + encodeURIComponent(STR.mailSubject + ' — ' + subjLabel) + '&body=' + encodeURIComponent(lastBody);
      result.hidden = false;
      result.focus();
    });
    summary.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#cf-"]');
      if (a) { e.preventDefault(); doc.querySelector(a.getAttribute('href')).focus(); }
    });
    var copyBtn = $('[data-copy-message]');
    if (copyBtn) copyBtn.addEventListener('click', function () {
      var label = $('[data-copy-message-label]', copyBtn);
      var orig = label.textContent;
      copyText(lastBody).then(function () { label.textContent = STR.copied; }, function () { label.textContent = STR.copyFailed; })
        .then(function () { setTimeout(function () { label.textContent = orig; }, 2500); });
    });
  }

  /* ---------- Newsletter (not connected) ---------- */
  $$('[data-newsletter]').forEach(function (nl) {
    var input = $('input[type="email"]', nl);
    var status = $('[role="status"]', nl);
    nl.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = EMAIL_RE.test(input.value.trim());
      input.setAttribute('aria-invalid', ok ? 'false' : 'true');
      status.className = 'mt-2 min-h-[1.25rem] text-sm font-medium ' + (ok ? 'text-amber-200' : 'text-red-300');
      status.textContent = ok ? STR.nlUnavailable : STR.nlInvalid;
      if (!ok) input.focus();
    });
  });

  /* ---------- Article sharing ---------- */
  $$('[data-share]').forEach(function (box) {
    var url = location.protocol.indexOf('http') === 0 ? location.href.split('#')[0] : box.dataset.shareUrl;
    var title = box.dataset.shareTitle;
    var status = $('[data-share-status]', box);
    var nativeBtn = $('[data-share-native]', box);
    if (navigator.share && nativeBtn) {
      nativeBtn.hidden = false;
      nativeBtn.addEventListener('click', function () {
        navigator.share({ title: title, url: url }).catch(function () { /* user cancelled */ });
      });
    }
    var copyBtn = $('[data-share-copy]', box);
    copyBtn.addEventListener('click', function () {
      copyText(url).then(function () {
        status.className = 'mt-2 min-h-[1.25rem] text-sm font-medium text-emerald-700';
        status.textContent = box.dataset.labelCopied;
      }, function () {
        status.className = 'mt-2 min-h-[1.25rem] text-sm font-medium text-red-700';
        status.textContent = box.dataset.labelCopyFailed;
      });
    });
  });
})();
