/* IS BUILT — careers page / صفحة الوظائف (no framework, no build step)
   The page is static: no form, no upload, no third-party form service.
   Only the language switch, the mobile drawer and the phone links are live. */
(function () {
  'use strict';

  var root = document.documentElement;
  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var LANG_KEY = 'isbuilt-lang';
  var lang = 'ar';

  function isEn() { return lang === 'en'; }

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
    if (window.ISB_socialRender) { window.ISB_socialRender(); }
  }

  function intlPhone() {
    var d = String(ISB.phone).replace(/\D/g, '');
    if (d.indexOf('00') === 0) { d = d.slice(2); }
    if (d.charAt(0) === '0') { d = '20' + d.slice(1); }
    return '+' + d;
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
    var tel = intlPhone();
    $$('a[href^="tel:"]:not([data-tel="alt"])').forEach(function (a) { a.href = 'tel:' + tel; });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
