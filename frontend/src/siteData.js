// frontend/src/data/siteData.js

export const siteContentData = {
  siteName: "Volcano Tandoori",
  heroTitle: "أفران التندوري الاحترافية للمخابز والمطاعم",
  heroSubtitle: "تصميمات متينة، كفاءة عالية في استهلاك الطاقة، وجودة تصنيع تدوم طويلاً.",
  aboutTitle: "من نحن",
  aboutText: "نحن متخصصون في تصنيع وتوريد أحدث أفران التندوري والمخابز المصممة خصيصًا لتلبية احتياجات المطاعم والمخابز الاحترافية.",
  phone: "+201000000000",
  whatsapp: "201000000000",
  email: "info@volcano-tandoori.com",
  address: "المنطقة الصناعية، مصر"
};

export const productsData = [
  {
    id: 1,
    name: "فرن تندوري ستانلس ستيل - مقاس كبير",
    category: "أفران تندوري",
    price: 15000,
    shortDescription: "فرن تندوري معزول حراريًا بالكامل مع هيكل خارجي من الستانلس ستيل المقاوم للصدأ.",
    description: "مواصفات كاملة للفرن، مناسب للمطاعم ذات الضغط العالي، مزود بعجلات لسهولة الحركة وتحكم دقيق في الحرارة.",
    imageUrl: "/hero.jpg", // ضع الصور داخل مجلد frontend/public/ واكتب اسمها هنا
    isFeatured: true,
    specifications: [
      { key: "الأبعاد", value: "90 × 90 × 100 سم" },
      { key: "نوع الوقود", value: "غاز / فحم" },
      { key: "الضمان", value: "سنتان" }
    ]
  },
  {
    id: 2,
    name: "فرن تندوري طيني تقليدي مطور",
    category: "أفران تندوري",
    price: 12500,
    shortDescription: "قلب طيني حراري يحتفظ بالحرارة لفترات طويلة لنكهة أصلية.",
    description: "مصمم خصيصًا لإعطاء المذاق التقليدي الأصيل مع عزل خارجي يحافظ على برودة السطح الخارجي.",
    imageUrl: "/logo.jpg",
    isFeatured: true,
    specifications: [
      { key: "الأبعاد", value: "80 × 80 × 95 سم" },
      { key: "نوع الوقود", value: "غاز طبيعي / أنبوبة" },
      { key: "الضمان", value: "سنة واحدة" }
    ]
  }
];