/* =====================================================================
   IS BUILT — إعدادات صفحة طلب الزيارة / VISIT REQUEST SETTINGS
   =====================================================================
   كل نصوص وبنود صفحة طلب الزيارة هنا. عدّل من غير ما تلمس الكود.
   All wording and work items for the visit request page live here.
   ===================================================================== */

const ISB_VISIT = {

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
     البند بيتعلّم أو لأ — مفيش كميات. الاسم بلغة العميل مش لغة الصنايعية.
     spec اختياري: بس الاختيارات اللي العميل هو اللي بيقررها (خامة، مستوى، شكل).
     note: true بتضيف خانة «تفاصيل مختصرة» لو البند محتاج توضيح.
     ------------------------------------------- */
  items: [
    { id: "masonry", ar: "فتح وقفل حوائط وتعديل التقسيم", en: "Moving or closing walls, changing the layout", note: true },
    { id: "plumbing_rough", ar: "تأسيس مواسير المياه والصرف", en: "New water and drainage pipes" },
    { id: "elec_rough", ar: "تأسيس الكهرباء", en: "New electrical wiring",
      spec: { ar: "نوع الكهرباء", en: "Electrical level", opts: [
        { ar: "عادية", en: "Standard" },
        { ar: "سمارت هوم", en: "Smart home" } ] } },
    { id: "hvac", ar: "تجهيز مواسير التكييف", en: "A/C piping and drainage", note: true },
    { id: "windows", ar: "شبابيك وأبواب البلكونة", en: "Windows and balcony doors",
      spec: { ar: "الخامة", en: "Material", opts: [
        { ar: "ألوميتال", en: "Aluminium" },
        { ar: "UPVC", en: "UPVC" },
        { ar: "خشب", en: "Timber" } ] } },
    { id: "plaster", ar: "محارة وتجليس الحوائط والأسقف", en: "Plastering walls and ceilings" },
    { id: "gypsum", ar: "أسقف جبس بورد", en: "Gypsum board ceilings",
      spec: { ar: "الشكل", en: "Style", opts: [
        { ar: "فلات", en: "Flat" },
        { ar: "بيت نور", en: "With cove lighting" },
        { ar: "الاتنين مع بعض", en: "Both" } ] } },
    { id: "doors", ar: "أبواب الغرف", en: "Room doors",
      spec: { ar: "النوع", en: "Type", opts: [
        { ar: "جاهزة", en: "Ready-made" },
        { ar: "تفصيل نجارة", en: "Made to order" } ] } },
    { id: "paint", ar: "دهان الحوائط والأسقف", en: "Painting walls and ceilings",
      spec: { ar: "مستوى الدهان", en: "Paint grade", opts: [
        { ar: "اقتصادي", en: "Standard" },
        { ar: "جوتن", en: "Jotun" },
        { ar: "GLC", en: "GLC" } ] } },
    { id: "wall_decor", ar: "ديكورات وورق حائط", en: "Wall decor and wallpaper", note: true },
    { id: "floor_ceramic", ar: "أرضيات سيراميك أو بورسلين", en: "Ceramic or porcelain floors",
      spec: { ar: "المقاس", en: "Size", opts: [
        { ar: "60×60", en: "60×60" },
        { ar: "60×120", en: "60×120" },
        { ar: "أكبر من كده", en: "Larger" } ] } },
    { id: "wall_ceramic", ar: "سيراميك حوائط الحمامات والمطبخ", en: "Wall tiles for bathrooms and kitchen",
      spec: { ar: "المقاس", en: "Size", opts: [
        { ar: "30×60", en: "30×60" },
        { ar: "30×75", en: "30×75" },
        { ar: "60×120", en: "60×120" } ] } },
    { id: "kitchen_marble", ar: "سطح المطبخ (رخام أو جرانيت)", en: "Kitchen counter top",
      spec: { ar: "الخامة", en: "Material", opts: [
        { ar: "جرانيت", en: "Granite" },
        { ar: "كوارتز", en: "Quartz" },
        { ar: "رخام", en: "Marble" } ] } },
    { id: "floor_marble", ar: "رخام الأرضيات ومداخل الغرف", en: "Marble floors and room thresholds" },
    { id: "sanitary", ar: "تركيب الأدوات الصحية", en: "Fitting sanitary ware",
      spec: { ar: "الماركة", en: "Brand", opts: [
        { ar: "إيديال ستاندرد", en: "Ideal Standard" },
        { ar: "دورافيت", en: "Duravit" },
        { ar: "سانيبيور", en: "Sanipure" },
        { ar: "أخرى (تتحدد في الزيارة)", en: "Other (decide on site)" } ] } },
    { id: "elec_finish", ar: "تركيب المفاتيح والإضاءة", en: "Switches and lighting",
      spec: { ar: "نوع المفاتيح", en: "Switch brand", opts: [
        { ar: "شنايدر", en: "Schneider" },
        { ar: "فينوس", en: "Venus" },
        { ar: "بيانو", en: "Piano" } ] } },
    { id: "kitchen", ar: "تصميم وتنفيذ المطبخ", en: "Kitchen design and build", note: true },
    { id: "joinery", ar: "دواليب ودريسنج", en: "Wardrobes and dressing units", note: true },
    { id: "ac_units", ar: "توريد وتركيب التكييفات", en: "A/C supply and install" },
    { id: "cleaning", ar: "تنظيف بعد التشطيب", en: "Cleaning after the works" }
  ]
};
