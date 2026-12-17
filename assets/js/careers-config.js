/* IS BUILT — careers page content. Edit here, nothing else. */
window.ISB_CAREERS = {
  /* رابط إرسال طلبات الوظائف على إيميل الشركة (FormSubmit).
     ده المكان الوحيد اللي بيتغير فيه: لما يوصلك الـ alias من FormSubmit بعد أول تفعيل،
     استبدل الإيميل اللي في آخر السطر بالـ alias، وبس. */
  formAction: 'https://formsubmit.co/isbuiltofficial@gmail.com',
  disciplines: [
    { ar: 'التصميم المدني والإنشائي', en: 'Civil & structural design',
      da: 'تصميم إنشائي ورسومات خرسانة وحديد، ومراجعة تفاصيل التنفيذ.',
      de: 'Structural design, concrete and reinforcement drawings, and review of execution details.' },
    { ar: 'المكتب الفني', en: 'Technical office',
      da: 'رسومات تنفيذية وتفاصيل معمارية وتنسيق بين التخصصات.',
      de: 'Shop drawings, architectural details and coordination between disciplines.' },
    { ar: 'الإشراف على التنفيذ', en: 'Site supervision',
      da: 'متابعة الموقع والجودة والتقارير اليومية والأسبوعية.',
      de: 'Site follow-up, quality checks and daily and weekly reporting.' },
    { ar: 'التشطيبات', en: 'Finishing',
      da: 'تنفيذ التشطيبات المعمارية والدهانات والنجارة والألوميتال.',
      de: 'Architectural finishing, paint, joinery and aluminium works.' },
    { ar: 'نمذجة معلومات المباني (BIM)', en: 'Building Information Modelling (BIM)',
      da: 'نموذج إنشائي كامل للمبنى وتنسيق بين التخصصات قبل التنفيذ.',
      de: 'A full structural model of the building and coordination between disciplines before construction.' },
    { ar: 'التخطيط والجداول الزمنية', en: 'Planning & scheduling',
      da: 'برامج زمنية ومتابعة تقدم المشروعات.',
      de: 'Project programmes and progress tracking.' }
  ],
  roles: [
    { v: 'civil',  ar: 'التصميم المدني والإنشائي', en: 'Civil & structural design' },
    { v: 'tech',   ar: 'المكتب الفني', en: 'Technical office' },
    { v: 'site',   ar: 'الإشراف على التنفيذ', en: 'Site supervision' },
    { v: 'finish', ar: 'التشطيبات', en: 'Finishing' },
    { v: 'plan',   ar: 'التخطيط والجداول الزمنية', en: 'Planning & scheduling' },
    { v: 'intern', ar: 'تدريب', en: 'Internship' },
    { v: 'other',  ar: 'وظيفة تانية', en: 'Other' }
  ],
  engineeringDisciplines: [
    { v: 'civil', ar: 'مدني', en: 'Civil' },
    { v: 'architecture', ar: 'معماري', en: 'Architectural' },
    { v: 'electrical', ar: 'كهرباء', en: 'Electrical' },
    { v: 'mechanical', ar: 'ميكانيكا', en: 'Mechanical' },
    { v: 'other', ar: 'تخصص تاني', en: 'Other' }
  ],
  exp: [
    { v: 'lt1', ar: 'أقل من سنة', en: 'Less than a year' },
    { v: '1-3', ar: 'من سنة لـ 3 سنين', en: '1 to 3 years' },
    { v: '3-5', ar: 'من 3 لـ 5 سنين', en: '3 to 5 years' },
    { v: '5-10', ar: 'من 5 لـ 10 سنين', en: '5 to 10 years' },
    { v: 'gt10', ar: 'أكتر من 10 سنين', en: 'More than 10 years' }
  ]
};
