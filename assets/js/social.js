/* IS BUILT — سوشيال ميديا / social links
   بيقرأ ISB.social من config.js. أي لينك فاضي = الأيقونة مش بتظهر. */
(function () {
  'use strict';

  var ICONS = {
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.8h2.7l.4-3.1h-3.1V8.1c0-.9.26-1.5 1.56-1.5h1.64V3.8c-.8-.1-1.7-.16-2.6-.16-2.6 0-4.36 1.58-4.36 4.48v2.05H7v3.1h2.74V21h3.76z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3.6" y="3.6" width="16.8" height="16.8" rx="4.6"/><circle cx="12" cy="12" r="3.85"/><circle cx="16.9" cy="7.1" r="1.05" fill="currentColor" stroke="none"/></svg>'
  };
  var NAMES = {
    facebook:  { ar: 'فيسبوك',   en: 'Facebook'  },
    instagram: { ar: 'إنستجرام', en: 'Instagram' }
  };

  function lang() { return document.documentElement.lang === 'en' ? 'en' : 'ar'; }

  function normalize(url) {
    var u = String(url || '').trim();
    if (!u) return '';
    if (!/^https?:\/\//i.test(u)) {
      if (/^[\w.-]+\.[a-z]{2,}/i.test(u)) { u = 'https://' + u; } else { return ''; }
    }
    return u;
  }

  function render() {
    var s = (typeof ISB !== 'undefined' && ISB.social) || {};
    var L = lang();
    var boxes = document.querySelectorAll('[data-social]');

    Array.prototype.forEach.call(boxes, function (box) {
      box.innerHTML = '';
      var made = 0;

      if (box.getAttribute('data-social-label') !== 'none') {
        var lab = document.createElement('span');
        lab.className = 'social__label';
        lab.textContent = (L === 'en') ? 'Follow us' : 'تابعنا على';
        box.appendChild(lab);
      }

      ['facebook', 'instagram'].forEach(function (key) {
        var url = normalize(s[key]);
        if (!url) return;
        var a = document.createElement('a');
        a.className = 'social__link';
        a.href = url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.setAttribute('aria-label', (L === 'en' ? 'IS BUILT on ' : 'IS BUILT على ') + NAMES[key][L]);
        a.innerHTML = ICONS[key];
        box.appendChild(a);
        made++;
      });

      if (made) { box.removeAttribute('hidden'); } else { box.setAttribute('hidden', ''); }
    });
  }

  window.ISB_socialRender = render;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
})();
