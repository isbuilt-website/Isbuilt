/* IS BUILT — site behaviour (no framework, no build step) */
(function () {
  'use strict';

  var root = document.documentElement;
  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var LANG_KEY = 'isbuilt-lang';

  /* ---------------------------------------------------------------
     1. Bilingual text: Arabic lives in the HTML, English in data-en
     --------------------------------------------------------------- */
  function applyText(lang) {
    root.lang = lang;
    root.dir = (lang === 'ar') ? 'rtl' : 'ltr';

    $$('[data-en]').forEach(function (el) {
      var isHtml = el.hasAttribute('data-html');
      if (!el.hasAttribute('data-ar')) {
        el.setAttribute('data-ar', isHtml ? el.innerHTML : el.textContent);
      }
      var v = (lang === 'en') ? el.getAttribute('data-en') : el.getAttribute('data-ar');
      if (isHtml) { el.innerHTML = v; } else { el.textContent = v; }
    });

    $$('[data-en-ph]').forEach(function (el) {
      if (!el.hasAttribute('data-ar-ph')) {
        el.setAttribute('data-ar-ph', el.getAttribute('placeholder') || '');
      }
      el.setAttribute('placeholder', (lang === 'en') ? el.getAttribute('data-en-ph') : el.getAttribute('data-ar-ph'));
    });

    var btn = $('#langBtn');
    if (btn) {
      btn.textContent = (lang === 'ar') ? 'EN' : 'ع';
      btn.setAttribute('aria-label', (lang === 'ar') ? 'Switch to English' : 'التبديل إلى العربية');
    }
    document.title = (lang === 'en')
      ? 'IS BUILT — Interior Design, Finishing & Construction in Egypt'
      : 'IS BUILT — تصميم داخلي وتشطيبات ومقاولات في مصر';

    setContactLinks(lang);
    if (window.ISB_socialRender) { window.ISB_socialRender(); }
  }

  /* ---------------------------------------------------------------
     2. Contact links — all built from ISB config
     --------------------------------------------------------------- */
  function waHref(text) {
    var base = 'https://wa.me/' + String(ISB.whatsapp).replace(/\D/g, '');
    return text ? base + '?text=' + encodeURIComponent(text) : base;
  }
  function mailHref(subject, body) {
    var h = 'mailto:' + ISB.email;
    var q = [];
    if (subject) q.push('subject=' + encodeURIComponent(subject));
    if (body) q.push('body=' + encodeURIComponent(body));
    return q.length ? h + '?' + q.join('&') : h;
  }

  function intlPhone() {
    var d = String(ISB.phone).replace(/\D/g, '');
    if (d.indexOf('00') === 0) { d = d.slice(2); }
    if (d.charAt(0) === '0') { d = '20' + d.slice(1); }
    return '+' + d;
  }

  function hasEmail() { return !!(ISB.email && String(ISB.email).indexOf('@') > 0); }

  function setContactLinks(lang) {
    var hello = (lang === 'en')
      ? 'Hello IS BUILT, I would like to ask about a project.'
      : 'السلام عليكم، عايز أستفسر عن مشروع.';
    var wa = $('#waDirect');
    if (wa) { wa.href = waHref(hello); }

    /* email is optional: shown only when ISB.email is filled in config.js */
    var card = $('#emailCard'), md = $('#mailDirect'), loc = $('#locationCard'), alt = $('#formAlt');
    if (hasEmail()) {
      if (card) { card.hidden = false; }
      if (loc) { loc.classList.remove('ccard--wide'); }
      if (alt) { alt.hidden = false; }
      if (md) { md.href = mailHref((lang === 'en') ? 'Website enquiry' : 'استفسار من الموقع', hello); md.textContent = ISB.email; }
    } else {
      if (card) { card.hidden = true; }
      if (loc) { loc.classList.add('ccard--wide'); }
      if (alt) { alt.hidden = true; }
    }

    var tel = intlPhone();
    $$('a[href^="tel:"]').forEach(function (a) { a.href = 'tel:' + tel; });
  }

  /* ---------------------------------------------------------------
     3. Selects and gallery
     --------------------------------------------------------------- */
  function fillSelect(sel, rows) {
    if (!sel) return;
    var first = sel.options[0];
    rows.forEach(function (row) {
      var o = document.createElement('option');
      o.value = row[0];
      o.textContent = row[0];
      o.setAttribute('data-en', row[1]);
      sel.appendChild(o);
    });
    if (first) first.setAttribute('data-en', (sel.id === 'gov') ? 'Choose' : 'Choose');
  }

  function renderGallery() {
    var box = $('#gallery');
    if (!box) return;
    box.innerHTML = '';
    (ISB.projects || []).forEach(function (p) {
      var fig = document.createElement('figure');
      fig.className = 'tile reveal';
      var cat = '<span class="tile__cat" data-en="' + p.cat.en + '">' + p.cat.ar + '</span>';
      var inner;
      if (p.img) {
        var name = p.name ? '<span class="tile__name" data-en="' + p.name.en + '">' + p.name.ar + '</span>' : '';
        var loc = p.loc ? '<span class="tile__loc" data-en="' + p.loc.en + '">' + p.loc.ar + '</span>' : '';
        inner = '<img src="' + p.img + '" alt="" loading="lazy">' +
                '<figcaption class="tile__cap">' + cat + name + loc + '</figcaption>';
      } else {
        inner = '<div class="tile__ph">' +
                  '<span class="tile__mono">IB</span>' +
                  '<div class="tile__cap">' + cat +
                    '<span class="tile__soon" data-en="Photos coming">الصور قريبًا</span>' +
                  '</div>' +
                '</div>';
      }
      fig.innerHTML = inner;
      box.appendChild(fig);
    });
  }

  /* ---------------------------------------------------------------
     4. Keyword strip (seamless, works in RTL and LTR)
     --------------------------------------------------------------- */
  var stripAnim = null;
  function buildStrip() {
    var track = $('#stripTrack');
    if (!track) return;
    var set = track.querySelector('.strip__set');
    if (!set) return;
    if (stripAnim) { stripAnim.cancel(); stripAnim = null; }
    $$('.strip__set', track).slice(1).forEach(function (n) { n.remove(); });

    var guard = 0;
    while (track.scrollWidth < (window.innerWidth * 1.6) && guard < 8) {
      track.appendChild(set.cloneNode(true)); guard++;
    }
    var w = set.getBoundingClientRect().width;
    if (!w || !track.animate) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var dist = (root.dir === 'rtl') ? w : -w;
    stripAnim = track.animate(
      [{ transform: 'translateX(0)' }, { transform: 'translateX(' + dist + 'px)' }],
      { duration: Math.max(24000, w * 26), iterations: Infinity, easing: 'linear' }
    );
  }

  /* ---------------------------------------------------------------
     5. Mobile drawer
     --------------------------------------------------------------- */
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

  /* ---------------------------------------------------------------
     6. Scroll reveal
     --------------------------------------------------------------- */
  function initReveal() {
    var els = $$('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------------------------------------------------------------
     7. Visit form -> WhatsApp click-to-chat (email fallback)
     --------------------------------------------------------------- */
  function toLatinDigits(s) {
    return String(s || '').replace(/[\u0660-\u0669\u06F0-\u06F9]/g, function (ch) {
      var code = ch.charCodeAt(0);
      return String((code >= 0x06F0) ? code - 0x06F0 : code - 0x0660);
    });
  }
  function normalizePhone(raw) {
    var d = toLatinDigits(raw).replace(/\D/g, '');
    if (d.indexOf('0020') === 0) d = d.slice(4);
    else if (d.indexOf('20') === 0 && d.length === 12) d = d.slice(2);
    if (d.length === 10 && d.charAt(0) === '1') d = '0' + d;
    return d;
  }
  function validPhone(p) { return /^01[0125]\d{8}$/.test(p); }

  function selectedText(id) {
    var el = document.getElementById(id);
    if (!el || el.selectedIndex < 0) return '';
    return el.options[el.selectedIndex].text;
  }

  function composeMessage() {
    var lang = root.lang;
    var name = $('#name').value.trim();
    var phone = normalizePhone($('#phone').value);
    var gov = selectedText('gov');
    var type = selectedText('type');
    var notes = $('#notes').value.trim();
    var dash = '—';
    if (lang === 'en') {
      return [
        'Site visit request — IS BUILT',
        'Name: ' + name,
        'Mobile: ' + phone,
        'Governorate: ' + gov,
        'Project type: ' + (type || dash),
        'Notes: ' + (notes || dash)
      ].join('\n');
    }
    return [
      'طلب زيارة موقع — IS BUILT',
      'الاسم: ' + name,
      'الموبايل: ' + phone,
      'المحافظة: ' + gov,
      'نوع المشروع: ' + (type || dash),
      'ملاحظات: ' + (notes || dash)
    ].join('\n');
  }

  function setError(id, on) {
    var f = document.getElementById('f-' + id);
    if (!f) return;
    if (on) { f.classList.add('field--err'); } else { f.classList.remove('field--err'); }
  }

  function validate() {
    var ok = true, first = null;
    var name = $('#name').value.trim();
    var phone = normalizePhone($('#phone').value);
    var gov = $('#gov').value;
    if (name.length < 2) { setError('name', true); ok = false; first = first || $('#name'); } else { setError('name', false); }
    if (!validPhone(phone)) { setError('phone', true); ok = false; first = first || $('#phone'); } else { setError('phone', false); }
    if (!gov) { setError('gov', true); ok = false; first = first || $('#gov'); } else { setError('gov', false); }
    if (!ok && first) { first.focus({ preventScroll: false }); }
    return ok;
  }

  function showResult(msg) {
    var box = $('#result');
    if (!box) return;
    $('#preview').textContent = msg;
    $('#waLink').href = waHref(msg);
    var mailBtn = $('#mailLink');
    if (mailBtn) {
      if (hasEmail()) {
        mailBtn.hidden = false;
        mailBtn.href = mailHref((root.lang === 'en') ? 'Site visit request — IS BUILT' : 'طلب زيارة موقع — IS BUILT', msg);
      } else {
        mailBtn.hidden = true;
      }
    }
    box.classList.add('show');
  }

  function initForm() {
    var form = $('#visitForm');
    if (!form) return;
    ['name', 'phone'].forEach(function (id) {
      var el = $('#' + id);
      if (el) el.addEventListener('input', function () { setError(id, false); });
    });
    var gov = $('#gov');
    if (gov) gov.addEventListener('change', function () { setError('gov', false); });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate()) return;
      var msg = composeMessage();
      showResult(msg);
      var url = waHref(msg);
      var win = window.open(url, '_blank', 'noopener');
      if (!win) { /* popup blocked: the panel button is the fallback */ }
      $('#result').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    var emailBtn = $('#emailBtn');
    if (emailBtn && hasEmail()) {
      emailBtn.addEventListener('click', function () {
        if (!validate()) return;
        var msg = composeMessage();
        showResult(msg);
        var subj = (root.lang === 'en') ? 'Site visit request — IS BUILT' : 'طلب زيارة موقع — IS BUILT';
        window.location.href = mailHref(subj, msg);
      });
    }
  }

  /* ---------------------------------------------------------------
     8. Language toggle
     --------------------------------------------------------------- */
  function initLang() {
    var start = window.__isbLang || root.lang || 'ar';
    if (!window.__isbFromUrl) {
      try { start = localStorage.getItem(LANG_KEY) || start; } catch (e) {}
    }
    if (start !== 'ar' && start !== 'en') start = 'ar';

    fillSelect($('#gov'), ISB.governorates);
    fillSelect($('#type'), ISB.projectTypes);
    renderGallery();

    applyText(start);
    buildStrip();

    var btn = $('#langBtn');
    if (btn) {
      btn.addEventListener('click', function () {
        var next = (root.lang === 'ar') ? 'en' : 'ar';
        applyText(next);
        try { localStorage.setItem(LANG_KEY, next); } catch (e) {}
        buildStrip();
        initReveal();
      });
    }
    root.classList.remove('i18n-pending');
    setTimeout(function () { root.classList.remove('i18n-pending'); }, 300);
  }

  function init() {
    initLang();
    initDrawer();
    initReveal();
    initForm();
    var y = new Date().getFullYear();
    var yr = document.getElementById('year');
    if (yr) yr.textContent = y;
    window.addEventListener('resize', function () {
      clearTimeout(window.__isbRz);
      window.__isbRz = setTimeout(buildStrip, 300);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
