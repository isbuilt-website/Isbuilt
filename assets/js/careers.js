/* IS BUILT — careers page / صفحة الوظائف (no framework, no build step) */
(function () {
  'use strict';

  var root = document.documentElement;
  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var LANG_KEY = 'isbuilt-lang';
  var C = (typeof ISB_CAREERS !== 'undefined') ? ISB_CAREERS : { disciplines: [], roles: [], exp: [] };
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
    if (f) { f.classList.toggle('bad', !!on); }
  }
  function validate() {
    var ok = true, first = null, missing = [];
    var name = $('#name').value.trim();
    var phone = normalizePhone($('#phone').value);
    var email = $('#email').value.trim();
    var role = $('#role').value;

    if (name.length < 3) { setErr('name', true); ok = false; first = first || $('#name'); missing.push(t('الاسم', 'name')); } else { setErr('name', false); }
    if (!validPhone(phone)) { setErr('phone', true); ok = false; first = first || $('#phone'); missing.push(t('رقم موبايل صحيح', 'a valid mobile number')); } else { setErr('phone', false); }
    if (email && !validEmail(email)) { setErr('email', true); ok = false; first = first || $('#email'); missing.push(t('إيميل صحيح', 'a valid email')); } else { setErr('email', false); }
    if (!role) { setErr('role', true); ok = false; first = first || $('#role'); missing.push(t('الوظيفة', 'the role')); } else { setErr('role', false); }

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
    var exp   = findRow(C.exp, $('#exp').value);
    var cv    = $('#cv').value.trim();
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
    lines.push('• ' + (L ? 'Experience: ' : 'سنين الخبرة: ') + (exp ? txt(exp) : dash));

    lines.push('');
    lines.push(L ? '*3. CV & notes*' : '*٣. السيرة الذاتية والملاحظات*');
    lines.push('• ' + (L ? 'CV link: ' : 'لينك السيرة: ') + (cv || (L ? 'not attached — will send the file in this chat' : 'مش مرفق — هبعت الملف في نفس المحادثة')));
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
    if (f) { f.addEventListener('submit', function (e) { e.preventDefault(); send(); }); }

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

    var emailBtn = $('#emailBtn');
    if (emailBtn) {
      emailBtn.addEventListener('click', function () {
        if (!validate()) { return; }
        var msg = composeMessage();
        showResult(msg);
        window.location.href = mailHref(mailSubject(), msg);
      });
    }

    ['name', 'phone', 'email', 'role'].forEach(function (id) {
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

  function init() {
    initLang();
    initDrawer();
    bindEvents();
    var alt = $('#formAlt');
    if (alt) { alt.hidden = !hasEmail(); }
    var tel = intlPhone();
    $$('a[href^="tel:"]').forEach(function (a) { a.href = 'tel:' + tel; });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
