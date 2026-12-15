# IS BUILT — موقع الشركة / Company website

موقع ثابت (static) بالكامل: HTML + CSS + JavaScript، بدون أي build step وبدون frameworks.
A plain static site. No build step, no framework, no backend.

## الملفات / Files

```
index.html            الصفحة الوحيدة (عربي افتراضيًا + إنجليزي)
.nojekyll             مطلوب لـ GitHub Pages
assets/css/styles.css التنسيقات
assets/css/fonts.css  الخطوط (محليّة، مفيش Google Fonts)
assets/js/config.js   ← الإعدادات: الرقم، الإيميل، المحافظات، المشاريع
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

## الفورم / The visit form

مفيش backend ومفيش حسابات. عند الإرسال الموقع بيجهّز رسالة واتساب فيها البيانات كلها، والزائر هو اللي بيبعتها.
لو حطيت إيميل في `config.js`، بيظهر جنبها بديل `mailto:` بنفس البيانات؛ ولو سايبه فاضي، الواتساب والتليفون هما الطريقين الوحيدين.
