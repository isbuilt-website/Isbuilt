/* IS BUILT — visit request wizard (no framework, no build step)
   One question per step, progress, draft autosave, review step.
   The request itself is composed and sent from WhatsApp by visit.js. */
(function () {
  'use strict';

  var root = document.documentElement;
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function isEn() { return (root.lang || 'ar') === 'en'; }
  function t(ar, en) { return isEn() ? en : ar; }

  var steps = $$('.step');
  var cur = 0;
  var KEY = 'isbuilt-visit-draft-v2';
  var saveTimer = null;

  /* ---------------- progress / labels ---------------- */
  function refresh() {
    var s = steps[cur];
    var label = $('#wizLabel'), count = $('#wizStep'), fill = $('#wizFill'), bar = $('#wizBar');
    if (label && s) label.textContent = isEn() ? s.getAttribute('data-label-en') : s.getAttribute('data-label-ar');
    if (count) count.textContent = t('الخطوة ' + (cur + 1) + ' من ' + steps.length,
                                     'Step ' + (cur + 1) + ' of ' + steps.length);
    if (fill) fill.style.width = (((cur + 1) / steps.length) * 100) + '%';
    if (bar) bar.setAttribute('aria-valuenow', String(cur + 1));

    var mini = $('#wizMini');
    if (mini) {
      var n = val('sumCount'), area = val('sumArea');
      var bits = [];
      if (n && n !== '0') bits.push(n + ' ' + t('بند مشمول', 'items'));
      if (area) bits.push(area);
      if (bits.length) { mini.hidden = false; mini.textContent = bits.join(' · '); }
      else { mini.hidden = true; }
    }
  }

  function show(i, silent) {
    if (!steps.length) return;
    i = Math.max(0, Math.min(steps.length - 1, i));
    cur = i;
    steps.forEach(function (s, k) {
      s.classList.toggle('is-current', k === i);
      s.setAttribute('aria-hidden', k === i ? 'false' : 'true');
    });
    refresh();
    if (i === steps.length - 1) mirror();
    if (window.ISB_onStep) { try { window.ISB_onStep(i + 1); } catch (e) {} }
    if (!silent) {
      var wiz = $('.wiz');
      if (wiz) {
        var top = wiz.getBoundingClientRect().top + window.scrollY - 92;
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      }
    }
    save();
  }

  /* ---------------- validation ---------------- */
  function setErr(id, on) {
    var f = document.getElementById('f-' + id);
    if (f) f.classList.toggle('field--err', !!on);
  }
  function normPhone(raw) {
    var d = String(raw || '').replace(/[^\d+]/g, '');
    if (d.indexOf('+') === 0) d = d.slice(1);
    if (d.indexOf('0020') === 0) d = '0' + d.slice(4);
    if (d.indexOf('20') === 0 && d.length === 12) d = '0' + d.slice(2);
    return d;
  }
  function validPhone(p) { return /^01[0125]\d{8}$/.test(p); }

  function checkStep(i) {
    var miss = [];
    var sec = steps[i];
    var key = sec ? (sec.getAttribute('data-check') || '') : '';

    if (key === 'details') {
      var name = $('#name'), phone = $('#phone'), gov = $('#gov');
      var okName = name && name.value.trim().length >= 2;
      var okPhone = phone && validPhone(normPhone(phone.value));
      var okGov = gov && gov.value;
      setErr('name', !okName); setErr('phone', !okPhone); setErr('gov', !okGov);
      if (!okName) miss.push([t('الاسم', 'your name'), '#name']);
      if (!okPhone) miss.push([t('رقم موبايل صحيح', 'a valid mobile number'), '#phone']);
      if (!okGov) miss.push([t('المحافظة', 'the governorate'), '#gov']);
    }
    if (key === 'unit') {
      var place = $('#place');
      var okPlace = place && place.value.trim().length >= 2;
      setErr('place', !okPlace);
      if (!okPlace) miss.push([t('مكان الوحدة', 'the unit location'), '#place']);
    }
    if (key === 'area') {
      var area = $('#areaNum');
      var okArea = area && Number(area.value) >= 10;
      setErr('area', !okArea);
      if (!okArea) miss.push([t('المساحة', 'the area'), '#areaNum']);
    }
    return miss;
  }

  function showErr(miss) {
    var box = steps[cur] && steps[cur].querySelector('.wiz__err');
    if (!box) return;
    if (!miss.length) { box.hidden = true; box.innerHTML = ''; return; }
    box.hidden = false;
    box.innerHTML = t('لسه محتاجين: ', 'Still needed: ') + miss.map(function (m) {
      return '<a href="' + m[1] + '">' + m[0] + '</a>';
    }).join(t('، ', ', '));
    var first = document.querySelector(miss[0][1]);
    if (first) { first.focus(); first.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
  }

  function next() {
    var miss = checkStep(cur);
    if (miss.length) { showErr(miss); return; }
    showErr([]);
    if (cur < steps.length - 1) show(cur + 1);
  }
  function back() { if (cur > 0) show(cur - 1); }

  /* ---------------- review mirror ---------------- */
  function val(id) {
    var el = document.getElementById(id);
    var v = el ? el.textContent.trim() : '';
    return (v === '—' || v === '-' || v === '–') ? '' : v;
  }
  function clean(list) { return list.filter(function (x) { return x && x !== '—'; }).join(' · '); }
  function setText(id, ar, en) {
    var el = document.getElementById(id);
    if (!el) return;
    var empty = !ar && !en;
    el.textContent = empty ? t('لسه', 'Not filled yet') : t(ar, en);
    el.classList.toggle('is-empty', empty);
    el.setAttribute('data-ar', empty ? 'لسه' : ar);
    el.setAttribute('data-en', empty ? 'Not filled yet' : en);
  }
  function missingAll() {
    var out = [];
    [0, 1, 5].forEach(function (i) { out = out.concat(checkStep(i)); });
    return out;
  }
  function mirror() {
    setText('rvUnit', clean([val('sumUnit')]), clean([val('sumUnit')]));
    setText('rvArea', clean([val('sumArea'), val('sumRooms')]), clean([val('sumArea'), val('sumRooms')]));
    var n = val('sumCount');
    setText('rvItems', (n && n !== '0') ? n + ' ' + t('بند مشمول', 'items included') : '',
                     (n && n !== '0') ? n + ' ' + t('بند مشمول', 'items included') : '');
    setText('rvScope', clean([val('sumScope'), val('sumPricing')]), clean([val('sumScope'), val('sumPricing')]));
    setText('rv3d', val('sum3d'), val('sum3d'));
    var name = ($('#name') && $('#name').value.trim()) || '';
    var phone = ($('#phone') && $('#phone').value.trim()) || '';
    setText('rvContact', clean([name, phone]), clean([name, phone]));

    var dsel = $('#date');
    var dtxt = (dsel && dsel.selectedIndex >= 0) ? dsel.options[dsel.selectedIndex].text : '';
    var rvDate = document.getElementById('rvDate');
    if (rvDate) {
      rvDate.textContent = dtxt || t('أي وقت يناسبنا', 'Any time works');
      rvDate.classList.toggle('is-empty', !dtxt);
    }

    var miss = $('#rvMiss');
    if (!miss) return;
    var m = missingAll();
    miss.classList.toggle('ok', m.length === 0);
    miss.removeAttribute('hidden');
    if (!m.length) {
      miss.innerHTML = t('كل الحقول المطلوبة مكتملة. جاهز تبعت.',
                         'All the required fields are filled. Ready to send.');
    } else {
      miss.innerHTML = t('ناقص: ', 'Still missing: ') + m.map(function (x) {
        return '<a href="' + x[1] + '" style="text-decoration:underline">' + x[0] + '</a>';
      }).join(t('، ', ', '));
    }
  }

  /* ---------------- draft ---------------- */
  function snapshot() {
    var data = { t: Date.now(), step: cur, f: {}, c: {}, items: [] };
    $$('#visitForm input, #visitForm select, #visitForm textarea').forEach(function (el) {
      if (!el.name && !el.id) return;
      if (el.type === 'radio' || el.type === 'checkbox') {
        if (el.name && el.checked) data.c[el.name + '=' + el.value] = 1;
      } else if (el.id) {
        data.f[el.id] = el.value;
      }
    });
    $$('#items .item').forEach(function (row) {
      if (row.classList.contains('on')) data.items.push(row.getAttribute('data-id'));
    });
    return data;
  }
  function save() {
    var saveEl = $('#wizSave');
    try {
      localStorage.setItem(KEY, JSON.stringify(snapshot()));
      if (saveEl) {
        saveEl.classList.add('is-saved');
        saveEl.innerHTML = '<span>' + t('اتحفظ على جهازك', 'Saved on your device') + '</span>';
        setTimeout(function () {
          saveEl.classList.remove('is-saved');
          saveEl.innerHTML = '<span>' + t('بيتحفظ وانت بتكتب', 'Saves as you type') + '</span>';
        }, 1600);
      }
    } catch (e) { /* private mode — the form still works */ }
  }
  function debounceSave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(save, 450);
  }
  function restore() {
    var raw = null;
    try { raw = localStorage.getItem(KEY); } catch (e) { return null; }
    if (!raw) return null;
    var d;
    try { d = JSON.parse(raw); } catch (e) { return null; }
    if (!d || !d.f) return null;
    var touched = Object.keys(d.f).some(function (k) { return d.f[k]; }) || (d.items || []).length;
    if (!touched) return null;

    Object.keys(d.f).forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      if (el.tagName === 'SELECT') {
        var has = $$('option', el).some(function (o) { return o.value === d.f[id]; });
        if (!has) return;
      }
      el.value = d.f[id];
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    });
    Object.keys(d.c || {}).forEach(function (k) {
      var p = k.split('=');
      var el = document.querySelector('input[name="' + p[0] + '"][value="' + p[1] + '"]');
      if (!el) return;
      el.checked = true;
      el.dispatchEvent(new Event('change', { bubbles: true }));
    });
    $$('#items .item').forEach(function (row) {
      var id = row.getAttribute('data-id');
      var want = (d.items || []).indexOf(id) > -1;
      var on = row.classList.contains('on');
      if (want !== on) {
        var head = row.querySelector('[data-act="toggle"]');
        if (head) head.click();
      }
    });
    return d;
  }
  function clearDraft() {
    try { localStorage.removeItem(KEY); } catch (e) {}
  }


  /* ---------------- print the request as a clean sheet ---------------- */
  function fv(id) { var el = document.getElementById(id); return el ? String(el.value || '').trim() : ''; }
  function st(id) {
    var el = document.getElementById(id);
    return (el && el.selectedIndex >= 0) ? el.options[el.selectedIndex].text : '';
  }
  function pick(id) {
    var v = st(id);
    return /^(اختر|Choose|—)/.test(v) ? '' : v;
  }
  function chips(name) {
    return $$('input[name="' + name + '"]:checked').map(function (el) {
      var l = el.closest('label');
      var span = l ? l.querySelector('span') : null;
      return span ? span.textContent.trim() : '';
    }).filter(Boolean).join(t('، ', ', '));
  }
  function printItems() {
    return $$('#items .item').map(function (row) {
      var nameEl = row.querySelector('.item__name');
      var name = nameEl ? nameEl.textContent.replace(/^\s*\d+\.\s*/, '').trim() : '';
      var sel = row.querySelector('.item__body select');
      var spec = (sel && sel.value !== '') ? sel.options[sel.selectedIndex].text : '';
      var noteEl = row.querySelector('.item__body input[data-k="note"]');
      return { name: name, on: row.classList.contains('on'), spec: spec, note: noteEl ? noteEl.value.trim() : '' };
    });
  }
  function printDate() {
    var d = new Date();
    try {
      return d.toLocaleDateString(isEn() ? 'en-GB' : 'ar-EG-u-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' });
    } catch (e) { return d.toISOString().slice(0, 10); }
  }
  function refLine() {
    var d = new Date();
    var ymd = String(d.getFullYear()) +
              String(d.getMonth() + 1).padStart(2, '0') +
              String(d.getDate()).padStart(2, '0');
    var raw = String(fv('phone') || '').replace(/[\u0660-\u0669\u06F0-\u06F9]/g, function (ch) {
      var c = ch.charCodeAt(0);
      return String(c >= 0x06F0 ? c - 0x06F0 : c - 0x0660);
    });
    var digits = raw.replace(/\D/g, '');
    var tail = digits.length >= 4 ? digits.slice(-4) : '0000';
    return 'IB-' + ymd + '-' + tail;
  }
  function renderPrint() {
    var box = $('#printsheet');
    if (!box) return;
    var rows = printItems();
    var on = rows.filter(function (r) { return r.on; });
    var off = rows.filter(function (r) { return !r.on; });
    var dash = '—';
    var h = [];

    h.push('<div class="psheet">');

    /* ---------- hero band ---------- */
    h.push('<header class="psheet__hero">');
    h.push('<div class="psheet__hero-top">');
    h.push('<div class="psheet__id">' +
           '<img src="assets/img/logo-mark-128.png" alt="IS BUILT">' +
           '<div><b>IS BUILT</b><span>' +
           t('تصميم · تشطيب · إنشاء', 'Design · Finishing · Construction') + '</span></div></div>');
    h.push('<div class="psheet__doc"><h1>' + t('طلب معاينة ومقايسة أولية', 'Site visit and preliminary estimate') + '</h1>' +
           '<p>' + t('رقم الطلب', 'Ref') + ' <b><span class="ltr">' + refLine() + '</span></b></p>' +
           '<p>' + t('تاريخ الطباعة', 'Printed') + ': ' + printDate() + '</p></div>');
    h.push('</div>');

    h.push('<div class="psheet__stats">');
    h.push('<div class="psheet__stat"><span>' + t('المساحة', 'Area') + '</span><b>' +
           (fv('areaNum') || '0') + t(' م²', ' m²') + '</b></div>');
    h.push('<div class="psheet__stat"><span>' + t('نطاق التعاقد', 'Scope') + '</span><b>' +
           (val('sumScope') || dash) + '</b></div>');
    h.push('<div class="psheet__stat"><span>' + t('البنود المشمولة', 'Items included') + '</span><b><em>' +
           on.length + '</em>' + t(' من ', ' of ') + rows.length + '</b></div>');
    h.push('<div class="psheet__stat"><span>' + t('الميعاد المفضل', 'Preferred visit') + '</span><b>' +
           (st('date') || t('أي وقت يناسبنا', 'Any time works')) + '</b></div>');
    h.push('</div>');
    h.push('</header>');

    /* ---------- body: two balanced columns ---------- */
    h.push('<div class="psheet__body">');

    h.push('<section><h2>' + t('بيانات العميل', 'Client') + '</h2><dl>');
    h.push('<dt>' + t('الاسم', 'Name') + '</dt><dd>' + (fv('name') || dash) + '</dd>');
    h.push('<dt>' + t('الموبايل', 'Mobile') + '</dt><dd><span class="ltr">' + (fv('phone') || dash) + '</span></dd>');
    h.push('<dt>' + t('المحافظة', 'Governorate') + '</dt><dd>' + (st('gov') || dash) + '</dd>');
    h.push('</dl>');

    h.push('<h2>' + t('التعاقد والتصميم', 'Contract and design') + '</h2><dl>');
    h.push('<dt>' + t('نطاق التعاقد', 'Scope') + '</dt><dd>' + (val('sumScope') || dash) + '</dd>');
    h.push('<dt>' + t('المحاسبة', 'Pricing') + '</dt><dd>' + (val('sumPricing') || dash) + '</dd>');
    h.push('<dt>' + t('تصميم 3D', '3D design') + '</dt><dd>' + (val('sum3d') || dash) + '</dd>');
    h.push('</dl></section>');

    h.push('<section><h2>' + t('الوحدة', 'The unit') + '</h2><dl>');
    h.push('<dt>' + t('المكان', 'Location') + '</dt><dd>' + (fv('place') || dash) + '</dd>');
    h.push('<dt>' + t('نوع المشروع', 'Project type') + '</dt><dd>' + (pick('type') || dash) + '</dd>');
    h.push('<dt>' + t('الدور', 'Floor') + '</dt><dd>' + (fv('floor') || dash) + '</dd>');
    h.push('<dt>' + t('المساحة', 'Area') + '</dt><dd>' + ((fv('areaNum') || '0') + t(' م²', ' m²')) + '</dd>');
    h.push('<dt>' + t('حالة الاستلام', 'Condition') + '</dt><dd>' + (pick('cond') || dash) + '</dd>');
    h.push('<dt>' + t('التقسيم', 'Layout') + '</dt><dd>' + ([pick('rooms'), pick('baths')].filter(Boolean).join(t(' — ', ' — ')) || dash) + '</dd>');
    h.push('<dt>' + t('الأسانسير', 'Lift') + '</dt><dd>' + (chips('lift') || dash) + '</dd>');
    h.push('<dt>' + t('الخدمات', 'Utilities') + '</dt><dd>' + (chips('util') || dash) + '</dd>');
    h.push('</dl>');
    if (fv('notes')) {
      h.push('<h2>' + t('ملاحظات العميل', 'Client notes') + '</h2><p>' + fv('notes') + '</p>');
    }
    h.push('</section>');

    h.push('</div>'); /* /body */

    /* ---------- items ---------- */
    h.push('<section class="psheet__items"><h2>' +
           t('البنود المشمولة', 'Work items included') +
           '<i>' + t(on.length + ' من ' + rows.length, on.length + ' of ' + rows.length) + '</i></h2>');
    if (!on.length) {
      h.push('<p class="psheet__note-line">' + t('كل البنود اتشالت، وتتحدد في الزيارة.', 'Every item was removed and is to be agreed on the visit.') + '</p>');
    } else {
      if (off.length) {
        h.push('<p class="psheet__note-line">' + t('غير مشمول: ', 'Not included: ') +
               off.map(function (r) { return r.name; }).join(t('، ', ', ')) + '</p>');
      }
      h.push('<ul>');
      on.forEach(function (r) {
        var spec = [r.spec, r.note].filter(Boolean).join(' — ');
        h.push('<li><b>' + r.name + '</b>' + (spec ? ' <i>' + spec + '</i>' : '') + '</li>');
      });
      h.push('</ul>');
    }
    h.push('</section>');

    /* ---------- signature ---------- */
    h.push('<div class="psheet__sign">');
    h.push('<div><span>' + t('المهندس المسؤول', 'Responsible engineer') + '</span><em>' + t('التوقيع', 'Signature') + '</em></div>');
    h.push('<div><span>' + t('العميل', 'Client') + '</span><em>' + t('التوقيع', 'Signature') + '</em></div>');
    h.push('<div><span>' + t('رقم الطلب', 'Reference') + '</span><b class="psheet__ref ltr">' + refLine() + '</b></div>');
    h.push('</div>');

    /* ---------- closing ---------- */
    h.push('<footer class="psheet__close">');
    h.push('<p class="psheet__promise">' + t('الزيارة والمقايسة الأولية مجانًا · بنرد على كل طلب خلال ٢٤ ساعة',
                                             'The visit and the first estimate are free · every request answered within 24 hours') + '</p>');
    h.push('<p class="psheet__contact">' +
           '<span class="ltr">0127 117 9643</span> · <span class="ltr">0155 800 4815</span> · <span class="ltr">isbuiltofficial@gmail.com</span> · ' +
           t('مدينة السادات و6 أكتوبر — مصر', 'Sadat City & 6th of October — Egypt') + '</p>');
    h.push('</footer>');
    h.push('<p class="psheet__foot"><span>IS BUILT · <span class="ltr">isbuilt-website.github.io/Isbuilt</span></span>' +
           '<span>' + t('ملخص طلب — ', 'Request summary — ') + printDate() + '</span></p>');

    h.push('</div>');
    box.innerHTML = h.join('');
  }
  function doPrint() {
    renderPrint();
    setTimeout(function () { window.print(); }, 150);
  }

  /* the print sheet is also the source of the PDF file shared on WhatsApp */
  window.ISB_ref = refLine;
  window.ISB_buildSheet = function () { renderPrint(); return document.getElementById('printsheet'); };
  window.ISB_briefName = function () {
    return 'IS-BUILT-request-' + String(refLine()).replace(/[^A-Za-z0-9-]/g, '') + '.pdf';
  };

  /* ---------------- wiring ---------------- */
  function bind() {
    var form = $('#visitForm');
    if (!form) return;

    form.addEventListener('click', function (e) {
      var n = e.target.closest('[data-next]');
      var b = e.target.closest('[data-back]');
      if (n) { e.preventDefault(); next(); return; }
      if (b) { e.preventDefault(); back(); return; }
      var g = e.target.closest('[data-goto]');
      if (g) { e.preventDefault(); show(Number(g.getAttribute('data-goto')) - 1); }
    });

    form.addEventListener('input', debounceSave);
    form.addEventListener('change', function () { debounceSave(); if (cur === steps.length - 1) { mirror(); if (window.ISB_onReviewEdit) { try { window.ISB_onReviewEdit(); } catch (e) {} } } });

    form.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      var tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'textarea' || tag === 'button') return;
      if (cur < steps.length - 1) { e.preventDefault(); next(); }
    });

    // guard the real submit: send the client to the step that is missing something
    form.addEventListener('submit', function (e) {
      var miss = missingAll();
      if (miss.length) {
        e.preventDefault();
        e.stopImmediatePropagation();
        var stepOf = { '#place': 0, '#areaNum': 1, '#name': 5, '#phone': 5, '#gov': 5 };
        var target = stepOf[miss[0][1]];
        if (target === undefined) target = 0;
        show(target);
        setTimeout(function () { showErr([miss[0]]); }, 320);
        return;
      }
      clearDraft();
      setTimeout(function () {
        var saveEl = $('#wizSave');
        if (saveEl) saveEl.innerHTML = '<span>' + t('الطلب اتجهّز', 'Request prepared') + '</span>';
      }, 60);
    }, true);

    var p1 = $('#printBtn'), p2 = $('#printBtn2');
    if (p1) p1.addEventListener('click', doPrint);
    if (p2) p2.addEventListener('click', doPrint);

    var reset = $('#draftReset');
    if (reset) reset.addEventListener('click', function () { clearDraft(); location.reload(); });

    var lb = $('#langBtn');
    if (lb) lb.addEventListener('click', function () { setTimeout(refresh, 30); setTimeout(mirror, 60); });

    var sum = $('#summary');
    if (sum && 'MutationObserver' in window) {
      new MutationObserver(function () { if (cur === steps.length - 1) mirror(); })
        .observe(sum, { childList: true, subtree: true, characterData: true });
    }

    // deep link: ?step=N
    var m = /[?&]step=(\d+)/.exec(location.search);
    if (m) show(Math.max(0, Number(m[1]) - 1), true);
  }

  /* ---------------- demo state for screenshots (?demo=1) ---------------- */
  function demo() {
    if (!/[?&]demo=1/.test(location.search)) return;
    setTimeout(function () {
      function set(id, v) {
        var el = document.getElementById(id);
        if (!el) return;
        el.value = v;
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
      }
      set('place', '6 أكتوبر — الحي المتميز');
      set('floor', 'الثالث');
      ['type', 'cond', 'rooms', 'baths'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el && el.options.length > 1) { el.selectedIndex = 1; el.dispatchEvent(new Event('change', { bubbles: true })); }
      });
      var lift = $('input[name="lift"]'); if (lift) { lift.checked = true; lift.dispatchEvent(new Event('change', { bubbles: true })); }
      $$('input[name="util"]').slice(0, 2).forEach(function (el) { if (el.value !== 'none') { el.checked = true; el.dispatchEvent(new Event('change', { bubbles: true })); } });
      set('notes', 'الوحدة فاضية، وبنفضّل نبدأ بعد العيد.');
      var gov = $('#gov');
      if (gov && gov.options.length > 2) { gov.selectedIndex = 2; gov.dispatchEvent(new Event('change', { bubbles: true })); }
      set('name', 'أحمد محمود');
      set('phone', '01012345678');
      var rows = $$('#items .item__row');
      [19].forEach(function (i) { if (rows[i]) rows[i].click(); });
      var d = $('#date');
      if (d && d.options.length > 2) { d.selectedIndex = 1; d.dispatchEvent(new Event('change', { bubbles: true })); }
      var m = /[?&]step=(\d+)/.exec(location.search);
      show(m ? Number(m[1]) - 1 : 0, true);
      setTimeout(mirror, 100);
    }, 450);
  }

  function boot() {
    if (!steps.length) return;
    var d = restore();
    if (d) {
      var bar = $('#draftBar');
      if (bar) bar.removeAttribute('hidden');
      show(Math.min(steps.length - 1, Math.max(0, d.step || 0)), true);
    } else {
      show(0, true);
    }
    bind();
    demo();
    if (/[?&]print=1/.test(location.search)) { setTimeout(doPrint, 900); }
    if (/[?&]sheet=1/.test(location.search)) { setTimeout(renderPrint, 1400); }
    refresh();
  }

  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', boot); }
  else { boot(); }
})();
