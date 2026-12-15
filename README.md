# IS BUILT — موقع الشركة / Company website

موقع ثابت (static) بالكامل: HTML + CSS + JavaScript، بدون أي build step وبدون frameworks.
A plain static site. No build step, no framework, no backend.

## الملفات / Files

```
index.html            الصفحة الرئيسية (عربي افتراضيًا + إنجليزي)
visit.html            صفحة طلب الزيارة الكاملة (بنود التشطيب + ملخص حي)
careers.html          صفحة الوظائف (التخصصات + فورم تقديم بيجهّز رسالة واتساب)
.nojekyll             مطلوب لـ GitHub Pages
assets/css/styles.css التنسيقات
assets/css/fonts.css  الخطوط (محليّة، مفيش Google Fonts)
assets/css/visit.css  تنسيقات صفحة طلب الزيارة (وبتخدم صفحة الوظائف كمان)
assets/css/careers.css تنسيقات خاصة بصفحة الوظائف
assets/js/config.js   ← الإعدادات: الرقم، الإيميل، السوشيال، المحافظات، المشاريع
assets/js/social.js   أيقونات فيسبوك/إنستجرام (بتظهر بس لو فيه لينك في config.js)
assets/js/visit-config.js ← بنود التشطيب ونطاق التعاقد وأسعاره (نصوص عربي/إنجليزي)
assets/js/visit.js    تشغيل صفحة طلب الزيارة
assets/js/careers-config.js (فيه formAction لإرسال الطلبات على الإيميل) ← الوظائف وسنين الخبرة في صفحة الوظائف (عربي/إنجليزي)
assets/js/careers.js  تشغيل صفحة الوظائف
assets/js/app.js      تشغيل الموقع (اللغة، الفورم، جاليري المشاريع)
assets/img/           اللوجو والأيقونات
assets/img/projects/  ← حط صور المشاريع هنا
```

## النشر على GitHub Pages / Publishing

1. اعمل repository جديد على GitHub وارفع محتوى الفولدر ده في الـ root (index.html لازم يكون في أول الـ repo، مش جوه فولدر).
2. من الـ repo: **Settings → Pages → Source: Deploy from a branch → Branch: main / (root) → Save**.
3. الموقع هيبقى على `https://<username>.github.io/<repo>/` — كل المسارات نسبية فبيشتغل تحت أي subpath.
4. لو المتصفح مش راضي يرفع ملف `.nojekyll` (ملف مخفي)، اعمل **Add file → Create new file** واسمّه `.nojekyll` وسيبه فاضي. الموقع بيشتغل من غيره برضه لأن مفيش فولدرز بتبدأ بـ `_`.

## تعديل البيانات / What to edit

كل حاجة في `assets/js/config.js`:

- `phone` و `whatsapp` — الرقم المعروض ورقم الواتساب (دولي بدون + وبدون 0).
- `email` — إيميل الشركة (اختياري؛ فاضي = مفيش إيميل على الموقع خالص).
- `governorates` و `projectTypes` — قوائم الفورم.
- `projects` — صور وأسماء المشاريع.
- `social` — لينكات فيسبوك وإنستجرام (أي خانة فاضية = الأيقونة مش بتظهر خالص).

صفحة الوظائف: أسماء الوظائف وخيارات سنين الخبرة في `assets/js/careers-config.js` (فيه `formAction` لإرسال الطلبات على الإيميل)، وقائمة التخصصات المكتوبة في `careers.html` جوه قسم `disc`. التقديم ليه طريقين: رسالة واتساب بيرفق فيها المتقدم السيرة بنفسه، أو إرسال الفورم وملف السيرة على إيميل الشركة عن طريق FormSubmit (الرابط في `formAction` جوه `careers-config.js`).

## إضافة صور المشاريع / Adding project photos

1. حطّ الصورة في `assets/img/projects/` (أفضل مقاس: عرض 1200px، نسبة 4:3، JPG).
2. في `assets/js/config.js` اكتب مسارها:

```js
{ img: "assets/img/projects/villa-october.jpg",
  cat:  { ar: "سكني", en: "Residential" },
  name: { ar: "فيلا ٣٥٠ م²", en: "350 m² villa" },
  loc:  { ar: "6 أكتوبر", en: "6th of October" } }
```

لو `img` فاضية، بيظهر مربع أنيق بلون الهوية مكتوب عليه «الصور قريبًا» — مش صورة مكسورة. و`name` و`loc` اختياريين.

## صفحة طلب الزيارة / The visit request page

`visit.html` هي الصفحة اللي كل أزرار «احجز زيارة» في الموقع بتوصلها. فيها 5 خطوات: بياناتك، نطاق التعاقد،
التصميم 3D، بيانات الوحدة، وبنود التشطيب. على جنبها ملخص بيتحدّث مع كل خطوة.

مفيش backend ومفيش حسابات ومفيش تخزين على أي سيرفر: عند الإرسال الموقع بيجهّز رسالة واتساب واحدة فيها كل
التفاصيل، والزائر هو اللي بيراجعها ويبعتها من عنده.

### تعديل بنود التشطيب / Editing the work items
كل البنود في `assets/js/visit-config.js`. كل بند شكله كده:

```js
{ id: "floor_ceramic",                       // مفتاح داخلي — متغيّرش
  ar: "أرضيات سيراميك أو بورسلين",            // الاسم بالعربي — بلغة العميل
  en: "Ceramic or porcelain floors",         // الاسم بالإنجليزي
  spec: { ar: "المقاس", en: "Size", opts: [ { ar: "60×60", en: "60×60" } ] } }
```

- البند بيتعلّم أو لأ — مفيش كميات ولا وحدات.
- تضيف بند جديد: انسخ بند وعدّل الـ `id` والنصوص. تحذف بند: امسحه من القائمة.
- `spec` اختياري: قائمة اختيار واحدة، وخلّيها بس في الحاجات اللي العميل هو اللي بيقررها (خامة، مستوى، شكل) — مش أسئلة فنية للمهندس.
- `note: true` بتضيف خانة «تفاصيل مختصرة (اختياري)» تحت البند.

## السوشيال ميديا / Social links

اللينكات في `config.js` → `social`:

```js
social: {
  facebook:  "https://www.facebook.com/isbuiltofficial",
  instagram: "https://www.instagram.com/isbuilt_design/"
}
```

- اللي فيه لينك بيظهر: أيقونة في قسم «تواصل» تحت الكروت (مع «تابعنا على»)، وأيقونة صغيرة في الفوتر.
- اللي فاضي مش بيظهر خالص — مفيش أيقونة ميتة ولا مربع فاضي.
- الأيقونات بتفتح في تاب جديد، وليها وصف للقارئ الصوتي بالعربي والإنجليزي.
- استخدم لينك الصفحة نفسه (`facebook.com/isbuiltofficial`) مش لينك الشير (`/share/...`) — لينكات الشير بتتغير.
