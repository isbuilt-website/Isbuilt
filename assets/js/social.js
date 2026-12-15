/* IS BUILT — سوشيال ميديا / social links
   بيقرأ ISB.social من config.js. أي لينك فاضي = الأيقونة مش بتظهر. */
(function () {
  'use strict';

  var ICONS = {
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.8h2.7l.4-3.1h-3.1V8.1c0-.9.26-1.5 1.56-1.5h1.64V3.8c-.8-.1-1.7-.16-2.6-.16-2.6 0-4.36 1.58-4.36 4.48v2.05H7v3.1h2.74V21h3.76z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3.6" y="3.6" width="16.8" height="16.8" rx="4.6"/><circle cx="12" cy="12" r="3.85"/><circle cx="16.9" cy="7.1" r="1.05" fill="currentColor" stroke="none"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.15c-1.53 0-3.03-.41-4.34-1.19l-.31-.18-3.12.82.83-3.04-.2-.32a8.19 8.19 0 0 1-1.26-4.33c0-4.54 3.7-8.23 8.24-8.23 4.54 0 8.23 3.69 8.23 8.23 0 4.54-3.69 8.24-8.23 8.24z"/></svg>'
  };
  var NAMES = {
    facebook:  { ar: 'فيسبوك',   en: 'Facebook'  },
    instagram: { ar: 'إنستجرام', en: 'Instagram' },
    whatsapp:  { ar: 'واتساب',   en: 'WhatsApp'  }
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
      /* The anchors live in the HTML so crawlers see them; here we only keep
         the label and the aria-labels in sync with the current language. */
      var existing = box.querySelectorAll('a');
      if (existing.length) {
        var lab0 = box.querySelector('.social__label');
        if (lab0) { lab0.textContent = (L === 'en') ? 'Follow us' : 'تابعنا على'; }
        Array.prototype.forEach.call(existing, function (a) {
          var k = a.getAttribute('data-key');
          if (k && NAMES[k]) {
            a.setAttribute('aria-label', (L === 'en' ? 'IS BUILT on ' : 'IS BUILT على ') + NAMES[k][L]);
          }
        });
        box.removeAttribute('hidden');
        return;
      }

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
