/* IS BUILT — صفحة طلب الزيارة / visit request page (no framework, no build step) */
(function () {
  'use strict';

  var root = document.documentElement;
  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var LANG_KEY = 'isbuilt-lang';
  var V = (typeof ISB_VISIT !== 'undefined') ? ISB_VISIT : { items: [], units: {}, scope: [], pricing: [], design: [], styles: [], conditions: [], rooms: [], bathrooms: [], utilities: [] };
  var lang = 'ar';

  function isEn() { return lang === 'en'; }
  function t(ar, en) { return isEn() ? en : ar; }
  function txt(o) { return o ? (isEn() ? o.en : o.ar) : ''; }

  /* ---------- state (source of truth, survives language switch) ---------- */
  var S = {
    scope: 'full',
    pricing: 'costplus',
    d3: false,
    design: 'with_exec',
    style: 'modern',
    lift: 'yes',
    utils: [],
    area: 150,
    items: {}
  };
  (V.items || []).forEach(function (it) {
    S.items[it.id] = { on: true, open: false, spec: '', note: '' };
  });

  /* =================================================================
     1. Bilingual text (Arabic in the HTML, English in data-en)
     ================================================================= */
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
    document.title = isEn()
      ? 'Request a site visit & preliminary estimate — IS BUILT'
      : 'طلب زيارة ومقايسة أولية — IS BUILT';

    if (window.ISB_socialRender) { window.ISB_socialRender(); }
  }

  /* =================================================================
     2. Contact helpers
     ================================================================= */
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
  function mailSubject() {
    return isEn() ? 'Site visit request — IS BUILT' : 'طلب زيارة موقع — IS BUILT';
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

  /* =================================================================
     3. Renderers
     ================================================================= */
  function optionRow(label) {
    var o = document.createElement('option');
    o.value = label.v !== undefined ? label.v : '';
    o.textContent = txt(label);
    return o;
  }

  function fillSelect(sel, rows, firstAr, firstEn, keepValue) {
    if (!sel) return;
    var cur = keepValue ? sel.value : '';
    sel.innerHTML = '';
    var o = document.createElement('option');
    o.value = '';
    o.textContent = isEn() ? firstEn : firstAr;
    sel.appendChild(o);
    rows.forEach(function (r) { sel.appendChild(optionRow(r)); });
    if (cur) { sel.value = cur; }
  }

  function buildSelects() {
    var govs = (ISB.governorates || []).map(function (g) { return { v: g[0], ar: g[0], en: g[1] }; });
    var types = (ISB.projectTypes || []).map(function (g) { return { v: g[0], ar: g[0], en: g[1] }; });
    fillSelect($('#gov'), govs, 'اختر المحافظة', 'Choose governorate', true);
    fillSelect($('#type'), types, 'اختر النوع', 'Choose type', true);
    fillSelect($('#cond'), V.conditions || [], 'اختر الحالة', 'Choose condition', true);
    fillSelect($('#rooms'), V.rooms || [], 'اختر التقسيم', 'Choose layout', true);
    fillSelect($('#baths'), V.bathrooms || [], 'اختر العدد', 'Choose number', true);
  }

  function buildDateOptions() {
    var sel = $('#date');
    if (!sel) return;
    var cur = sel.value;
    sel.innerHTML = '';
    var o0 = document.createElement('option');
    o0.value = '';
    o0.textContent = isEn() ? 'Any day that suits you' : 'أي ميعاد يناسبكم';
    sel.appendChild(o0);

    var fmt;
    try {
      fmt = new Intl.DateTimeFormat(isEn() ? 'en-GB' : 'ar-EG-u-nu-latn',
        { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    } catch (e) { fmt = null; }

    var base = new Date();
    base.setHours(12, 0, 0, 0);
    for (var i = 1; i <= 90; i++) {
      var d = new Date(base.getTime() + i * 86400000);
      var iso = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      var o = document.createElement('option');
      o.value = iso;
      o.textContent = fmt ? fmt.format(d) : iso;
      sel.appendChild(o);
    }
    if (cur) { sel.value = cur; }
  }

  function choiceCard(name, value, title, desc, checked, type) {
    var l = document.createElement('label');
    l.className = 'choice';
    l.innerHTML =
      '<input type="' + (type || 'radio') + '" name="' + name + '" value="' + value + '"' + (checked ? ' checked' : '') + '>' +
      '<span class="choice__box"><b>' + title + '</b>' + (desc ? '<small>' + desc + '</small>' : '') + '</span>';
    return l;
  }

  function buildChoices() {
    var sc = $('#scopeChoices');
    if (sc) {
      sc.innerHTML = '';
      (V.scope || []).forEach(function (o) {
        sc.appendChild(choiceCard('scope', o.v, txt(o), txt({ ar: o.arD, en: o.enD }), S.scope === o.v));
      });
    }
    var pr = $('#pricingChoices');
    if (pr) {
      pr.innerHTML = '';
      (V.pricing || []).forEach(function (o) {
        pr.appendChild(choiceCard('pricing', o.v, txt(o), txt({ ar: o.arD, en: o.enD }), S.pricing === o.v));
      });
    }
    var ds = $('#designChoices');
    if (ds) {
      ds.innerHTML = '';
      (V.design || []).forEach(function (o) {
        ds.appendChild(choiceCard('design', o.v, txt(o), txt({ ar: o.arD, en: o.enD }), S.design === o.v));
      });
    }
    var st = $('#styleChips');
    if (st) {
      st.innerHTML = '';
      (V.styles || []).forEach(function (o) {
        var l = document.createElement('label');
        l.className = 'chip';
        l.innerHTML = '<input type="radio" name="style" value="' + o.v + '"' + (S.style === o.v ? ' checked' : '') + '><span>' + txt(o) + '</span>';
        st.appendChild(l);
      });
    }
    var lf = $('#liftChips');
    if (lf) {
      lf.innerHTML = '';
      [{ v: 'yes', ar: 'يوجد', en: 'Yes' }, { v: 'no', ar: 'مفيش', en: 'No' }].forEach(function (o) {
        var l = document.createElement('label');
        l.className = 'chip';
        l.innerHTML = '<input type="radio" name="lift" value="' + o.v + '"' + (S.lift === o.v ? ' checked' : '') + '><span>' + txt(o) + '</span>';
        lf.appendChild(l);
      });
    }
    var ut = $('#utilChips');
    if (ut) {
      ut.innerHTML = '';
      var rows = (V.utilities || []).concat([{ v: 'none', ar: 'لا توجد خدمات', en: 'None connected' }]);
      rows.forEach(function (o) {
        var on = (o.v === 'none') ? (S.utils.indexOf('none') > -1) : (S.utils.indexOf(o.v) > -1);
        var l = document.createElement('label');
        l.className = 'chip';
        l.innerHTML = '<input type="checkbox" name="util" value="' + o.v + '"' + (on ? ' checked' : '') + '><span>' + txt(o) + '</span>';
        ut.appendChild(l);
      });
    }
  }

  function buildItems() {
    var box = $('#items');
    if (!box) return;
    box.innerHTML = '';
    (V.items || []).forEach(function (it, i) {
      var st = S.items[it.id];
      var row = document.createElement('div');
      row.className = 'item' + (st.on ? ' on' : '');
      row.setAttribute('data-id', it.id);

      var head = '' +
        '<div class="item__row" data-act="toggle">' +
          '<span class="item__chk"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6L9 17l-5-5"/></svg></span>' +
          '<span class="item__name">' + (i + 1) + '. ' + txt(it) + '</span>' +
        '</div>' +
        ((it.spec || it.note)
          ? '<button type="button" class="item__specbtn" data-act="spec">' + t('تحديد المواصفات', 'Set the spec') + '</button>'
          : '');

      var body = '';
      if (it.spec || it.note) {
        body = '<div class="item__body" hidden>';
        if (it.spec) {
          body += '<div class="field"><label>' + txt(it.spec) + '</label><select data-k="spec">';
          body += '<option value="">' + t('اختر', 'Choose') + '</option>';
          (it.spec.opts || []).forEach(function (o, oi) {
            body += '<option value="' + oi + '"' + (String(st.spec) === String(oi) ? ' selected' : '') + '>' + txt(o) + '</option>';
          });
          body += '</select></div>';
        }
        if (it.note) {
          body += '<div class="field"><label>' + t('تفاصيل مختصرة (اختياري)', 'Short details (optional)') + '</label>' +
                  '<input type="text" data-k="note" value="' + (st.note || '').replace(/"/g, '&quot;') + '" placeholder="' +
                  t('مثال: فتح المطبخ على الريسبشن', 'e.g. open the kitchen to the living room') + '"></div>';
        }
        body += '</div>';
      }

      row.innerHTML = head + body;
      box.appendChild(row);
    });
    syncItems();
  }

  function syncItems() {
    var n = 0;
    (V.items || []).forEach(function (it) {
      var st = S.items[it.id];
      var row = $('.item[data-id="' + it.id + '"]');
      if (!row) return;
      if (st.on) n++;
      row.classList.toggle('on', !!st.on);
      row.classList.toggle('is-open', !!(st.on && st.open));
      var body = $('.item__body', row);
      if (body) { if (st.on && st.open) { body.removeAttribute('hidden'); } else { body.setAttribute('hidden', ''); } }
      var specBtn = $('.item__specbtn', row);
      if (specBtn) {
        if (st.on) { specBtn.removeAttribute('hidden'); } else { specBtn.setAttribute('hidden', ''); }
        specBtn.textContent = st.open ? t('إخفاء المواصفات', 'Hide the spec') : t('تحديد المواصفات', 'Set the spec');
      }
    });
    var cnt = $('#itemCount');
    if (cnt) cnt.textContent = isEn() ? (n + ' of ' + (V.items || []).length + ' included') : (n + ' من ' + (V.items || []).length + ' بند مشمول');
  }

  /* =================================================================
     4. Summary
     ================================================================= */
  function findRow(list, v) {
    var out = null;
    (list || []).forEach(function (o) { if (o.v === v) { out = o; } });
    return out;
  }

  function updateSummary() {
    var scopeRow = findRow(V.scope, S.scope);
    var priceRow = findRow(V.pricing, S.pricing);
    var designRow = findRow(V.design, S.design);
    var styleRow = findRow(V.styles, S.style);

    setDD('#sumScope', scopeRow ? txt(scopeRow) : '');
    setDD('#sumPricing', (S.scope === 'full' && priceRow)
      ? txt(priceRow)
      : t('إشراف فقط — الزيارات بالاتفاق', 'Supervision only — visits agreed'));

    var d3 = '—';
    if (S.d3) { d3 = (designRow ? txt(designRow) : '') + (styleRow ? ' — ' + txt(styleRow) : ''); }
    setDD('#sum3d', S.d3 ? d3 : t('غير مطلوب', 'Not requested'));

    var place = ($('#place') ? $('#place').value.trim() : '');
    var floor = ($('#floor') ? $('#floor').value.trim() : '');
    var typeSel = $('#type');
    var typeTxt = typeSel && typeSel.value ? typeSel.options[typeSel.selectedIndex].text : '';
    var unitBits = [];
    if (place) unitBits.push(place);
    if (floor) unitBits.push(t('دور ', 'floor ') + floor);
    if (typeTxt) unitBits.push(typeTxt);
    setDD('#sumUnit', unitBits.length ? unitBits.join(' · ') : '');

    var condSel = $('#cond');
    var condTxt = condSel && condSel.value ? condSel.options[condSel.selectedIndex].text : '';
    var areaTxt = S.area ? (S.area + ' ' + t('م²', 'm²')) : '';
    setDD('#sumArea', [areaTxt, condTxt].filter(Boolean).join(' — '));

    var roomsSel = $('#rooms'), bathsSel = $('#baths');
    var roomsTxt = roomsSel && roomsSel.value ? roomsSel.options[roomsSel.selectedIndex].text : '';
    var bathsTxt = bathsSel && bathsSel.value ? bathsSel.options[bathsSel.selectedIndex].text : '';
    setDD('#sumRooms', [roomsTxt, bathsTxt].filter(Boolean).join(' · '));

    var chosen = (V.items || []).filter(function (it) { return S.items[it.id] && S.items[it.id].on; });
    var list = $('#sumList');
    if (list) {
      list.innerHTML = '';
      if (chosen.length && chosen.length === (V.items || []).length) {
        var li0 = document.createElement('li');
        li0.textContent = t('كل بنود التشطيب مشمولة', 'Every finishing item is included');
        list.appendChild(li0);
      } else {
        chosen.forEach(function (it) {
          var li = document.createElement('li');
          li.textContent = txt(it);
          list.appendChild(li);
        });
      }
    }
    var empty = $('#sumEmpty');
    if (empty) { if (chosen.length) { empty.setAttribute('hidden', ''); } else { empty.removeAttribute('hidden'); } }

    var count = $('#sumCount');
    if (count) count.textContent = String(chosen.length);
    var mb = $('#mbarTxt');
    if (mb) {
      mb.innerHTML = '<b>' + chosen.length + '</b> ' + t('بند', 'items') + ' · <b>' + (S.area || 0) + '</b> ' + t('م²', 'm²');
    }
  }

  function setDD(sel, value) {
    var el = $(sel);
    if (!el) return;
    if (value) { el.textContent = value; el.classList.remove('empty'); }
    else { el.textContent = '—'; el.classList.add('empty'); }
  }

  /* =================================================================
     5. Compose the WhatsApp message
     ================================================================= */
  function selText(id) {
    var el = document.getElementById(id);
    if (!el || !el.value || el.selectedIndex < 0) return '';
    return el.options[el.selectedIndex].text;
  }

  function composeMessage() {
    var name = $('#name').value.trim();
    var phone = normalizePhone($('#phone').value);
    var gov = selText('gov');
    var dateVal = selText('date');
    var notes = $('#notes').value.trim();
    var place = $('#place').value.trim();
    var floor = $('#floor').value.trim();
    var type = selText('type');
    var cond = selText('cond');
    var rooms = selText('rooms');
    var baths = selText('baths');
    var scopeRow = findRow(V.scope, S.scope);
    var priceRow = findRow(V.pricing, S.pricing);
    var designRow = findRow(V.design, S.design);
    var styleRow = findRow(V.styles, S.style);
    var liftRow = findRow([{ v: 'yes', ar: 'يوجد', en: 'Yes' }, { v: 'no', ar: 'مفيش', en: 'No' }], S.lift);
    var utilsTxt = S.utils.map(function (v) {
      var r = findRow((V.utilities || []).concat([{ v: 'none', ar: 'لا توجد خدمات', en: 'None connected' }]), v);
      return r ? txt(r) : '';
    }).filter(Boolean).join(t('، ', ', ')) || t('غير محدد', 'not specified');

    var chosen = (V.items || []).filter(function (it) { return S.items[it.id] && S.items[it.id].on; });
    var dash = '—';
    var lines = [];
    var L = isEn();

    var ref = (typeof window.ISB_ref === 'function') ? window.ISB_ref() : '';
    lines.push(L ? '*Site visit request — IS BUILT*' : '*طلب زيارة موقع — IS BUILT*');
    if (ref) lines.push((L ? 'Request no. ' : 'رقم الطلب: ') + ref);
    lines.push('━━━━━━━━━━━━━━');
    lines.push(L ? '*1. Client*' : '*١. بيانات العميل*');
    lines.push('• ' + (L ? 'Name: ' : 'الاسم: ') + name);
    lines.push('• ' + (L ? 'Mobile: ' : 'الموبايل: ') + phone);
    lines.push('• ' + (L ? 'Governorate: ' : 'المحافظة: ') + (gov || dash));
    if (dateVal) lines.push('• ' + (L ? 'Preferred date: ' : 'الميعاد المفضل: ') + dateVal);
    if (notes) lines.push('• ' + (L ? 'Notes: ' : 'ملاحظات: ') + notes);

    lines.push('');
    lines.push(L ? '*2. Contract*' : '*٢. نطاق التعاقد*');
    var scopeLine = scopeRow ? txt(scopeRow) : dash;
    if (S.scope === 'full' && priceRow) scopeLine += ' — ' + txt(priceRow);
    lines.push('• ' + scopeLine);

    lines.push('');
    lines.push(L ? '*3. 3D design*' : '*٣. التصميم 3D*');
    if (S.d3) {
      lines.push('• ' + (designRow ? txt(designRow) : '') + (styleRow ? ' — ' + txt(styleRow) : ''));
    } else {
      lines.push('• ' + (L ? 'Not requested' : 'غير مطلوب'));
    }

    lines.push('');
    lines.push(L ? '*4. The unit*' : '*٤. بيانات الوحدة*');
    lines.push('• ' + (L ? 'Location: ' : 'المكان: ') + (place || dash) + (floor ? ' — ' + (L ? 'floor ' : 'دور ') + floor : ''));
    if (type) lines.push('• ' + (L ? 'Project type: ' : 'نوع المشروع: ') + type);
    lines.push('• ' + (L ? 'Lift: ' : 'أسانسير: ') + (liftRow ? txt(liftRow) : dash));
    lines.push('• ' + (L ? 'Utilities: ' : 'الخدمات: ') + utilsTxt);
    lines.push('• ' + (L ? 'Area: ' : 'المساحة: ') + (S.area || 0) + (L ? ' m²' : ' م²') + (cond ? ' — ' + cond : ''));
    var layoutBits = [rooms, baths].filter(Boolean).join(' — ');
    lines.push('• ' + (L ? 'Layout: ' : 'التقسيم: ') + (layoutBits || dash));

    lines.push('');
    var allItems = V.items || [];
    var removed = allItems.filter(function (it) { return !(S.items[it.id] && S.items[it.id].on); });
    lines.push((L ? '*5. Work items included (' : '*٥. البنود المشمولة (') + chosen.length + (L ? ' of ' : ' من ') + allItems.length + ')*');
    if (!chosen.length) {
      lines.push('• ' + (L ? 'The client removed every item — to be agreed on site.' : 'العميل شال كل البنود — تتحدد في الزيارة.'));
    } else if (!removed.length) {
      lines.push('• ' + (L ? 'Every finishing item is included.' : 'كل بنود التشطيب مشمولة.'));
    } else if (removed.length <= 10) {
      lines.push('• ' + (L ? 'All items included except: ' : 'كل البنود مشمولة ما عدا: ') +
        removed.map(function (it) { return txt(it); }).join(L ? ', ' : '، '));
    } else {
      chosen.forEach(function (it, i) {
        lines.push((i + 1) + '. ' + txt(it));
      });
    }
    chosen.forEach(function (it) {
      var st = S.items[it.id];
      var parts = [];
      if (st.spec !== '' && st.spec != null && it.spec && it.spec.opts && it.spec.opts[st.spec]) {
        parts.push(txt(it.spec.opts[st.spec]));
      }
      if (st.note) parts.push(st.note);
      if (parts.length) lines.push('◦ ' + txt(it) + ' — ' + parts.join(' — '));
    });
    lines.push('');
    lines.push(L ? 'Sent from the IS BUILT website' : 'مرسل من موقع IS BUILT');
    return lines.join('\n');
  }

  /* =================================================================
     6. Validation
     ================================================================= */
  function setErr(id, on) {
    var f = document.getElementById('f-' + id);
    if (!f) return;
    f.classList.toggle('field--err', !!on);
  }

  function validate() {
    var ok = true, first = null, missing = [];
    var name = $('#name').value.trim();
    var phone = normalizePhone($('#phone').value);
    var gov = $('#gov').value;
    var place = $('#place').value.trim();

    if (name.length < 2) { setErr('name', true); ok = false; first = first || $('#name'); missing.push(t('الاسم', 'name')); } else { setErr('name', false); }
    if (!validPhone(phone)) { setErr('phone', true); ok = false; first = first || $('#phone'); missing.push(t('رقم موبايل صحيح', 'a valid mobile number')); } else { setErr('phone', false); }
    if (!gov) { setErr('gov', true); ok = false; first = first || $('#gov'); missing.push(t('المحافظة', 'governorate')); } else { setErr('gov', false); }
    if (place.length < 2) { setErr('place', true); ok = false; first = first || $('#place'); missing.push(t('مكان الوحدة', 'unit location')); } else { setErr('place', false); }
    if (!(S.area >= 10)) { setErr('area', true); ok = false; first = first || $('#areaNum'); missing.push(t('المساحة', 'area')); } else { setErr('area', false); }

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

  /* =================================================================
     7. Submit
     ================================================================= */
  function showResult(msg) {
    var box = $('#vresult');
    if (box) box.removeAttribute('hidden');
    var pre = $('#preview');
    if (pre) pre.textContent = msg;
  }

  /* =================================================================
     7b. PDF brief -> WhatsApp (share the file, not a text message)
     ================================================================= */
  var LIBS = {
    jspdf: 'https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js',
    h2c: 'https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js'
  };
  var libsReady = null;

  function loadScript(src) {
    return new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = function () { res(); };
      s.onerror = function () { rej(new Error('lib:' + src)); };
      document.head.appendChild(s);
    });
  }
  function ensureLibs() {
    if (libsReady) return libsReady;
    libsReady = Promise.all([loadScript(LIBS.jspdf), loadScript(LIBS.h2c)]);
    return libsReady;
  }

  function setPdfState(kind, html) {
    var box = $('#pdfState');
    if (!box) return;
    if (!html) { box.hidden = true; box.innerHTML = ''; return; }
    box.hidden = false;
    box.className = 'pdfstate pdfstate--' + kind;
    box.innerHTML = html;
  }

  function restore(el, prev) {
    Object.keys(prev).forEach(function (k) { el.style[k] = prev[k]; });
  }

  function buildCanvas() {
    var sheet = (window.ISB_buildSheet ? window.ISB_buildSheet() : document.getElementById('printsheet'));
    if (!sheet) return Promise.reject(new Error('nosheet'));
    var prev = { position: sheet.style.position, left: sheet.style.left, top: sheet.style.top,
                 width: sheet.style.width, display: sheet.style.display, padding: sheet.style.padding,
                 background: sheet.style.background };
    sheet.style.position = 'fixed';
    sheet.style.left = '-12000px';
    sheet.style.top = '0';
    sheet.style.width = '794px';          /* A4 at 96dpi */
    sheet.style.padding = '0';
    sheet.style.background = '#ffffff';
    sheet.style.display = 'block';
    var h = sheet.scrollHeight;
    return window.html2canvas(sheet, {
      scale: 2, backgroundColor: '#ffffff', useCORS: true, logging: false,
      width: 794, height: h, windowWidth: 794, scrollX: 0, scrollY: 0
    }).then(function (cv) { restore(sheet, prev); return cv; },
            function (e) { restore(sheet, prev); throw e; });
  }

  function canvasToPdf(cv) {
    var Ctor = (window.jspdf && window.jspdf.jsPDF) || window.jsPDF;
    if (!Ctor) throw new Error('nojspdf');
    var pdf = new Ctor({ unit: 'mm', format: 'a4', orientation: 'portrait', compress: true });
    var PW = 210, PH = 297;
    var pageHpx = Math.floor(cv.width * (PH / PW));   /* one A4 page in canvas px */
    var pages = Math.max(1, Math.ceil(cv.height / pageHpx));
    for (var i = 0; i < pages; i++) {
      var y = i * pageHpx;
      var h = Math.min(pageHpx, cv.height - y);
      var part = document.createElement('canvas');
      part.width = cv.width;
      part.height = h;
      part.getContext('2d').drawImage(cv, 0, y, cv.width, h, 0, 0, cv.width, h);
      if (i > 0) pdf.addPage();
      pdf.addImage(part.toDataURL('image/jpeg', 0.94), 'JPEG', 0, 0, PW, h * PW / cv.width);
    }
    return pdf.output('blob');
  }

  function download(blob, name) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 20000);
  }

  function canShareFiles(file) {
    try {
      return !!(navigator.canShare && navigator.share && navigator.canShare({ files: [file] }));
    } catch (e) { return false; }
  }

  function makePdf() {
    return ensureLibs().then(buildCanvas).then(canvasToPdf);
  }

  /* ---- send the request PDF to the company by email (FormSubmit, free, real attachment) ---- */
  var EMAIL_ENDPOINT = 'https://formsubmit.co/isbuiltofficial@gmail.com';
  /* fast route: the company's own Google Apps Script web app; when set it replaces FormSubmit */
  var MAIL_API = '';
  var EMAIL_WAIT_MS = 45000;
  var EMAIL_GIVE_UP_MS = 600000;
  var sending = false;
  var sentOnce = false;

  function nextUrl(ref) {
    var q = 'sent.html?ref=' + encodeURIComponent(ref || '');
    try { return new URL(q, location.href).href; }
    catch (e) { return location.origin + location.pathname.replace(/[^/]*$/, '') + q; }
  }

  function emailBody(msg, clientName, ref) {
    var head = (isEn() ? 'Client: ' : 'العميل: ') + (clientName || '') +
               (ref ? '\n' + (isEn() ? 'Request no. ' : 'رقم الطلب: ') + ref : '') + '\n\n';
    return head + String(msg || '').replace(/\*/g, '').replace(/━+/g, '----');
  }

  function apiSend(blob, name, ref, msg, hooks) {
    hooks = hooks || {};
    return new Promise(function (resolve) {
      var reader = new FileReader();
      reader.onerror = function () { resolve({ ok: false, reason: 'read' }); };
      reader.onload = function () {
        var b64 = String(reader.result || '').split(',')[1] || '';
        var payload = {
          lang: isEn() ? 'en' : 'ar',
          name: clientName,
          ref: ref,
          subject: (isEn() ? 'Site visit request — IS BUILT — ' : 'طلب زيارة — IS BUILT — ') + ref,
          body: emailBody(msg),
          filename: name,
          pdf: b64
        };
        var slow = setTimeout(function () { if (hooks.onSlow) hooks.onSlow(); }, 6000);
        fetch(MAIL_API, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload)
        }).then(function (r) { return r.json(); }).then(function (data) {
          clearTimeout(slow);
          if (data && data.ok) resolve({ ok: true, id: data.id || null });
          else resolve({ ok: false, reason: (data && data.error) || 'api' });
        }).catch(function () {
          clearTimeout(slow);
          resolve({ ok: false, reason: 'net' });
        });
      };
      reader.readAsDataURL(blob);
    });
  }

  function emailSend(blob, name, ref, msg, hooks) {
    if (MAIL_API) return apiSend(blob, name, ref, msg, hooks);
    hooks = hooks || {};
    return new Promise(function (resolve) {
      var frameName = 'isb_mail_' + Date.now();
      var frame = document.createElement('iframe');
      frame.name = frameName;
      frame.title = 'request-send';
      frame.style.cssText = 'position:fixed;left:-9999px;top:0;width:2px;height:2px;border:0';
      document.body.appendChild(frame);

      var form = document.createElement('form');
      form.method = 'POST';
      form.action = EMAIL_ENDPOINT;
      form.enctype = 'multipart/form-data';
      form.target = frameName;
      form.style.display = 'none';
      function field(n, v) {
        var i = document.createElement('input');
        i.type = 'hidden'; i.name = n; i.value = v;
        form.appendChild(i);
      }
      var clientName = $('#name').value.trim();
      field('_subject', (isEn() ? 'Site visit request — ' : 'طلب زيارة — ') + clientName +
        (ref ? ' — ' + ref : ''));
      field('_captcha', 'false');
      field('_template', 'table');
      field('_honey', '');
      field('_next', nextUrl(ref));
      field('name', $('#name').value.trim());
      field('phone', normalizePhone($('#phone').value));
      field('reference', ref);
      field('summary', emailBody(msg, clientName, ref));

      var input = document.createElement('input');
      input.type = 'file';
      input.name = 'attachment';
      var attached = false;
      try {
        var dt = new DataTransfer();
        dt.items.add(new File([blob], name, { type: 'application/pdf' }));
        input.files = dt.files;
        attached = !!(input.files && input.files.length);
      } catch (e) { attached = false; }
      form.appendChild(input);

      /* a submission without the file is never sent: the client would lose the brief */
      if (!attached) { resolve({ ok: false, reason: 'nofile' }); return; }
      document.body.appendChild(form);

      var settled = false, slowShown = false;
      var started = Date.now();
      var timer = setInterval(function () {
        var href = '';
        try { href = frame.contentWindow.location.href; } catch (e) { href = ''; }
        if (href && href.indexOf('sent.html') > -1) {
          if (settled) { clearInterval(timer); if (hooks.onLate) hooks.onLate(); return; }
          settled = true; clearInterval(timer); resolve({ ok: true });
          return;
        }
        if (Date.now() - started > EMAIL_GIVE_UP_MS) { clearInterval(timer); return; }
        if (settled) return;
        if (!slowShown && Date.now() - started > 12000) { slowShown = true; if (hooks.onSlow) hooks.onSlow(); }
        if (Date.now() - started > EMAIL_WAIT_MS) {
          settled = true; resolve({ ok: false, pending: true });
        }
      }, 1200);

      try { form.submit(); }
      catch (e) { settled = true; clearInterval(timer); resolve({ ok: false, reason: 'submit' }); }
    });
  }

  function hideResult() {
    var box = $('#vresult');
    if (box) box.hidden = true;
  }

  function setResult(title, line, ref, showRef) {
    var box = $('#vresult');
    if (!box) return;
    box.hidden = false;
    var h = $('#resTitle'), l = $('#resLine'), row = $('#resRefRow'), r = $('#resRef');
    if (h) h.textContent = title;
    if (l) l.textContent = line;
    if (row && r) { if (showRef && ref) { r.textContent = ref; row.hidden = false; } else { row.hidden = true; } }
  }

  function sentState(ref, msg) {
    sentOnce = true;
    setPdfState(null);
    setResult(t('تم إرسال الطلب بنجاح', 'Your request was sent successfully'),
      t('وسيقوم أحد مهندسينا بالتواصل معكم خلال ٢٤ ساعة.', 'One of our engineers will contact you within 24 hours.'), ref, true);
    var note = $('#resNote');
    if (note) note.textContent = t('احتفظ برقم الطلب — تقدر تطبع الملف تحت.',
      'Keep the request number — you can print the file below.');
    var wc = $('#waCopyLink');
    if (wc) wc.href = waHref(msg);
    var box = $('#vresult');
    if (box) box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function sendPendingState(ref, name, msg) {
    setResult(t('الطلب بيتبعت', 'Your request is on its way'),
      t('الخدمة بتاخد وقت أطول من المعتاد. سيب الصفحة مفتوحة — لو ماوصلش إشعار، كلّمنا على 0127 117 9643 أو 0101 360 2941.',
        'The service is slower than usual. Keep this page open — if no confirmation comes, call 0127 117 9643 or 0101 360 2941.'), ref, true);
    var note = $('#resNote');
    if (note) note.textContent = t('بنرد على كل طلب خلال ٢٤ ساعة.', 'We answer every request within 24 hours.');
    setPdfState('wait', '<b>' + t('لسه بيتبعت', 'Still sending') + '</b><span>' +
      t('الملف بيتبعت على إيميل الشركة، بس بياخد وقت. سيب الصفحة مفتوحة.',
        'The file is going to the company by email, but it is slow. Keep this page open.') + '</span>');
  }

  function sendFailedState(ref, name, msg) {
    var blob = pdfBlob;
    setResult(t('مش قادرين نبعت الملف من هنا', 'We could not send the file from here'),
      t('نزّل ملف الـ PDF وابعته على واتساب الشركة على 0127 117 9643 أو 0101 360 2941.', 'Download the PDF and send it on the company WhatsApp at 0127 117 9643 or 0101 360 2941.'), ref, true);
    var note = $('#resNote');
    if (note) note.textContent = t('بنرد على كل طلب خلال ٢٤ ساعة.', 'We answer every request within 24 hours.');
    setPdfState('alt', '<b>' + t('الإرسال ماوصلش', 'The send did not go through') + '</b><span>' +
      t('ده مش خطأ منك. نزّل الملف وابعته على رقم الشركة 0127 117 9643 أو 0101 360 2941.',
        'This is not your fault. Download the file and send it to the company number 0127 117 9643 or 0101 360 2941.') + '</span>' +
      (blob ? '<span class="pdfstate__row"><button type="button" class="btn btn--solid" id="dlBtn">' + t('نزّل ملف الطلب (PDF)', 'Download the request PDF') + '</button></span>' : ''));
    var dl = $('#dlBtn');
    if (dl && blob) dl.addEventListener('click', function () { download(blob, name); });
  }

  /* ---- the PDF shown on step 7, and the exact file that gets shared ---- */
  var pdfBlob = null, pdfUrl = '', pdfBusy = false, pdfQueue = null;

  function setDocSkel(on, msg) {
    var skel = $('#docSkel'), img = $('#docImg');
    if (skel) { skel.hidden = !on; if (msg) skel.innerHTML = '<span>' + msg + '</span>'; }
    if (img && on) img.hidden = true;
  }

  function buildPreview(force) {
    if (pdfBusy) { pdfQueue = force; return; }
    pdfBusy = true;
    setDocSkel(true, t('بنجهّز ملف الـ PDF…', 'Preparing the PDF…'));
    makePdf().then(function (blob) {
      pdfBlob = blob;
      if (pdfUrl) URL.revokeObjectURL(pdfUrl);
      pdfUrl = URL.createObjectURL(blob);
      return buildCanvas().then(function (cv) {
        var img = $('#docImg');
        if (img) { img.src = cv.toDataURL('image/jpeg', 0.9); img.hidden = false; }
        var open = $('#docOpen');
        if (open) { open.href = pdfUrl; open.hidden = false; }
        setDocSkel(false);
      });
    }).catch(function (e) {
      pdfBlob = null;
      setDocSkel(true, t('مش قادرين نعرض الملف هنا. جرّب «اطبع الملخص»، أو افتح الصفحة على Chrome على الموبايل.',
                          'We cannot render the file here. Try “Print the summary”, or open this page in Chrome on a phone.'));
    }).then(function () {
      pdfBusy = false;
      var again = pdfQueue; pdfQueue = null;
      if (again) buildPreview(again);
    });
  }

  var previewTimer = null;
  function schedulePreview(ms) {
    clearTimeout(previewTimer);
    previewTimer = setTimeout(function () { buildPreview(true); }, ms || 700);
  }

  window.ISB_onStep = function (n) { if (n === 7) schedulePreview(350); };
  window.ISB_onReviewEdit = function () { schedulePreview(1100); };

  function send() {
    if (!validate()) {
      var err = $('#formErr');
      if (err) err.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    if (sending) return;
    sending = true;

    var msg = composeMessage();
    var ref = (typeof window.ISB_ref === 'function') ? window.ISB_ref() : '';
    var name = (window.ISB_briefName ? window.ISB_briefName() : 'IS-BUILT-request.pdf');
    var btn = $('#submitBtn');
    var label = btn ? btn.innerHTML : '';
    if (btn) { btn.disabled = true; btn.innerHTML = '<span>' + t('بنبعت الطلب…', 'Sending the request…') + '</span>'; }
    showResult(msg);
    hideResult();
    var wc = $('#waCopyLink');
    if (wc) wc.href = waHref(msg);
    setPdfState('wait', '<b>' + t('بنجهّز الملف ونبعته', 'Preparing the file and sending it') + '</b><span>' +
      t('ثانية واحدة — الملف بيتبعت على إيميل الشركة لوحده، مش محتاج تختار حاجة.',
        'One moment — the file is going to the company by email on its own. Nothing to pick.') + '</span>');

    function done() {
      sending = false;
      if (!btn) return;
      if (sentOnce) {
        btn.disabled = true;
        btn.innerHTML = '<span>' + t('تم إرسال الطلب ✓', 'Request sent ✓') + '</span>';
        return;
      }
      btn.disabled = false;
      btn.innerHTML = label;
    }

    var ready = pdfBlob ? Promise.resolve(pdfBlob) : makePdf().then(function (b) { pdfBlob = b; return b; });

    ready.then(function (blob) {
      return emailSend(blob, name, ref, msg, {
        onSlow: function () {
          setPdfState('wait', '<b>' + t('الإرسال بياخد وقت أطول شوية', 'This is taking a little longer') + '</b><span>' +
            t('سيب الصفحة مفتوحة — الملف لسه بيتبعت. لو حابب، التفاصيل تحت جاهزة كنسخة واتساب.',
              'Keep this page open — the file is still sending. If you prefer, the details below are ready as a WhatsApp copy.') + '</span>');
        },
        onLate: function () { sentState(ref, msg); }
      });
    }).then(function (r) {
      if (r && r.ok) { sentState(ref, msg); }
      else if (r && r.pending) { sendPendingState(ref, name, msg); }
      else { sendFailedState(ref, name, msg); }
    }).catch(function (e) {
      sendFailedState(ref, name, msg);
    }).then(done);
  }

  /* =================================================================
     8. Wiring
     ================================================================= */
  function bindEvents() {
    var form = $('#visitForm');
    if (form) {
      form.addEventListener('submit', function (e) { e.preventDefault(); send(); });
      form.addEventListener('change', function (e) {
        var el = e.target;
        if (!el) return;
        if (el.name === 'scope') { S.scope = el.value; togglePricing(); }
        else if (el.name === 'pricing') { S.pricing = el.value; }
        else if (el.name === 'design') { S.design = el.value; }
        else if (el.name === 'style') { S.style = el.value; }
        else if (el.name === 'lift') { S.lift = el.value; }
        else if (el.name === 'util') {
          var v = el.value;
          if (v === 'none') {
            S.utils = el.checked ? ['none'] : [];
            buildChoices();
          } else {
            S.utils = S.utils.filter(function (x) { return x !== 'none'; });
            if (el.checked) { if (S.utils.indexOf(v) < 0) S.utils.push(v); }
            else { S.utils = S.utils.filter(function (x) { return x !== v; }); }
            var noneBox = $('input[name="util"][value="none"]');
            if (noneBox) noneBox.checked = false;
          }
        }
        updateSummary();
      });

      form.addEventListener('input', function (e) {
        var el = e.target;
        if (!el) return;
        if (el.id === 'areaRange' || el.id === 'areaNum') {
          var v = parseInt(el.value, 10);
          if (isNaN(v)) { v = 0; }
          S.area = v;
          if (el.id === 'areaRange') { $('#areaNum').value = v; }
          else { if (v >= 30 && v <= 1000) { $('#areaRange').value = v; } }
          setErr('area', !(v >= 10));
          updateSummary();
          return;
        }
        if (el.id === 'name') { setErr('name', false); }
        if (el.id === 'phone') { setErr('phone', false); }
        if (el.id === 'place') { setErr('place', false); }
        updateSummary();
      });
    }

    var d3 = $('#d3on');
    if (d3) {
      d3.addEventListener('change', function () {
        S.d3 = d3.checked;
        var p = $('#designPanel');
        if (p) { if (S.d3) { p.removeAttribute('hidden'); } else { p.setAttribute('hidden', ''); } }
        updateSummary();
      });
    }

    var items = $('#items');
    if (items) {
      items.addEventListener('click', function (e) {
        var row = e.target.closest ? e.target.closest('.item') : null;
        if (!row) return;
        var id = row.getAttribute('data-id');
        var spec = e.target.closest('[data-act="spec"]');
        if (spec) {
          S.items[id].open = !S.items[id].open;
          syncItems();
          return;
        }
        var act = e.target.closest('[data-act="toggle"]');
        if (!act) return;
        S.items[id].on = !S.items[id].on;
        syncItems();
        updateSummary();
      });
      items.addEventListener('input', function (e) {
        var row = e.target.closest ? e.target.closest('.item') : null;
        if (!row) return;
        var k = e.target.getAttribute('data-k');
        if (!k) return;
        var id = row.getAttribute('data-id');
        S.items[id][k] = e.target.value;
        syncItems();
        updateSummary();
      });
      items.addEventListener('change', function (e) {
        var row = e.target.closest ? e.target.closest('.item') : null;
        if (!row) return;
        var k = e.target.getAttribute('data-k');
        if (!k) return;
        S.items[row.getAttribute('data-id')][k] = e.target.value;
        syncItems();
        updateSummary();
      });
    }

    var allBtn = $('#allBtn');
    if (allBtn) {
      allBtn.addEventListener('click', function () {
        (V.items || []).forEach(function (it) { S.items[it.id].on = true; });
        syncItems(); updateSummary();
      });
    }
    var noneBtn = $('#noneBtn');
    if (noneBtn) {
      noneBtn.addEventListener('click', function () {
        (V.items || []).forEach(function (it) { S.items[it.id].on = false; });
        syncItems(); updateSummary();
      });
    }

    var top = $('#submitTop');
    if (top) {
      top.addEventListener('click', function () {
        var f = $('#visitForm');
        if (f && f.requestSubmit) { f.requestSubmit(); } else { send(); }
      });
    }

    function legacyCopy(txt) {
      try {
        var ta = document.createElement('textarea');
        ta.value = txt;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-1000px';
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        return ok;
      } catch (e) { return false; }
    }

    document.addEventListener('click', function (e) {
      var c = e.target.closest('[data-copy]');
      if (!c) return;
      e.preventDefault();
      var num = c.getAttribute('data-copy');
      var label = c.getAttribute('data-label') || c.textContent;
      function flash() {
        c.textContent = t('اتنسخ ✓', 'Copied ✓');
        setTimeout(function () { c.textContent = label; }, 1800);
      }
      function selectNumber() {
        var box = c.parentElement ? c.parentElement.querySelector('.sendto__num, b') : null;
        if (box && window.getSelection && document.createRange) {
          var r = document.createRange();
          r.selectNodeContents(box);
          var s = window.getSelection();
          s.removeAllRanges();
          s.addRange(r);
        }
        c.textContent = t('الرقم محدد — اضغط انسخ', 'Number selected — press copy');
        setTimeout(function () { c.textContent = label; }, 2600);
      }
      function fallback() {
        if (!legacyCopy(num)) selectNumber();
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        Promise.race([
          navigator.clipboard.writeText(num),
          new Promise(function (_, rej) { setTimeout(function () { rej(new Error('clip-timeout')); }, 400); })
        ]).then(flash, fallback);
      } else {
        fallback();
      }
    });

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

    var mb = $('#mbarBtn');
    if (mb) {
      mb.addEventListener('click', function () {
        var s = $('#summary');
        if (s) s.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }

  function togglePricing() {
    var wrap = $('#pricingWrap'), note = $('#supNote');
    if (S.scope === 'full') {
      if (wrap) wrap.removeAttribute('hidden');
      if (note) note.setAttribute('hidden', '');
    } else {
      if (wrap) wrap.setAttribute('hidden', '');
      if (note) note.removeAttribute('hidden');
    }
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

  function initMbar() {
    var bar = $('#mbar');
    if (!bar) return;
    var summ = $('#summary');
    function upd() {
      var show = window.innerWidth <= 1024 && window.scrollY > 260;
      if (summ && show) {
        var r = summ.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) { show = false; }
      }
      bar.classList.toggle('show', !!show);
      document.body.classList.toggle('has-mbar', !!show);
    }
    window.addEventListener('scroll', upd, { passive: true });
    window.addEventListener('resize', upd);
    upd();
  }

  /* =================================================================
     9. Boot
     ================================================================= */
  function renderAll() {
    applyText();
    buildSelects();
    buildDateOptions();
    buildChoices();
    buildItems();
    togglePricing();
    var p = $('#designPanel');
    if (p) { if (S.d3) { p.removeAttribute('hidden'); } else { p.setAttribute('hidden', ''); } }
    var d3 = $('#d3on');
    if (d3) d3.checked = !!S.d3;
    if ($('#areaNum')) $('#areaNum').value = S.area;
    if ($('#areaRange')) $('#areaRange').value = Math.min(1000, Math.max(30, S.area || 30));
    updateSummary();
  }

  function initLang() {
    var start = window.__isbLang || root.lang || 'ar';
    if (!window.__isbFromUrl) {
      try { start = localStorage.getItem(LANG_KEY) || start; } catch (e) {}
    }
    if (start !== 'ar' && start !== 'en') start = 'ar';
    lang = start;
    renderAll();

    var btn = $('#langBtn');
    if (btn) {
      btn.addEventListener('click', function () {
        lang = isEn() ? 'ar' : 'en';
        try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
        renderAll();
      });
    }
    root.classList.remove('i18n-pending');
    setTimeout(function () { root.classList.remove('i18n-pending'); }, 300);
  }

  function init() {
    initLang();
    initDrawer();
    bindEvents();
    initMbar();
    var tel = intlPhone();
    $$('a[href^="tel:"]:not([data-tel="alt"])').forEach(function (a) { a.href = 'tel:' + tel; });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
