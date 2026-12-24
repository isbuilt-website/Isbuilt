/* =========================================================
   IS BUILT — Website Configuration
   Brand Information | Contact | Projects | Translations
   ========================================================= */

window.ISB = {

  /* -------------------------------------------------------
     1. BRAND INFORMATION
  ------------------------------------------------------- */

  brand: {
    name: "IS BUILT",
    fullName: "IS BUILT | Interior Design & Finishing",

    slogan: {
      ar: "من التصميم إلى التنفيذ ... جودة تبنى لتدوم",
      en: "From Design to Execution ... Quality Built to Last"
    },

    description: {
      ar: "نصمم وننفذ المساحات السكنية والتجارية برؤية معمارية متكاملة تجمع بين الجمال والوظيفة والجودة.",
      en: "We design and execute residential and commercial spaces through an integrated architectural vision combining beauty, functionality and quality."
    },

    email: "isbuiltofficial@gmail.com",

    phone: "01271179643",

    whatsapp: "201271179643",

    location: {
      ar: "القاهرة، مصر",
      en: "Cairo, Egypt"
    }
  },

  /* -------------------------------------------------------
     2. SOCIAL MEDIA
  ------------------------------------------------------- */

  social: {
    facebook: "https://facebook.com/IsBuiltofficial",

    instagram: "https://instagram.com/Isbuild_finishing",

    whatsapp: "https://wa.me/201271179643",

    email: "mailto:isbuiltofficial@gmail.com"
  },

  /* -------------------------------------------------------
     3. GOVERNORATES
  ------------------------------------------------------- */

  governorates: [
    {
      value: "cairo",
      ar: "القاهرة",
      en: "Cairo"
    },
    {
      value: "giza",
      ar: "الجيزة",
      en: "Giza"
    },
    {
      value: "qaliubiya",
      ar: "القليوبية",
      en: "Qalyubia"
    },
    {
      value: "sharqia",
      ar: "الشرقية",
      en: "Sharqia"
    },
    {
      value: "alexandria",
      ar: "الإسكندرية",
      en: "Alexandria"
    },
    {
      value: "other",
      ar: "محافظة أخرى",
      en: "Other"
    }
  ],

  /* -------------------------------------------------------
     4. PROJECT TYPES
  ------------------------------------------------------- */

  projectTypes: [
    {
      value: "interior-design",
      ar: "تصميم داخلي",
      en: "Interior Design"
    },
    {
      value: "finishing",
      ar: "تشطيب شقة",
      en: "Apartment Finishing"
    },
    {
      value: "villa",
      ar: "تشطيب فيلا",
      en: "Villa Finishing"
    },
    {
      value: "commercial",
      ar: "مشروع تجاري",
      en: "Commercial Project"
    },
    {
      value: "supervision",
      ar: "إشراف هندسي",
      en: "Engineering Supervision"
    },
    {
      value: "other",
      ar: "خدمات أخرى",
      en: "Other Services"
    }
  ],

  /* -------------------------------------------------------
     5. SERVICES
  ------------------------------------------------------- */

  services: [
    {
      id: "interior-design",
      number: "01",
      title: {
        ar: "التصميم الداخلي",
        en: "Interior Design"
      },
      description: {
        ar: "تصميمات معمارية وداخلية تعكس شخصية المكان وتحقق التوازن بين الجمال والوظيفة.",
        en: "Architectural and interior concepts that reflect the character of each space."
      }
    },
    {
      id: "finishing",
      number: "02",
      title: {
        ar: "التشطيبات والتنفيذ",
        en: "Finishing & Execution"
      },
      description: {
        ar: "تنفيذ أعمال التشطيبات وفق معايير جودة دقيقة واهتمام كامل بالتفاصيل.",
        en: "Professional finishing and execution with precise quality standards."
      }
    },
    {
      id: "supervision",
      number: "03",
      title: {
        ar: "الإشراف الهندسي",
        en: "Engineering Supervision"
      },
      description: {
        ar: "متابعة مراحل التنفيذ وضبط الجودة والتأكد من مطابقة الأعمال للتصميم والمواصفات.",
        en: "Monitoring execution, controlling quality and ensuring compliance with specifications."
      }
    },
    {
      id: "turnkey",
      number: "04",
      title: {
        ar: "التسليم الكامل",
        en: "Turnkey Solutions"
      },
      description: {
        ar: "حلول متكاملة تبدأ من الفكرة والتصميم وتنتهي بمساحة جاهزة للاستخدام.",
        en: "Integrated solutions from the initial concept to a fully completed space."
      }
    }
  ],

  /* -------------------------------------------------------
     6. PROJECTS
     الصور مؤقتة ويمكن استبدالها بمشروعات حقيقية لاحقاً.
  ------------------------------------------------------- */

  projects: [
    {
      id: 1,
      category: "residential",
      title: {
        ar: "تصميم فيلا سكنية",
        en: "Luxury Residential Villa"
      },
      type: {
        ar: "تصميم داخلي",
        en: "Interior Design"
      },
      image: "assets/images/project-01.jpg"
    },
    {
      id: 2,
      category: "residential",
      title: {
        ar: "تصميم غرفة معيشة",
        en: "Modern Living Room"
      },
      type: {
        ar: "تصميم داخلي",
        en: "Interior Design"
      },
      image: "assets/images/project-02.jpg"
    },
    {
      id: 3,
      category: "residential",
      title: {
        ar: "تصميم غرفة نوم",
        en: "Master Bedroom"
      },
      type: {
        ar: "تصميم داخلي",
        en: "Interior Design"
      },
      image: "assets/images/project-03.jpg"
    },
    {
      id: 4,
      category: "commercial",
      title: {
        ar: "تصميم مساحة تجارية",
        en: "Commercial Space"
      },
      type: {
        ar: "تصميم تجاري",
        en: "Commercial Design"
      },
      image: "assets/images/project-04.jpg"
    },
    {
      id: 5,
      category: "residential",
      title: {
        ar: "تصميم مطبخ عصري",
        en: "Modern Kitchen"
      },
      type: {
        ar: "تصميم داخلي",
        en: "Interior Design"
      },
      image: "assets/images/project-05.jpg"
    },
    {
      id: 6,
      category: "commercial",
      title: {
        ar: "تصميم مكتب إداري",
        en: "Executive Office"
      },
      type: {
        ar: "تصميم إداري",
        en: "Office Design"
      },
      image: "assets/images/project-06.jpg"
    }
  ],

  /* -------------------------------------------------------
     7. WEBSITE SETTINGS
  ------------------------------------------------------- */

  settings: {
    defaultLanguage: "ar",

    supportedLanguages: ["ar", "en"],

    direction: {
      ar: "rtl",
      en: "ltr"
    },

    currency: "EGP",

    country: "Egypt",

    animations: true,

    videoBackground: true,

    smoothScroll: true
  }

};
