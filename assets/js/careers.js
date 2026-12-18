/* IS BUILT — careers page / صفحة الوظائف (no framework, no build step) */
(function () {
  'use strict';

  var root = document.documentElement;
  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var LANG_KEY = 'isbuilt-lang';
  var C = (typeof ISB_CAREERS !== 'undefined') ? ISB_CAREERS : { disciplines: [], roles: [], engineeringDisciplines: [], exp: [] };
  var lang = 'ar';

  function isEn() { return lang === 'en'; }
  function t(ar, en) { return isEn() ? en : ar; }
  function txt(o) { return o ? (isEn() ? o.en : o.ar) : ''; }

  function applyText() {
    root.lang = lang;
    root.dir = (lang === 'ar') ? 'rtl' : 'ltr';

    $$('[data-en]').forEach(function (el) {
      var isHtml = el.hasAttribute('data-html');
      if (!el.hasAttribute('data-ar')) {
        el.setAttribute('data-ar', isHtml ? el.innerHTML : el.textContent);
      }
      var v = isEn() ? el.getAttribute('data-en') : el.getAttribute('data-ar');
      if (isHtml) { el.innerHTML = v; } else { el.textContent = v; }
    });

    $$('[data-en-ph]').forEach(function (el) {
      if (!el.hasAttribute('data-ar-ph')) {
        el.setAttribute('data-ar-ph', el.getAttribute('placeholder') || '');
      }
      el.setAttribute('placeholder', isEn() ? el.getAttribute('data-en-ph') : el.getAttribute('data-ar-ph'));
    });

    var btn = $('#langBtn');
    if (btn) {
      btn.textContent = isEn() ? 'ع' : 'EN';
      btn.setAttribute('aria-label', isEn() ? 'التبديل إلى العربية' : 'Switch to English');
    }
    document.title = isEn() ? 'Careers — IS BUILT' : 'وظائف — IS BUILT';

    buildSelects();
    if (window.ISB_socialRender) { window.ISB_socialRender(); }
  }

  function intlPhone() {
    var d = String(ISB.phone).replace(/\D/g, '');
    if (d.indexOf('00') === 0) { d = d.slice(2); }
    if (d.charAt(0) === '0') { d = '20' + d.slice(1); }
    return '+' + d;
  }
  function hasEmail() { return !!(ISB.email && String(ISB.email).indexOf('@') > 0); }
  function mailHref(subject, body) {
    var h = 'mailto:' + ISB.email;
    var q = [];
    if (subject) q.push('subject=' + encodeURIComponent(subject));
    if (body) q.push('body=' + encodeURIComponent(body));
    return q.length ? h + '?' + q.join('&') : h;
  }
  function mailSubject() { return isEn() ? 'Job application — IS BUILT' : 'تقديم على وظيفة — IS BUILT'; }
  /* ---- email delivery: real form POST to FormSubmit, with the CV attached ---- */
  var MAX_FILE_BYTES = 10 * 1024 * 1024; /* 10 MB, FormSubmit's total limit */
  var ALLOWED_FILE = /\.(pdf|doc|docx)$/i;

  function formAction() { return (C && C.formAction) ? String(C.formAction).trim() : ''; }

  function setFileErr(text) {
    var box = $('#fileErr'), f = $('#f-file');
    if (box) { box.textContent = text || ''; }
    if (f) { f.classList.toggle('bad', !!text); f.classList.toggle('field--err', !!text); }
  }

  function checkFile() {
    var inp = $('#cvfile');
    if (!inp || !inp.files || !inp.files.length) { setFileErr(''); return true; }
    var f = inp.files[0];
    if (!ALLOWED_FILE.test(f.name)) {
      setFileErr(t('الملف لازم يكون PDF أو Word (doc أو docx).', 'The file must be PDF or Word (doc or docx).'));
      return false;
    }
    if (f.size > MAX_FILE_BYTES) {
      setFileErr(t('حجم الملف أكبر من 10 ميجا. صغّر الملف، أو ابعت السيرة على واتساب من الزرار اللي فوق.',
                   'The file is larger than 10 MB. Compress it, or send the CV on WhatsApp with the button above.'));
      return false;
    }
    setFileErr('');
    return true;
  }

  function markSending() {
    var btn = $('#emailBtn');
    if (!btn) { return; }
    btn.disabled = true;
    btn.textContent = t('بيبعت…', 'Sending…');
  }

  function waHref(text) {
    var base = 'https://wa.me/' + String(ISB.whatsapp).replace(/\D/g, '');
    return text ? base + '?text=' + encodeURIComponent(text) : base;
  }
  function toLatinDigits(s) {
    return String(s || '').replace(/[\u0660-\u0669\u06F0-\u06F9]/g, function (ch) {
      var code = ch.charCodeAt(0);
      return String((code >= 0x06F0) ? code - 0x06F0 : code - 0x0660);
    });
  }
  function normalizePhone(raw) {
    var d = toLatinDigits(raw).replace(/\D/g, '');
    if (d.indexOf('0020') === 0) { d = d.slice(4); }
    else if (d.indexOf('20') === 0 && d.length === 12) { d = d.slice(2); }
    if (d.length === 10 && d.charAt(0) === '1') { d = '0' + d; }
    return d;
  }
  function validPhone(p) { return /^01[0125]\d{8}$/.test(p); }
  function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }

  function buildSelects() {
    var role = $('#role');
    if (role) {
      var cur = role.value;
      role.innerHTML = '';
      var ph = document.createElement('option');
      ph.value = ''; ph.textContent = t('اختار الوظيفة', 'Choose the role');
      role.appendChild(ph);
      (C.roles || []).forEach(function (r) {
        var o = document.createElement('option');
        o.value = r.v; o.textContent = txt(r);
        role.appendChild(o);
      });
      role.value = cur || '';
    }
    var discipline = $('#discipline');
    if (discipline) {
      var current = discipline.value;
      discipline.innerHTML = '';
      var placeholder = document.createElement('option');
      placeholder.value = ''; placeholder.textContent = t('اختار التخصص', 'Choose the discipline');
      discipline.appendChild(placeholder);
      (C.engineeringDisciplines || []).forEach(function (r) {
        var o = document.createElement('option');
        o.value = r.v; o.textContent = txt(r);
        discipline.appendChild(o);
      });
      discipline.value = current || '';
    }
    var exp = $('#exp');
    if (exp) {
      var cur2 = exp.value;
      exp.innerHTML = '';
      var ph2 = document.createElement('option');
      ph2.value = ''; ph2.textContent = t('اختار', 'Choose');
      exp.appendChild(ph2);
      (C.exp || []).forEach(function (r) {
        var o = document.createElement('option');
        o.value = r.v; o.textContent = txt(r);
        exp.appendChild(o);
      });
      exp.value = cur2 || '';
    }
  }
  function findRow(list, v) {
    for (var i = 0; i < (list || []).length; i++) { if (list[i].v === v) return list[i]; }
    return null;
  }

  function setErr(id, on) {
    var f = $('#f-' + id);
    if (f) { f.classList.toggle('bad', !!on); f.classList.toggle('field--err', !!on); }
  }
  function validate() {
    var ok = true, first = null, missing = [];
    var name = $('#name').value.trim();
    var phone = normalizePhone($('#phone').value);
    var email = $('#email').value.trim();
    var role = $('#role').value;
    var discipline = $('#discipline');

    if (name.length < 3) { setErr('name', true); ok = false; first = first || $('#name'); missing.push(t('الاسم', 'name')); } else { setErr('name', false); }
    if (!validPhone(phone)) { setErr('phone', true); ok = false; first = first || $('#phone'); missing.push(t('رقم موبايل صحيح', 'a valid mobile number')); } else { setErr('phone', false); }
    if (email && !validEmail(email)) { setErr('email', true); ok = false; first = first || $('#email'); missing.push(t('إيميل صحيح', 'a valid email')); } else { setErr('email', false); }
    if (!role) { setErr('role', true); ok = false; first = first || $('#role'); missing.push(t('الوظيفة', 'the role')); } else { setErr('role', false); }

    if (discipline) {
      if (!discipline.value) { setErr('discipline', true); ok = false; first = first || discipline; missing.push(t('التخصص الهندسي', 'engineering discipline')); }
      else { setErr('discipline', false); }
    }

    var box = $('#formErr');
    if (box) {
      if (!ok) {
        box.textContent = t('ناقص: ', 'Missing: ') + missing.join(t('، ', ', '));
        box.classList.add('show');
      } else {
        box.classList.remove('show');
      }
    }
    if (!ok && first) first.focus();
    return ok;
  }

  function composeMessage() {
    var L = isEn();
    var dash = '—';
    var name  = $('#name').value.trim();
    var phone = normalizePhone($('#phone').value);
    var email = $('#email').value.trim();
    var city  = $('#city').value.trim();
    var role  = findRow(C.roles, $('#role').value);
    var discipline = $('#discipline');
    var chosenDiscipline = discipline && findRow(C.engineeringDisciplines, discipline.value);
    var exp   = findRow(C.exp, $('#exp').value);
    var notes = $('#notes').value.trim();

    var lines = [];
    lines.push(L ? '*Job application — IS BUILT*' : '*تقديم على وظيفة — IS BUILT*');
    lines.push('━━━━━━━━━━━━━━');
    lines.push(L ? '*1. Applicant*' : '*١. بيانات المتقدم*');
    lines.push('• ' + (L ? 'Name: ' : 'الاسم: ') + name);
    lines.push('• ' + (L ? 'Mobile: ' : 'الموبايل: ') + phone);
    lines.push('• ' + (L ? 'Email: ' : 'الإيميل: ') + (email || dash));
    lines.push('• ' + (L ? 'Current location: ' : 'المكان الحالي: ') + (city || dash));

    lines.push('');
    lines.push(L ? '*2. The role*' : '*٢. الوظيفة*');
    lines.push('• ' + (L ? 'Applied for: ' : 'الوظيفة: ') + (role ? txt(role) : dash));
    if (chosenDiscipline) lines.push('• ' + (L ? 'Engineering discipline: ' : 'التخصص الهندسي: ') + txt(chosenDiscipline));
    lines.push('• ' + (L ? 'Experience: ' : 'سنين الخبرة: ') + (exp ? txt(exp) : dash));

    lines.push('');
    lines.push(L ? '*3. CV & notes*' : '*٣. السيرة الذاتية والملاحظات*');
    var fileInp = $('#cvfile');
    var fileName = (fileInp && fileInp.files && fileInp.files.length) ? fileInp.files[0].name : '';
    lines.push('• ' + (L ? 'CV file: ' : 'ملف السيرة: ') + (fileName || (L ? 'will attach it in this chat' : 'هرفقه في نفس المحادثة')));
    if (notes) lines.push('• ' + (L ? 'Notes: ' : 'ملاحظات: ') + notes);

    lines.push('━━━━━━━━━━━━━━');
    lines.push(L ? 'I will attach the CV file in this chat.' : 'هرفق ملف السيرة الذاتية هنا في نفس المحادثة.');
    return lines.join('\n');
  }

  function showResult(msg) {
    var box = $('#cresult'), pre = $('#preview'), wa = $('#waLink'), mail = $('#mailLink');
    if (!box || !pre) return;
    pre.textContent = msg;
    if (wa) wa.href = waHref(msg);
    if (mail) {
      if (hasEmail()) { mail.href = mailHref(mailSubject(), msg); mail.hidden = false; }
      else { mail.hidden = true; }
    }
    box.hidden = false;
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function showSentState() {
    var form = $('#careersForm'), done = $('#emailDone');
    if (form) {
      $$('.panel, #formAlt, .submitblock > .btn, .submitblock__note, #emailMsg', form).forEach(function (el) {
        el.style.display = 'none';
      });
    }
    var wa = $('#emailWa');
    if (wa) {
      wa.href = waHref(t('مرحبًا، بقدم على وظيفة في IS BUILT. هبعت السيرة الذاتية هنا.',
                         'Hello, I am applying for a job at IS BUILT. I will send my CV here.'));
    }
    if (done) { done.hidden = false; }
    var head = $('#cresult');
    if (head) { head.hidden = true; }
    if (done) { done.scrollIntoView({ behavior: 'auto', block: 'center' }); }
  }

  function send() {
    if (!validate()) return;
    var msg = composeMessage();
    showResult(msg);
    window.open(waHref(msg), '_blank', 'noopener');
  }

  function initDrawer() {
    var d = $('#drawer'), b = $('#burger'), c = $('#drawerClose');
    if (!d || !b) return;
    function open() { d.classList.add('open'); d.setAttribute('aria-hidden', 'false'); b.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden'; }
    function close() { d.classList.remove('open'); d.setAttribute('aria-hidden', 'true'); b.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; }
    b.addEventListener('click', open);
    if (c) c.addEventListener('click', close);
    $$('a', d).forEach(function (a) { a.addEventListener('click', close); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  function bindEvents() {
    var f = $('#careersForm');
    if (f) {
      f.addEventListener('formdata', function (e) {
        var field = $('#discipline');
        var selection = field && findRow(C.engineeringDisciplines, field.value);
        if (selection) {
          e.formData.delete(field.name);
          e.formData.set(t('التخصص الهندسي', 'Engineering discipline'), txt(selection));
        }
      });
      f.addEventListener('submit', function (e) {
        if (!validate() || !checkFile() || !formAction()) { e.preventDefault(); return; }
        var next = $('#nextUrl');
        if (next && !next.value) { next.value = window.location.origin + window.location.pathname + '?sent=1'; }
        markSending();
      });
    }
    var waBtn = $('#waBtn');
    if (waBtn) { waBtn.addEventListener('click', function () { send(); }); }
    var fileInp = $('#cvfile');
    if (fileInp) { fileInp.addEventListener('change', function () { checkFile(); }); }

    var copy = $('#copyBtn');
    if (copy) {
      copy.addEventListener('click', function () {
        var text = $('#preview').textContent;
        function done() { copy.textContent = t('اتنسخ ✓', 'Copied ✓'); setTimeout(function () { copy.textContent = t('انسخ النص', 'Copy the text'); }, 1800); }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, function () {});
        } else {
          var ta = document.createElement('textarea');
          ta.value = text; document.body.appendChild(ta); ta.select();
          try { document.execCommand('copy'); done(); } catch (err) {}
          document.body.removeChild(ta);
        }
      });
    }


    ['name', 'phone', 'email', 'role', 'discipline'].forEach(function (id) {
      var el = $('#' + id);
      if (el) {
        el.addEventListener('input', function () { setErr(id, false); });
        el.addEventListener('change', function () { setErr(id, false); });
      }
    });
  }

  function initLang() {
    var start = window.__isbLang || root.lang || 'ar';
    if (!window.__isbFromUrl) {
      try { start = localStorage.getItem(LANG_KEY) || start; } catch (e) {}
    }
    if (start !== 'ar' && start !== 'en') start = 'ar';
    lang = start;
    applyText();

    var btn = $('#langBtn');
    if (btn) {
      btn.addEventListener('click', function () {
        lang = isEn() ? 'ar' : 'en';
        try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
        applyText();
      });
    }
    root.classList.remove('i18n-pending');
    setTimeout(function () { root.classList.remove('i18n-pending'); }, 300);
  }

  /* FormSubmit AJAX endpoint: same address, /ajax/ path, so the send happens
     in the page and the visitor never leaves it. */
  function ajaxAction() {
    var a = formAction();
    if (!a) return '';
    if (a.indexOf('/ajax/') > -1) return a;
    return a.replace(/^(https?:\/\/[^\/]+)\//i, '$1/ajax/');
  }

  function initOpenApplication() {
    var form = $('#joinForm'), toggle = $('#joinToggle');
    var input = $('#joinCv'), error = $('#joinError'), button = $('#joinSubmit');
    var intro = $('#joinIntro'), success = $('#joinSuccess');
    if (!form || !toggle || !input || !error || !button || !intro || !success) return;

    var action = formAction();
    if (action) form.setAttribute('action', action);
    var ajaxUrl = ajaxAction();
    var busy = false, ticker = null, secs = 0, attempt = 0, activeXhr = null;

    function baseLabel() { return t('إرسال السيرة الذاتية', 'Send CV'); }

    function showError(key) {
      var messages = {
        missing: ['اختار ملف السيرة الذاتية.', 'Choose your CV file.'],
        type: ['ارفع ملف PDF أو Word.', 'Choose a PDF or Word file.'],
        empty: ['الملف فاضي. اختار ملف السيرة الذاتية من جديد.', 'This file is empty. Choose your CV again.'],
        size: ['الملف أكبر من 10 ميجا. اختار ملف أصغر.', 'This file is over 10 MB. Choose a smaller one.'],
        unavailable: ['الإرسال مش متاح دلوقتي. جرّب مرة تانية بعد شوية.', 'CV upload is unavailable right now. Try again later.'],
        send: ['حصل خطأ، جرب تاني.', 'Something went wrong, try again.']
      };
      error.dataset.errorKey = key || '';
      error.textContent = key ? t(messages[key][0], messages[key][1]) : '';
      error.hidden = !key;
      if (key) input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
    }

    function stopTicker() { if (ticker) { clearInterval(ticker); ticker = null; } }

    function setBusy(on) {
      busy = on;
      stopTicker();
      button.disabled = on;
      if (!on) { button.textContent = baseLabel(); return; }
      secs = 0;
      button.textContent = t('جاري الإرسال…', 'Sending…');
      ticker = setInterval(function () {
        secs += 1;
        button.textContent = t('جاري الإرسال… ' + secs + ' ث', 'Sending… ' + secs + 's');
      }, 1000);
    }

    /* the application is out: swap the upload area for the green confirmation */
    function showDone() {
      stopTicker();
      busy = false;
      button.disabled = true;
      button.textContent = baseLabel();
      intro.hidden = true;
      toggle.hidden = true;
      form.hidden = true;
      success.hidden = false;
    }

    /* the send really failed: back to the form, file still chosen */
    function showFailed() {
      stopTicker();
      success.hidden = true;
      intro.hidden = false;
      toggle.hidden = false;
      form.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
      setBusy(false);
      showError('send');
    }

    /* arrived from the old redirect (?joined=1): same confirmation, no form */
    if (new URLSearchParams(window.location.search).get('joined') === '1') {
      showDone();
      return;
    }

    /* any earlier send is abandoned and the block goes back to its ready state */
    function cancelActive() {
      attempt += 1;
      if (activeXhr) { try { activeXhr.abort(); } catch (err) {} activeXhr = null; }
      success.hidden = true;
      intro.hidden = false;
      toggle.hidden = false;
      setBusy(false);
      showError('');
    }

    toggle.addEventListener('click', function () {
      var open = form.hidden;
      form.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
      showError('');
      if (open) input.focus({ preventScroll: true });
    });
    input.addEventListener('click', function () { if (!busy) showError(''); });
    input.addEventListener('change', function () {
      cancelActive();
      var file = input.files && input.files[0];
      var example = $('#joinFileLabel'), chosen = $('#joinFileName');
      if (example && chosen) {
        example.hidden = !!file;
        chosen.hidden = !file;
        chosen.textContent = file ? file.name : '';
      }
    });
    var langButton = $('#langBtn');
    if (langButton) langButton.addEventListener('click', function () {
      if (error.dataset.errorKey) showError(error.dataset.errorKey);
      if (busy) button.textContent = t('جاري الإرسال…', 'Sending…') + (secs ? t(' ' + secs + ' ث', ' ' + secs + 's') : '');
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (busy) return;
      var file = input.files && input.files[0];
      var problem = !file ? 'missing'
        : !ALLOWED_FILE.test(file.name) ? 'type'
        : !file.size ? 'empty'
        : file.size > MAX_FILE_BYTES ? 'size'
        : !ajaxUrl ? 'unavailable' : '';
      if (problem) {
        showError(problem);
        input.focus({ preventScroll: true });
        return;
      }
      showError('');
      setBusy(true);
      var myAttempt = ++attempt;

      var data = new FormData(form);
      data.set('ملف السيرة', file.name);
      data.set('_subject', t('سيرة ذاتية جديدة من موقع IS BUILT', 'New CV from the IS BUILT site'));

      var sent = false;
      function log(why, detail) {
        try { console.warn('[IS BUILT] FormSubmit: ' + why, detail); } catch (err) {}
      }

      var xhr = new XMLHttpRequest();
      activeXhr = xhr;
      xhr.open('POST', ajaxUrl, true);
      xhr.setRequestHeader('Accept', 'application/json');
      xhr.timeout = 90000;
      /* The body is out, so FormSubmit has the application: confirm here.
         Their reply can take a long time (measured well over 30s), so it is
         only used to correct a real rejection. */
      xhr.upload.onload = function () { if (myAttempt !== attempt) return; sent = true; showDone(); };
      xhr.onload = function () {
        if (myAttempt !== attempt) return;
        activeXhr = null;
        var raw = xhr.responseText || '';
        var payload = null;
        try { payload = JSON.parse(raw); } catch (err) {}
        var ok = xhr.status >= 200 && xhr.status < 300;
        var rejected = payload && payload.success !== undefined && String(payload.success).toLowerCase() === 'false';
        log('reply', { status: xhr.status, body: raw.slice(0, 2000) });
        if (ok && !rejected) { showDone(); return; }
        showFailed();
      };
      xhr.onerror = function () {
        if (myAttempt !== attempt) return;
        activeXhr = null;
        log('network error', { status: xhr.status, sent: sent });
        if (!sent) showFailed();
      };
      xhr.ontimeout = function () {
        if (myAttempt !== attempt) return;
        activeXhr = null;
        log('timed out after 90s', { status: xhr.status, sent: sent });
        if (!sent) showFailed();
      };
      xhr.send(data);
    });
  }

  function init() {
    initLang();
    initDrawer();
    bindEvents();
    initOpenApplication();
    var f = $('#careersForm');
    if (f && formAction()) { f.setAttribute('action', formAction()); }
    if (/[?&]sent=1\b/.test(window.location.search)) { showSentState(); }
    var tel = intlPhone();
    $$('a[href^="tel:"]').forEach(function (a) { a.href = 'tel:' + tel; });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
