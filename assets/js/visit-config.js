/* =====================================================================
   IS BUILT — إعدادات صفحة طلب الزيارة / VISIT REQUEST SETTINGS
   =====================================================================
   كل نصوص وبنود صفحة طلب الزيارة هنا. عدّل من غير ما تلمس الكود.
   All wording and work items for the visit request page live here.
   ===================================================================== */

const ISB_VISIT = {

  /* ---------- وحدات الكميات / QUANTITY UNITS ---------- */
  units: {
    m2:    { ar: "م²",       en: "m²" },
    count: { ar: "عدد",      en: "pcs" },
    ml:    { ar: "متر طول",  en: "m" },
    point: { ar: "نقطة",     en: "pts" }
  },

  /* ---------- نطاق التعاقد / CONTRACT SCOPE ---------- */
  scope: [
    { v: "full",       ar: "تنفيذ متكامل", en: "Full execution",
      arD: "خامات وصنايعية وإدارة الموقع والتنفيذ تحت إشرافنا، لحد التسليم.",
      enD: "Materials, labour, site management and execution under our supervision, through to handover." },
    { v: "supervision", ar: "إشراف هندسي فقط", en: "Supervision only",
      arD: "مراجعة واستلام البنود هندسيًا بزيارات متفق عليها، من غير تنفيذ.",
      enD: "Engineering review and sign-off per item on agreed visits, without execution." }
  ],

  /* ---------- نظام المحاسبة / PRICING MODEL ---------- */
  pricing: [
    { v: "costplus", ar: "تكلفة + نسبة (Cost Plus)", en: "Cost plus",
      arD: "بتدفع التكلفة الفعلية للخامات والمصنعيات بفواتير، + نسبة إشراف وإدارة متفق عليها.",
      enD: "You pay the actual cost of materials and labour against invoices, plus an agreed supervision fee." },
    { v: "lumpsum", ar: "سعر مقطوع (Lump Sum)", en: "Lump sum",
      arD: "قيمة إجمالية ثابتة للمقايسة على التوصيف والكميات المعتمدة، وأي تغيير بيتحدد بأمر تغيير مكتوب.",
      enD: "One fixed total for the agreed scope and quantities; any change goes through a written variation." }
  ],

  /* ---------- التصميم 3D / 3D DESIGN ---------- */
  design: [
    { v: "with_exec", ar: "تصميم 3D مع التنفيذ", en: "3D with execution",
      arD: "بسعر خاص لما التنفيذ يكون معانا.", enD: "Preferential rate when we also execute." },
    { v: "standalone", ar: "تصميم 3D لوحده", en: "3D on its own",
      arD: "ملفات التصميم واللقطات الواقعية واللوحات التنفيذية.", enD: "Design files, realistic views and execution boards." }
  ],
  styles: [
    { v: "modern",     ar: "مودرن",       en: "Modern" },
    { v: "neo_classic", ar: "نيو كلاسيك",  en: "Neo-classic" },
    { v: "classic",    ar: "كلاسيك",      en: "Classic" },
    { v: "warm_modern", ar: "معاصر دافئ",  en: "Warm contemporary" },
    { v: "minimal",    ar: "مينيمال",      en: "Minimal" }
  ],

  /* ---------- حالة الوحدة / UNIT CONDITION ---------- */
  conditions: [
    { v: "bare",     ar: "طوب أحمر / على المحارة",  en: "Bare brick / core & shell" },
    { v: "semi",     ar: "نصف تشطيب (محارة وحلوق)", en: "Semi-finished (plastered)" },
    { v: "old",      ar: "تشطيب قديم — تكسير وإحلال", en: "Old finishing — strip & renew" },
    { v: "ready",    ar: "جاهز للسكن — تعديلات",     en: "Move-in ready — alterations" }
  ],

  /* ---------- التقسيم / ROOMS & BATHROOMS ---------- */
  rooms: [
    { v: "2",  ar: "غرفتين + ريسبشن", en: "2 bedrooms + living" },
    { v: "3",  ar: "3 غرف + ريسبشن",  en: "3 bedrooms + living" },
    { v: "4",  ar: "4 غرف + ريسبشن",  en: "4 bedrooms + living" },
    { v: "5+", ar: "5 غرف أو أكثر / فيلا", en: "5+ bedrooms / villa" },
    { v: "open", ar: "مساحة مفتوحة (محل / مكتب)", en: "Open plan (retail / office)" }
  ],
  bathrooms: [
    { v: "1",  ar: "حمام واحد",  en: "1 bathroom" },
    { v: "2",  ar: "2 حمام",     en: "2 bathrooms" },
    { v: "3",  ar: "3 حمامات",   en: "3 bathrooms" },
    { v: "4+", ar: "4 أو أكثر",  en: "4 or more" }
  ],

  /* ---------- الخدمات / UTILITIES ---------- */
  utilities: [
    { v: "power", ar: "كهرباء", en: "Electricity" },
    { v: "water", ar: "مياه",   en: "Water" },
    { v: "gas",   ar: "غاز",    en: "Gas" }
  ],

  /* ---------- بنود التشطيب / FINISHING WORK ITEMS ----------
     id      : مفتاح داخلي
     unit    : m2 | count | ml | point
     spec    : اختياري — قائمة اختيار واحدة لكل بند
     note    : true لو محتاج خانة وصف حر
     ------------------------------------------- */
  items: [
    { id: "masonry", ar: "أعمال مباني وتعديلات معمارية", en: "Masonry & layout alterations", unit: "m2", note: true },
    { id: "plumbing_rough", ar: "تأسيس السباكة", en: "Plumbing first fix", unit: "point",
      spec: { ar: "نظام التأسيس", en: "Piping route", opts: [
        { ar: "دفن في الحوائط", en: "Buried in walls" },
        { ar: "خارجي (ظاهر)", en: "Surface mounted" },
        { ar: "مختلط", en: "Mixed" } ] } },
    { id: "elec_rough", ar: "تأسيس الكهرباء", en: "Electrical first fix", unit: "point",
      spec: { ar: "المستوى المطلوب", en: "Level", opts: [
        { ar: "أساسي", en: "Basic" },
        { ar: "سمارت هوم", en: "Smart home" },
        { ar: "داتا وكاميرات", en: "Data & cameras" } ] } },
    { id: "hvac", ar: "تأسيس التكييفات (فريون وصرف)", en: "A/C first fix (pipes & drainage)", unit: "count", note: true },
    { id: "windows", ar: "شبابيك وأبواب خارجية", en: "Windows & external doors", unit: "count",
      spec: { ar: "نوع القطاع", en: "Frame type", opts: [
        { ar: "ألوميتال", en: "Aluminium" },
        { ar: "UPVC", en: "UPVC" },
        { ar: "خشب", en: "Timber" } ] } },
    { id: "plaster", ar: "بياض محارة ومصيص", en: "Plastering & rendering", unit: "m2" },
    { id: "gypsum", ar: "جبسمبورد وأسقف معلقة", en: "Gypsum & suspended ceilings", unit: "m2",
      spec: { ar: "نوع التصميم", en: "Design type", opts: [
        { ar: "فلات", en: "Flat" },
        { ar: "بيت نور", en: "Cove lighting" },
        { ar: "الاتنين مع بعض", en: "Both" } ] } },
    { id: "doors", ar: "أبواب داخلية", en: "Internal doors", unit: "count",
      spec: { ar: "النوع", en: "Type", opts: [
        { ar: "جاهزة", en: "Ready-made" },
        { ar: "عمولة نجارة", en: "Custom joinery" } ] } },
    { id: "paint", ar: "دهانات", en: "Painting", unit: "m2",
      spec: { ar: "نظام الدهان", en: "Paint system", opts: [
        { ar: "تأسيس وتشطيب اقتصادي", en: "Standard primer & topcoat" },
        { ar: "جوتن", en: "Jotun" },
        { ar: "GLC", en: "GLC" } ] } },
    { id: "wall_decor", ar: "ديكورات جدارية وورق حائط", en: "Wall decor & wallpaper", unit: "m2", note: true },
    { id: "floor_ceramic", ar: "سيراميك وبورسلين الأرضيات", en: "Floor ceramic & porcelain", unit: "m2",
      spec: { ar: "المقاس", en: "Size", opts: [
        { ar: "60×60", en: "60×60" },
        { ar: "60×120", en: "60×120" },
        { ar: "أكبر من كده", en: "Larger" } ] } },
    { id: "wall_ceramic", ar: "سيراميك الحوائط (حمامات ومطبخ)", en: "Wall ceramic (baths & kitchen)", unit: "m2",
      spec: { ar: "المقاس", en: "Size", opts: [
        { ar: "30×60", en: "30×60" },
        { ar: "30×75", en: "30×75" },
        { ar: "60×120", en: "60×120" } ] } },
    { id: "kitchen_marble", ar: "رخام المطبخ (كونتر ووزر)", en: "Kitchen counter & backsplash", unit: "ml",
      spec: { ar: "الخامة", en: "Material", opts: [
        { ar: "جرانيت أسود", en: "Black granite" },
        { ar: "كوارتز", en: "Quartz" },
        { ar: "رخام", en: "Marble" } ] } },
    { id: "floor_marble", ar: "رخام الأرضيات والعتب", en: "Floor marble & thresholds", unit: "ml" },
    { id: "sanitary", ar: "أطقم صحية وتشطيب سباكة", en: "Sanitary ware & plumbing final", unit: "count",
      spec: { ar: "الماركة", en: "Brand", opts: [
        { ar: "إيديال ستاندرد", en: "Ideal Standard" },
        { ar: "دورافيت", en: "Duravit" },
        { ar: "سانيبيور", en: "Sanipure" },
        { ar: "أخرى (تتحدد في الزيارة)", en: "Other (decide on site)" } ] } },
    { id: "elec_finish", ar: "تشطيب الكهرباء والإضاءة", en: "Electrical final & lighting", unit: "point",
      spec: { ar: "المفاتيح", en: "Switches", opts: [
        { ar: "شنايدر", en: "Schneider" },
        { ar: "فينوس", en: "Venus" },
        { ar: "بيانو", en: "Piano" } ] } },
    { id: "kitchen", ar: "مطبخ (تصميم وتنفيذ)", en: "Kitchen (design & build)", unit: "ml", note: true },
    { id: "joinery", ar: "نجارة ودريسينج", en: "Wardrobes & joinery", unit: "count", note: true },
    { id: "ac_units", ar: "توريد وتركيب تكييفات", en: "A/C supply & install", unit: "count" },
    { id: "cleaning", ar: "تنظيف بعد التشطيب", en: "Post-construction cleaning", unit: "m2" }
  ]
};
