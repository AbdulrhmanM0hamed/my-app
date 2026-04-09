import { notFound } from "next/navigation";

import {
  buildPercentage,
  pexels,
  slugIncludesQuery,
  wait,
} from "@/app/_lib/utils";

export type NavItem = {
  href: string;
  label: string;
};

export type Subcategory = {
  slug: string;
  name: string;
  description: string;
  image: string;
};

export type Category = {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  highlight: string;
  image: string;
  subcategories: Subcategory[];
};

export type Brand = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  promise: string;
  heroImage: string;
};

export type ProductSpec = {
  label: string;
  value: string;
};

export type BaseProduct = {
  slug: string;
  sku: string;
  name: string;
  brandSlug: string;
  categorySlug: string;
  subcategorySlug: string;
  room: string;
  useCase: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviewCount: number;
  stockLabel: string;
  availability: string;
  warranty: string;
  delivery: string;
  installmentMonths?: number;
  installmentNote?: string;
  energyLabel: string;
  shortDescription: string;
  description: string;
  highlights: string[];
  specs: ProductSpec[];
  images: string[];
  flags: {
    featured?: boolean;
    bestseller?: boolean;
    newArrival?: boolean;
    flashDeal?: boolean;
    recommended?: boolean;
    trending?: boolean;
  };
  badge?: string;
  tags: string[];
  bundleSlugs: string[];
};

export type StoreProduct = BaseProduct & {
  brand: Brand;
  category: Category;
  subcategory: Subcategory;
  discountPercentage: number;
  monthlyInstallment: number | null;
};

export type Bundle = {
  slug: string;
  name: string;
  description: string;
  image: string;
  oldPrice: number;
  price: number;
  badge: string;
  idealFor: string;
  productSlugs: string[];
  benefits: string[];
};

export type StoreBundle = Bundle & {
  savings: number;
  products: StoreProduct[];
};

export type Testimonial = {
  name: string;
  city: string;
  title: string;
  quote: string;
  rating: number;
};

export type Review = {
  id: string;
  name: string;
  role: string;
  title: string;
  content: string;
  rating: number;
  verified: boolean;
  dateLabel: string;
};

export type OfferCard = {
  title: string;
  description: string;
  accent: string;
  cta: string;
  href: string;
};

export type RoomCollection = {
  slug: string;
  title: string;
  description: string;
  image: string;
  href: string;
  highlights: string[];
};

export type TrustPoint = {
  title: string;
  description: string;
};

export type ProductFilters = {
  search?: string;
  category?: string;
  subcategory?: string;
  brand?: string;
  room?: string;
  sort?: string;
  offersOnly?: boolean;
  tag?: string;
  limit?: number;
};

const navigation: NavItem[] = [
  { href: "/", label: "الرئيسية" },
  { href: "/shop", label: "المتجر" },
  { href: "/bundles", label: "الباقات" },
  { href: "/offers", label: "العروض" },
  { href: "/brands", label: "الماركات" },
  { href: "/about", label: "من نحن" },
  { href: "/contact", label: "تواصل معنا" },
];

export const utilityNavigation: NavItem[] = [
  { href: "/track-order", label: "تتبع الطلب" },
  { href: "/compare", label: "المقارنة" },
  { href: "/wishlist", label: "المفضلة" },
  { href: "/account", label: "حسابي" },
];

export const footerNavigation = {
  browse: [
    { href: "/shop", label: "كل المنتجات" },
    { href: "/bundles", label: "الباقات" },
    { href: "/offers", label: "العروض والخصومات" },
    { href: "/brands", label: "تسوّق حسب الماركة" },
  ],
  support: [
    { href: "/faq", label: "الأسئلة الشائعة" },
    { href: "/track-order", label: "تتبع الطلب" },
    { href: "/contact", label: "خدمة العملاء" },
    { href: "/about", label: "عن الصقور" },
  ],
  policies: [
    { href: "/policies/returns", label: "سياسة الإرجاع والاستبدال" },
    { href: "/policies/shipping", label: "سياسة الشحن" },
    { href: "/policies/privacy", label: "سياسة الخصوصية" },
    { href: "/policies/terms", label: "الشروط والأحكام" },
  ],
};

export const categories: Category[] = [
  {
    slug: "kitchen-appliances",
    name: "أجهزة المطبخ",
    shortName: "المطبخ",
    description:
      "حلول مطبخ متكاملة تبدأ من الثلاجات وحتى أجهزة التحضير اليومية بتجربة شراء مرتبة وواضحة.",
    highlight: "تصميمات عملية لعائلة تبحث عن الاعتمادية والمساحة الذكية.",
    image: pexels(7027762),
    subcategories: [
      {
        slug: "refrigerators",
        name: "ثلاجات",
        description: "ثلاجات فريزر علوي وفرنسي وديجيتال إنفرتر.",
        image: pexels(6631793),
      },
      {
        slug: "microwaves",
        name: "ميكروويف",
        description: "أجهزة ميكروويف مدمجة ومكتبية ببرامج تسخين دقيقة.",
        image: pexels(32168944),
      },
      {
        slug: "air-fryers",
        name: "قلايات هوائية",
        description: "طهي أسرع بدهون أقل وسعات متنوعة للعائلة.",
        image: pexels(29461935),
      },
      {
        slug: "water-dispensers",
        name: "مبردات مياه",
        description: "محطات مياه باردة وساخنة للمطبخ والمكاتب المنزلية.",
        image: pexels(17679555),
      },
    ],
  },
  {
    slug: "cleaning-appliances",
    name: "أجهزة التنظيف",
    shortName: "التنظيف",
    description:
      "أجهزة غسيل وتنظيف تمنح المنزل دورة عناية كاملة من الملابس وحتى الأرضيات.",
    highlight: "اختيارات هادئة وموفرة ومناسبة للمساحات الصغيرة والكبيرة.",
    image: pexels(28479466),
    subcategories: [
      {
        slug: "washing-machines",
        name: "غسالات",
        description: "تحميل أمامي وفوقي بسعات تناسب الأسر المتوسطة والكبيرة.",
        image: pexels(28479466),
      },
      {
        slug: "dishwashers",
        name: "غسالات أطباق",
        description: "برامج متعددة وتجفيف قوي واستهلاك ماء مدروس.",
        image: pexels(9551377),
      },
      {
        slug: "vacuum-cleaners",
        name: "مكانس كهربائية",
        description: "لاسلكية وروبوتية وتنظيف عميق للسجاد والأرضيات الصلبة.",
        image: pexels(6195949),
      },
    ],
  },
  {
    slug: "cooling-appliances",
    name: "أجهزة التبريد",
    shortName: "التبريد",
    description:
      "مكيفات ومراوح ووحدات تبريد جاهزة لصيف قوي بأداء هادئ وتوزيع هواء فعّال.",
    highlight: "عروض موسمية سريعة مع خيارات تقسيط وتركيب معتمد.",
    image: pexels(19059039),
    subcategories: [
      {
        slug: "air-conditioners",
        name: "مكيفات",
        description: "سبليت إنفرتر وتبريد قوي مع تحكم ذكي.",
        image: pexels(19059039),
      },
      {
        slug: "fans",
        name: "مراوح",
        description: "مراوح عمودية وأرضية بأوضاع متعددة وصوت منخفض.",
        image: pexels(29003660),
      },
      {
        slug: "freezers",
        name: "فريزر",
        description: "مساحات تخزين إضافية للعائلات الكبيرة والتحضير الأسبوعي.",
        image: pexels(8032016),
      },
    ],
  },
  {
    slug: "home-comfort",
    name: "راحة المنزل",
    shortName: "الراحة",
    description:
      "منتجات تساعد على ضبط أجواء المنزل طوال العام مع راحة تشغيل وثقة استخدام يومية.",
    highlight: "خدمات ما بعد البيع والضمان ترفع شعور الأمان قبل الشراء وبعده.",
    image: pexels(13675289),
    subcategories: [
      {
        slug: "heaters",
        name: "دفايات",
        description: "حلول تدفئة آمنة لغرف النوم والمعيشة.",
        image: pexels(32504779),
      },
      {
        slug: "water-heaters",
        name: "سخانات",
        description: "سخانات فورية وتخزينية بقدرات متنوعة.",
        image: pexels(28479466),
      },
      {
        slug: "air-care",
        name: "تنقية وترطيب",
        description: "أجهزة للهواء النقي والراحة اليومية داخل البيت.",
        image: pexels(13675289),
      },
    ],
  },
  {
    slug: "entertainment",
    name: "الترفيه",
    shortName: "الترفيه",
    description:
      "شاشات وتجهيزات مشاهدة تمنح غرفة المعيشة حضورًا بصريًا قويًا وتجربة عائلية غنية.",
    highlight: "واجهة عرض سهلة للمقارنة بين المقاسات والدقة وخيارات التوصيل.",
    image: pexels(13675289),
    subcategories: [
      {
        slug: "televisions",
        name: "تلفزيونات",
        description: "شاشات 4K وQLED وأحجام متعددة للمنازل الحديثة.",
        image: pexels(13675289),
      },
      {
        slug: "projectors",
        name: "بروجكتور",
        description: "حلول عرض مرنة لجلسات السينما المنزلية والعروض.",
        image: pexels(29606737),
      },
      {
        slug: "streaming-devices",
        name: "إكسسوارات مشاهدة",
        description: "أجهزة تحكم وملحقات منزلية ذكية لتجربة مشاهدة أفضل.",
        image: pexels(29606737),
      },
    ],
  },
  {
    slug: "personal-care",
    name: "العناية الشخصية",
    shortName: "العناية",
    description:
      "أجهزة يومية صغيرة بلمسة احترافية للعناية السريعة والنتائج المتكررة بثقة.",
    highlight: "تصميمات أنيقة وسهلة الحمل وتناسب الاستخدام المنزلي المنتظم.",
    image: pexels(973406),
    subcategories: [
      {
        slug: "hair-dryers",
        name: "مجففات شعر",
        description: "تجفيف أسرع وتحكم حراري لطيف للشعر اليومي.",
        image: pexels(973406),
      },
      {
        slug: "grooming-kits",
        name: "أدوات تشذيب",
        description: "ماكينات حلاقة وتشذيب بدقة وثبات.",
        image: pexels(13631862),
      },
    ],
  },
  {
    slug: "small-appliances",
    name: "الأجهزة الصغيرة",
    shortName: "الصغيرة",
    description:
      "أجهزة يومية ترفع كفاءة الروتين المنزلي وتضيف لمسة سرعة وأناقة للمطبخ.",
    highlight: "باقات ذكية تجمع أكثر من جهاز لزيادة قيمة السلة بسهولة.",
    image: pexels(30319693),
    subcategories: [
      {
        slug: "coffee-machines",
        name: "ماكينات قهوة",
        description: "تحضير منزلي ثابت بطعم غني ولمسة عملية.",
        image: pexels(10278414),
      },
      {
        slug: "blenders",
        name: "خلاطات",
        description: "خلط سريع للعصائر والشوربات والتحضير اليومي.",
        image: pexels(1370084),
      },
      {
        slug: "kettles",
        name: "غلايات",
        description: "غلايات كهربائية عصرية بتسخين سريع وتصميم نظيف.",
        image: pexels(30319693),
      },
    ],
  },
  {
    slug: "built-in-appliances",
    name: "الأجهزة المدمجة",
    shortName: "المدمجة",
    description:
      "مطابخ حديثة بمظهر متناسق عبر الأفران المدمجة والمسطحات والشفاطات وغسالات الأطباق.",
    highlight: "مظهر احترافي يرفع قيمة المساحة ويُسهّل التخطيط طويل المدى للمطبخ.",
    image: pexels(7511699),
    subcategories: [
      {
        slug: "built-in-ovens",
        name: "أفران بلت إن",
        description: "أفران دقيقة وسهلة الدمج في المطابخ الحديثة.",
        image: pexels(19866416),
      },
      {
        slug: "hobs",
        name: "مسطحات",
        description: "مسطحات غاز وسيراميك بتوزيع لهب وحرارة متوازن.",
        image: pexels(7027852),
      },
      {
        slug: "built-in-dishwashers",
        name: "غسالات أطباق مدمجة",
        description: "تنظيف أنيق يندمج بصريًا مع الخزائن.",
        image: pexels(9551377),
      },
    ],
  },
];

export const brands: Brand[] = [
  {
    slug: "samsung",
    name: "سامسونج",
    tagline: "تقنيات ذكية للمنازل الحديثة",
    description:
      "خيار مناسب لمن يبحث عن توازن بين الابتكار والتصميم النظيف وسهولة الاستخدام اليومي.",
    promise: "واجهات ذكية وأداء موثوق مع تشكيلة واسعة من المنتجات المنزلية.",
    heroImage: pexels(13675289),
  },
  {
    slug: "lg",
    name: "إل جي",
    tagline: "كفاءة يومية مع راحة تشغيل واضحة",
    description:
      "حلول غسيل وتبريد وشاشات تركز على الهدوء واستهلاك الطاقة وتجربة الاستخدام السلسة.",
    promise: "أداء مستقر مناسب للعائلات مع دعم قوي للفئات الأساسية.",
    heroImage: pexels(28479466),
  },
  {
    slug: "bosch",
    name: "بوش",
    tagline: "تفاصيل هندسية تُشعرك بالثقة",
    description:
      "علامة عملية موجهة لمن يهتم بالدقة والاعتمادية والعمر التشغيلي طويل المدى.",
    promise: "تجربة أوروبية في الغسيل والتنظيف والأجهزة المدمجة.",
    heroImage: pexels(9551377),
  },
  {
    slug: "midea",
    name: "ميديا",
    tagline: "قيمة قوية للمواسم المتطلبة",
    description:
      "خيارات تبريد وراحة منزلية مناسبة للشراء العملي مع مميزات واضحة وسعر منافس.",
    promise: "حلول تبريد متوازنة وتركيب سريع للعروض الموسمية.",
    heroImage: pexels(19059039),
  },
  {
    slug: "tefal",
    name: "تيفال",
    tagline: "أجهزة مطبخ سريعة للحياة اليومية",
    description:
      "تجهيزات صغيرة تدعم الطبخ العملي والتنظيف السهل وتحافظ على شكل المطبخ المرتب.",
    promise: "أداء سريع ومباشر يناسب الاستخدام العائلي المتكرر.",
    heroImage: pexels(29461935),
  },
  {
    slug: "dyson",
    name: "دايسون",
    tagline: "تصميم متقدم وتجربة استخدام مميزة",
    description:
      "علامة راقية تركز على الأداء القوي والتفاصيل الصناعية الحديثة في التنظيف والعناية الشخصية.",
    promise: "حضور بصري قوي وتقنيات عملية في التنظيف والعناية.",
    heroImage: pexels(6195949),
  },
  {
    slug: "philips",
    name: "فيليبس",
    tagline: "عناية ذكية وروتين أسهل",
    description:
      "حلول منزلية وشخصية معروفة بسهولة الاعتماد عليها وتنوّعها المناسب لكل بيت.",
    promise: "أجهزة عملية بخيارات واضحة وتسعير مناسب.",
    heroImage: pexels(973406),
  },
  {
    slug: "ariston",
    name: "أريستون",
    tagline: "أناقة مدمجة للمطابخ العصرية",
    description:
      "موجهة للمطابخ التي تحتاج مظهرًا متناسقًا وتجهيزات متكاملة بمستوى تشطيب ممتاز.",
    promise: "خطوط تصميم راقية وأجهزة مدمجة تحمل إحساسًا فخمًا.",
    heroImage: pexels(7511699),
  },
];

const products: BaseProduct[] = [
  {
    slug: "samsung-family-hub-fridge",
    sku: "NEB-FR-001",
    name: "ثلاجة سامسونج فاميلي هَب 22 قدم",
    brandSlug: "samsung",
    categorySlug: "kitchen-appliances",
    subcategorySlug: "refrigerators",
    room: "المطبخ الذكي",
    useCase: "تبريد عائلي كبير",
    price: 67999,
    oldPrice: 73999,
    rating: 4.8,
    reviewCount: 214,
    stockLabel: "متوفر الآن",
    availability: "شحن خلال 24 - 48 ساعة مع إمكانية التركيب داخل القاهرة والجيزة.",
    warranty: "ضمان 10 سنوات على الضاغط وسنتان شاملتان.",
    delivery: "توصيل مجاني للطلبات فوق 10000 ج.م.",
    installmentMonths: 24,
    installmentNote: "تقسيط حتى 24 شهر بدون دفعة مقدمة عبر بنوك مختارة.",
    energyLabel: "A++",
    shortDescription:
      "سعة كبيرة، تبريد متوازن، ومساحات داخلية مرنة للعائلات التي تشتري أسبوعيًا.",
    description:
      "ثلاجة موجهة للعائلات التي تريد تخزينًا منظمًا ومساحة عرض واضحة وسحبًا سريعًا للمنتجات اليومية. الواجهة الداخلية مرتبة والأرفف قابلة لإعادة التوزيع بما يناسب الاحتياجات الموسمية.",
    highlights: [
      "نظام تبريد متعدد الاتجاهات",
      "درج خضروات واسع مع تحكم في الرطوبة",
      "أرفف قابلة للتعديل لتسهيل التخزين الطويل",
      "إضاءة داخلية قوية وواضحة",
    ],
    specs: [
      { label: "السعة", value: "22 قدم" },
      { label: "نوع التبريد", value: "إنفرتر ديجيتال" },
      { label: "عدد الأبواب", value: "بابان" },
      { label: "اللون", value: "ستانلس ستيل" },
      { label: "العرض", value: "91 سم" },
    ],
    images: [pexels(7027762), pexels(8032016), pexels(6631793)],
    flags: { featured: true, bestseller: true, recommended: true, trending: true },
    badge: "اختيار العائلات",
    tags: ["ثلاجة", "تبريد", "عائلي", "مطبخ"],
    bundleSlugs: ["smart-kitchen-bundle", "new-home-bundle"],
  },
  {
    slug: "lg-steam-washer",
    sku: "NEB-WM-002",
    name: "غسالة إل جي ستيم 10.5 كجم",
    brandSlug: "lg",
    categorySlug: "cleaning-appliances",
    subcategorySlug: "washing-machines",
    room: "غرفة الغسيل",
    useCase: "غسيل يومي هادئ",
    price: 31499,
    oldPrice: 34999,
    rating: 4.7,
    reviewCount: 186,
    stockLabel: "كمية محدودة",
    availability: "متاح للشحن الفوري مع خدمة تركيب واختبار أول تشغيل.",
    warranty: "ضمان 10 سنوات على الموتور.",
    delivery: "توصيل خلال يومين عمل داخل المدن الرئيسية.",
    installmentMonths: 18,
    installmentNote: "تقسيط حتى 18 شهر مع بنوك مختارة.",
    energyLabel: "A+++",
    shortDescription:
      "غسالة تحميل أمامي بدورة بخار مريحة وصوت منخفض مناسب للشقق الحديثة.",
    description:
      "تقدم الغسالة توازنًا ممتازًا بين السعة والهدوء وسهولة البرمجة، مع تصميم نظيف يتناسب مع غرف الغسيل المعاصرة ومساحات الشقق الحديثة.",
    highlights: [
      "برامج بخار للملابس الحساسة",
      "عصر متوازن يقلل الاهتزاز",
      "باب واسع لسهولة التحميل",
      "لوحة تحكم بسيطة وواضحة",
    ],
    specs: [
      { label: "السعة", value: "10.5 كجم" },
      { label: "السرعة", value: "1400 لفة/دقيقة" },
      { label: "نوع الموتور", value: "إنفرتر مباشر" },
      { label: "عدد البرامج", value: "14 برنامجًا" },
      { label: "اللون", value: "فضي" },
    ],
    images: [pexels(28479466), pexels(28479466, 1200), pexels(28479466, 1000)],
    flags: { featured: true, bestseller: true, recommended: true },
    badge: "هدوء ممتاز",
    tags: ["غسالة", "بخار", "تنظيف", "ملابس"],
    bundleSlugs: ["new-home-bundle"],
  },
  {
    slug: "bosch-quiet-dishwasher",
    sku: "NEB-DW-003",
    name: "غسالة أطباق بوش سايلنت 14 فرد",
    brandSlug: "bosch",
    categorySlug: "cleaning-appliances",
    subcategorySlug: "dishwashers",
    room: "المطبخ العملي",
    useCase: "غسيل أواني يومي",
    price: 26999,
    oldPrice: 29999,
    rating: 4.8,
    reviewCount: 128,
    stockLabel: "متوفر الآن",
    availability: "شحن سريع مع تركيب احترافي داخل المحافظات المغطاة.",
    warranty: "ضمان 5 سنوات شامل.",
    delivery: "يصل خلال 3 أيام عمل مع تأكيد مسبق.",
    installmentMonths: 12,
    installmentNote: "تقسيط حتى 12 شهر للبطاقات المختارة.",
    energyLabel: "A++",
    shortDescription:
      "غسالة أطباق بهدوء ملحوظ وسعة مناسبة للمنازل التي تعتمد على الطهي اليومي.",
    description:
      "مصممة لتقليل المجهود اليومي داخل المطبخ مع توزيع داخلي مرن وبرامج تنظيف متنوعة، لتناسب الاستخدام المكثف والأواني الحساسة في الوقت نفسه.",
    highlights: [
      "وضع هادئ للمساء",
      "أرفف مرنة لتوزيع الأطباق والأكواب",
      "برنامج سريع للغسيل الخفيف",
      "تجفيف محسن بعد انتهاء الدورة",
    ],
    specs: [
      { label: "السعة", value: "14 فرد" },
      { label: "عدد البرامج", value: "8 برامج" },
      { label: "مستوى الضوضاء", value: "44 ديسيبل" },
      { label: "النوع", value: "قائمة مستقلة" },
      { label: "اللون", value: "ستانلس" },
    ],
    images: [pexels(9551377), pexels(3829549), pexels(213162)],
    flags: { featured: true, recommended: true },
    badge: "هدوء احترافي",
    tags: ["غسالة أطباق", "مطبخ", "تنظيف"],
    bundleSlugs: ["built-in-chef-bundle"],
  },
  {
    slug: "beko-built-in-oven",
    sku: "NEB-OV-004",
    name: "فرن بيكو بلت إن 76 لتر",
    brandSlug: "ariston",
    categorySlug: "built-in-appliances",
    subcategorySlug: "built-in-ovens",
    room: "المطبخ المدمج",
    useCase: "خبز وطهي يومي",
    price: 21999,
    oldPrice: 24499,
    rating: 4.6,
    reviewCount: 91,
    stockLabel: "متوفر الآن",
    availability: "متاح مع خدمة معاينة مقاس الفتحة قبل التركيب.",
    warranty: "ضمان 3 سنوات.",
    delivery: "توصيل وتركيب خلال 72 ساعة.",
    installmentMonths: 12,
    installmentNote: "تقسيط مرن حتى 12 شهر.",
    energyLabel: "A",
    shortDescription:
      "فرن مدمج يمنح المطبخ مظهرًا متناسقًا مع مساحة داخلية رحبة وسهولة تنظيف.",
    description:
      "يخدم هذا الفرن الأسر التي تريد مستوى تشطيب راقٍ مع وظائف طهي أساسية وواضحة، ويمنح المطبخ مظهرًا مرتبًا ومتكاملًا ضمن وحدات الخزائن.",
    highlights: [
      "سعة داخلية مناسبة للعزائم الصغيرة والمتوسطة",
      "واجهة تحكم سهلة القراءة",
      "إضاءة داخلية لرؤية أوضح أثناء الطهي",
      "مظهر مدمج ينسجم مع المطابخ الحديثة",
    ],
    specs: [
      { label: "السعة", value: "76 لتر" },
      { label: "النوع", value: "بلت إن" },
      { label: "عدد الوظائف", value: "9 وظائف" },
      { label: "التحكم", value: "ميكانيكي + ديجيتال" },
      { label: "اللون", value: "أسود/ستانلس" },
    ],
    images: [pexels(19866416), pexels(14976360), pexels(7303733)],
    flags: { featured: true, newArrival: true, recommended: true },
    badge: "مطبخ أنيق",
    tags: ["فرن", "بلت إن", "مطبخ"],
    bundleSlugs: ["built-in-chef-bundle"],
  },
  {
    slug: "panasonic-microwave-grill",
    sku: "NEB-MW-005",
    name: "ميكروويف باناسونيك مع شواية 42 لتر",
    brandSlug: "samsung",
    categorySlug: "kitchen-appliances",
    subcategorySlug: "microwaves",
    room: "ركن التحضير السريع",
    useCase: "تسخين وطهي سريع",
    price: 11299,
    oldPrice: 12999,
    rating: 4.5,
    reviewCount: 142,
    stockLabel: "متوفر الآن",
    availability: "يشحن خلال يوم عمل واحد.",
    warranty: "ضمان سنتين.",
    delivery: "توصيل قياسي وسريع متاح.",
    installmentMonths: 6,
    installmentNote: "تقسيط على 6 أشهر للطلبات المؤهلة.",
    energyLabel: "A",
    shortDescription:
      "سعة كبيرة للعائلة مع شواية داخلية وبرامج جاهزة للاستخدام اليومي.",
    description:
      "اختيار عملي للمنازل التي تحتاج إلى تسخين سريع وتحضير وجبات بسيطة دون التضحية بالمساحة أو وضوح التحكم.",
    highlights: [
      "شواية داخلية لتحمير خفيف",
      "برامج تسخين وإذابة متعددة",
      "حجرة واسعة لأطباق العائلة",
      "واجهة أنيقة مناسبة للمطابخ الحديثة",
    ],
    specs: [
      { label: "السعة", value: "42 لتر" },
      { label: "القدرة", value: "1000 وات" },
      { label: "النوع", value: "سطحي" },
      { label: "وظيفة الشواية", value: "نعم" },
      { label: "اللون", value: "أسود" },
    ],
    images: [pexels(32168944), pexels(8135120), pexels(34635982)],
    flags: { featured: true, flashDeal: true, recommended: true },
    badge: "عرض سريع",
    tags: ["ميكروويف", "مطبخ", "شواية"],
    bundleSlugs: ["smart-kitchen-bundle", "built-in-chef-bundle"],
  },
  {
    slug: "tefal-airfryer-xl",
    sku: "NEB-AF-006",
    name: "قلاية هوائية تيفال XL سعة 7.5 لتر",
    brandSlug: "tefal",
    categorySlug: "kitchen-appliances",
    subcategorySlug: "air-fryers",
    room: "المطبخ السريع",
    useCase: "وجبات عائلية أخف",
    price: 8999,
    oldPrice: 10499,
    rating: 4.8,
    reviewCount: 233,
    stockLabel: "الأكثر طلبًا",
    availability: "توصيل خلال 24 ساعة مع كمية محدودة.",
    warranty: "ضمان سنتين.",
    delivery: "شحن سريع في المدن الرئيسية.",
    installmentMonths: 6,
    installmentNote: "تقسيط حتى 6 أشهر بدون فوائد على بطاقات محددة.",
    energyLabel: "A",
    shortDescription:
      "قلاية بسعة عائلية مع تصميم أنيق ولوحة تحكم سهلة تناسب الاستخدام اليومي.",
    description:
      "مثالية للأسر التي تبحث عن نتائج سريعة ومظهر مطبخ مرتب، مع مساحة تكفي الوجبات اليومية ومناسبات نهاية الأسبوع.",
    highlights: [
      "سلة واسعة للعائلة",
      "برامج مسبقة لوجبات متكررة",
      "تنظيف سهل بعد الاستخدام",
      "واجهة رقمية واضحة",
    ],
    specs: [
      { label: "السعة", value: "7.5 لتر" },
      { label: "القدرة", value: "1800 وات" },
      { label: "التحكم", value: "ديجيتال" },
      { label: "عدد البرامج", value: "8 برامج" },
      { label: "اللون", value: "أسود مطفي" },
    ],
    images: [pexels(29461935), pexels(29461930), pexels(7027852)],
    flags: {
      featured: true,
      bestseller: true,
      flashDeal: true,
      recommended: true,
      trending: true,
    },
    badge: "الأسرع نموًا",
    tags: ["قلاية", "هوائية", "مطبخ", "صحي"],
    bundleSlugs: ["smart-kitchen-bundle"],
  },
  {
    slug: "dyson-vacuum-cordless",
    sku: "NEB-VC-007",
    name: "مكنسة دايسون لاسلكية V15",
    brandSlug: "dyson",
    categorySlug: "cleaning-appliances",
    subcategorySlug: "vacuum-cleaners",
    room: "المنزل بالكامل",
    useCase: "تنظيف مرن وسريع",
    price: 38999,
    oldPrice: 42999,
    rating: 4.9,
    reviewCount: 117,
    stockLabel: "متوفر الآن",
    availability: "يشحن خلال 48 ساعة مع ملحقات أصلية.",
    warranty: "ضمان سنتين.",
    delivery: "توصيل سريع مجاني.",
    installmentMonths: 24,
    installmentNote: "تقسيط حتى 24 شهر للطلبات المؤهلة.",
    energyLabel: "A",
    shortDescription:
      "ممكنسة لاسلكية قوية بمرونة عالية تناسب السجاد والأرضيات والزوایا الضيقة.",
    description:
      "توفر تجربة تنظيف مريحة دون أسلاك مع تصميم خفيف نسبيًا وسهولة واضحة في التحويل بين الرؤوس والملحقات، لتناسب الروتين السريع داخل البيت.",
    highlights: [
      "رأس متعدد للأسطح المختلفة",
      "تشغيل لاسلكي مرن",
      "تفريغ سهل للخزان",
      "تصميم مريح للحركة اليومية",
    ],
    specs: [
      { label: "النوع", value: "لاسلكية" },
      { label: "مدة التشغيل", value: "حتى 60 دقيقة" },
      { label: "سعة الخزان", value: "0.76 لتر" },
      { label: "الوزن", value: "3.1 كجم" },
      { label: "الملحقات", value: "3 رؤوس تنظيف" },
    ],
    images: [pexels(6195949), pexels(8566427), pexels(13675289)],
    flags: { featured: true, newArrival: true, recommended: true, trending: true },
    badge: "فئة راقية",
    tags: ["مكنسة", "تنظيف", "لاسلكية"],
    bundleSlugs: ["new-home-bundle"],
  },
  {
    slug: "sharp-standing-fan",
    sku: "NEB-FN-008",
    name: "مروحة شارب ستاند 18 بوصة",
    brandSlug: "midea",
    categorySlug: "cooling-appliances",
    subcategorySlug: "fans",
    room: "غرفة المعيشة",
    useCase: "تبريد إضافي هادئ",
    price: 3499,
    oldPrice: 4299,
    rating: 4.4,
    reviewCount: 202,
    stockLabel: "متوفر الآن",
    availability: "متاح للشحن في نفس اليوم داخل نطاقات محددة.",
    warranty: "ضمان سنة.",
    delivery: "توصيل سريع.",
    installmentMonths: 3,
    installmentNote: "تقسيط قصير للطلبات المؤهلة.",
    energyLabel: "A",
    shortDescription:
      "مروحة أرضية بتصميم أنيق وتوزيع هواء مناسب للغرف اليومية وغرف المعيشة.",
    description:
      "حل اقتصادي وعملي لفترات الصيف مع سهولة ضبط الارتفاع والاتجاه، ومظهر بسيط لا يربك تنسيق المساحة.",
    highlights: [
      "3 سرعات تشغيل",
      "زاوية توزيع هواء واسعة",
      "قاعدة ثابتة",
      "ضجيج منخفض نسبيًا",
    ],
    specs: [
      { label: "المقاس", value: "18 بوصة" },
      { label: "عدد السرعات", value: "3" },
      { label: "اللون", value: "أسود" },
      { label: "التحكم", value: "ميكانيكي" },
      { label: "الاستخدام", value: "أرضي" },
    ],
    images: [pexels(29003660), pexels(34646246), pexels(13675289)],
    flags: { bestseller: true, flashDeal: true, recommended: true },
    badge: "صيف أخف",
    tags: ["مروحة", "تبريد", "صيف"],
    bundleSlugs: ["summer-cooling-bundle"],
  },
  {
    slug: "midea-split-ac",
    sku: "NEB-AC-009",
    name: "مكيف ميديا سبليت إنفرتر 2.25 حصان",
    brandSlug: "midea",
    categorySlug: "cooling-appliances",
    subcategorySlug: "air-conditioners",
    room: "غرفة المعيشة",
    useCase: "تبريد أساسي للصيف",
    price: 33999,
    oldPrice: 37999,
    rating: 4.7,
    reviewCount: 165,
    stockLabel: "حجز سريع",
    availability: "تركيب خلال 72 ساعة في المدن المتاحة.",
    warranty: "ضمان 5 سنوات على الضاغط وسنتان شاملتان.",
    delivery: "يشمل زيارة تركيب أولى.",
    installmentMonths: 24,
    installmentNote: "خطط تقسيط مرنة حتى 24 شهر.",
    energyLabel: "A++",
    shortDescription:
      "مكيف سبليت إنفرتر مناسب لغرف المعيشة والصالات مع استهلاك طاقة متوازن.",
    description:
      "يعطي تبريدًا مستقرًا ويخدم الأسر التي تريد حلاً موسميًا موثوقًا دون تعقيد في التشغيل. مناسب للغرف الكبيرة نسبيًا ومواسم الحر الطويلة.",
    highlights: [
      "تبريد إنفرتر أكثر استقرارًا",
      "توزيع هواء متعدد الاتجاهات",
      "واجهة تحكم سهلة",
      "ملائم لغرف الاستقبال المتوسطة والكبيرة",
    ],
    specs: [
      { label: "القدرة", value: "2.25 حصان" },
      { label: "النوع", value: "سبليت إنفرتر" },
      { label: "التشغيل", value: "تبريد فقط" },
      { label: "المساحة المناسبة", value: "حتى 24 م²" },
      { label: "اللون", value: "أبيض" },
    ],
    images: [pexels(19059039), pexels(3964341), pexels(2456270)],
    flags: {
      featured: true,
      bestseller: true,
      flashDeal: true,
      recommended: true,
      trending: true,
    },
    badge: "عرض الموسم",
    tags: ["مكيف", "تبريد", "إنفرتر"],
    bundleSlugs: ["summer-cooling-bundle", "new-home-bundle"],
  },
  {
    slug: "delonghi-oil-heater",
    sku: "NEB-HT-010",
    name: "دفاية ديلونجي زيتية 11 ريشة",
    brandSlug: "midea",
    categorySlug: "home-comfort",
    subcategorySlug: "heaters",
    room: "غرفة النوم",
    useCase: "دفء شتوي هادئ",
    price: 6899,
    oldPrice: 7999,
    rating: 4.4,
    reviewCount: 76,
    stockLabel: "متوفر الآن",
    availability: "شحن خلال يومي عمل.",
    warranty: "ضمان سنة.",
    delivery: "توصيل عادي أو سريع حسب المنطقة.",
    installmentMonths: 3,
    installmentNote: "دفعات قصيرة للبطاقات المؤهلة.",
    energyLabel: "A",
    shortDescription:
      "دفاية هادئة تمنح الغرفة دفئًا مريحًا دون ضجيج وتناسب غرف النوم والمعيشة.",
    description:
      "اختيار شتوي عملي للأسر التي تحتاج حرارة لطيفة موزعة بشكل مريح داخل الغرفة، مع تصميم كلاسيكي سهل الدمج مع الأثاث المنزلي.",
    highlights: [
      "تشغيل هادئ",
      "مستويات تسخين متعددة",
      "سهولة نقل بين الغرف",
      "ملائمة للاستخدام الليلي",
    ],
    specs: [
      { label: "عدد الريش", value: "11" },
      { label: "القدرة", value: "2500 وات" },
      { label: "مستويات الحرارة", value: "3" },
      { label: "عجلات", value: "نعم" },
      { label: "اللون", value: "أبيض" },
    ],
    images: [pexels(32504779), pexels(19059039), pexels(13675289)],
    flags: { recommended: true, newArrival: true },
    badge: "شتاء هادئ",
    tags: ["دفاية", "تدفئة", "راحة"],
    bundleSlugs: [],
  },
  {
    slug: "toshiba-water-dispenser",
    sku: "NEB-WD-011",
    name: "مبرد مياه توشيبا بارد/ساخن",
    brandSlug: "samsung",
    categorySlug: "kitchen-appliances",
    subcategorySlug: "water-dispensers",
    room: "ركن الضيافة",
    useCase: "مياه باردة وساخنة",
    price: 7799,
    oldPrice: 8999,
    rating: 4.5,
    reviewCount: 63,
    stockLabel: "متوفر الآن",
    availability: "متاح للشحن الفوري.",
    warranty: "ضمان سنتين.",
    delivery: "توصيل قياسي خلال 48 ساعة.",
    installmentMonths: 6,
    installmentNote: "تقسيط حتى 6 أشهر.",
    energyLabel: "A",
    shortDescription:
      "مبرد مياه أنيق للمطبخ أو المكتب المنزلي مع مياه باردة وساخنة طوال اليوم.",
    description:
      "يعطي ركن الضيافة مظهرًا مرتبًا مع فائدة يومية واضحة، ويخدم العائلات والمكاتب المنزلية التي تحتاج سرعة الوصول للمياه الساخنة والباردة.",
    highlights: [
      "تبريد وتسخين سريع",
      "واجهة بسيطة سهلة الاستخدام",
      "مظهر مناسب للمطبخ والمكتب",
      "حجم مناسب للمساحات المتوسطة",
    ],
    specs: [
      { label: "نوع المياه", value: "بارد / ساخن" },
      { label: "الخزانة", value: "سفلية" },
      { label: "اللون", value: "أسود" },
      { label: "نظام الأمان", value: "قفل للماء الساخن" },
      { label: "القدرة", value: "505 وات" },
    ],
    images: [pexels(17679555), pexels(4700381), pexels(17679555, 1200)],
    flags: { flashDeal: true, recommended: true },
    badge: "ركن الضيافة",
    tags: ["مبرد مياه", "ضيافة", "مطبخ"],
    bundleSlugs: ["smart-kitchen-bundle", "summer-cooling-bundle"],
  },
  {
    slug: "samsung-qled-tv",
    sku: "NEB-TV-012",
    name: "تلفزيون سامسونج QLED مقاس 65 بوصة",
    brandSlug: "samsung",
    categorySlug: "entertainment",
    subcategorySlug: "televisions",
    room: "غرفة المعيشة",
    useCase: "مشاهدة عائلية",
    price: 45999,
    oldPrice: 49999,
    rating: 4.9,
    reviewCount: 144,
    stockLabel: "متوفر الآن",
    availability: "شحن خلال 48 ساعة مع خدمة تثبيت اختيارية.",
    warranty: "ضمان سنتين.",
    delivery: "يشمل فحص شاشة عند الاستلام.",
    installmentMonths: 24,
    installmentNote: "تقسيط حتى 24 شهر على بطاقات مختارة.",
    energyLabel: "A",
    shortDescription:
      "شاشة كبيرة بألوان قوية ومظهر أنيق تمنح غرفة المعيشة حضورًا بصريًا فاخرًا.",
    description:
      "موجهة للعائلات التي تبحث عن شاشة رئيسية للمنزل، مع توازن ممتاز بين المقاس والصورة وسهولة الوصول للتطبيقات الأساسية والترفيه اليومي.",
    highlights: [
      "دقة 4K وصورة ساطعة",
      "واجهة ذكية سهلة التصفح",
      "إطار نحيف يعزز فخامة المساحة",
      "مناسبة لجلسات المشاهدة الطويلة",
    ],
    specs: [
      { label: "المقاس", value: "65 بوصة" },
      { label: "الدقة", value: "4K QLED" },
      { label: "النظام الذكي", value: "مدمج" },
      { label: "عدد منافذ HDMI", value: "4" },
      { label: "اللون", value: "أسود" },
    ],
    images: [pexels(13675289), pexels(29606737), pexels(13675289, 1100)],
    flags: {
      featured: true,
      bestseller: true,
      recommended: true,
      trending: true,
    },
    badge: "سينما منزلية",
    tags: ["تلفزيون", "شاشة", "ترفيه"],
    bundleSlugs: ["new-home-bundle", "movie-night-bundle"],
  },
  {
    slug: "nespresso-coffee-machine",
    sku: "NEB-CF-013",
    name: "ماكينة قهوة نسبريسو فيرتو",
    brandSlug: "bosch",
    categorySlug: "small-appliances",
    subcategorySlug: "coffee-machines",
    room: "ركن القهوة",
    useCase: "قهوة منزلية سريعة",
    price: 16999,
    oldPrice: 18499,
    rating: 4.7,
    reviewCount: 88,
    stockLabel: "متوفر الآن",
    availability: "متاح للشحن خلال 24 ساعة.",
    warranty: "ضمان سنة.",
    delivery: "توصيل سريع في المحافظات الرئيسية.",
    installmentMonths: 9,
    installmentNote: "تقسيط حتى 9 أشهر.",
    energyLabel: "A",
    shortDescription:
      "ماكينة قهوة منزلية بتصميم راقٍ لروتين صباحي ثابت وسهل ونتائج متكررة.",
    description:
      "تمنحك ركن قهوة منزليًا أنيقًا مع تشغيل سريع وحضور بصري جميل على الرخامة، وتناسب المستخدم الذي يريد تجربة يومية واضحة دون تعقيد.",
    highlights: [
      "تحضير سريع",
      "تصميم أنيق للرُخامة",
      "حجم مناسب للمطابخ الصغيرة",
      "سهولة تنظيف بعد الاستخدام",
    ],
    specs: [
      { label: "النوع", value: "كبسولات" },
      { label: "سعة الخزان", value: "1.2 لتر" },
      { label: "القدرة", value: "1350 وات" },
      { label: "إيقاف تلقائي", value: "نعم" },
      { label: "اللون", value: "أسود / فضي" },
    ],
    images: [pexels(10278414), pexels(31897998), pexels(29162221)],
    flags: { featured: true, newArrival: true, recommended: true },
    badge: "ركن القهوة",
    tags: ["قهوة", "ماكينة", "مطبخ"],
    bundleSlugs: ["morning-essentials-bundle", "movie-night-bundle"],
  },
  {
    slug: "kenwood-power-blender",
    sku: "NEB-BL-014",
    name: "خلاط كينوود باور 1200 وات",
    brandSlug: "tefal",
    categorySlug: "small-appliances",
    subcategorySlug: "blenders",
    room: "المطبخ اليومي",
    useCase: "عصائر وتحضير سريع",
    price: 4999,
    oldPrice: 5899,
    rating: 4.6,
    reviewCount: 119,
    stockLabel: "متوفر الآن",
    availability: "يشحن خلال 24 ساعة.",
    warranty: "ضمان سنة.",
    delivery: "توصيل سريع.",
    installmentMonths: 3,
    installmentNote: "تقسيط قصير للطلبات المؤهلة.",
    energyLabel: "A",
    shortDescription:
      "خلاط قوي للتحضير اليومي مع إبريق عملي يناسب العصائر والشوربات والمشروبات.",
    description:
      "يخدم الاستخدام المتكرر داخل البيت مع قدرة واضحة على الخلط السريع، ويمنح المطبخ جهازًا يوميًا سهل الدمج ضمن الروتين العائلي.",
    highlights: [
      "قدرة مناسبة للخلط الكثيف",
      "إبريق عملي للاستخدام اليومي",
      "سرعات متعددة",
      "تصميم مدمج لا يستهلك مساحة كبيرة",
    ],
    specs: [
      { label: "القدرة", value: "1200 وات" },
      { label: "السعة", value: "1.8 لتر" },
      { label: "عدد السرعات", value: "5" },
      { label: "الخامة", value: "إبريق مقاوم للكسر" },
      { label: "اللون", value: "ستانلس / أسود" },
    ],
    images: [pexels(1370084), pexels(7027760), pexels(7027852)],
    flags: { bestseller: true, recommended: true },
    badge: "استخدام يومي",
    tags: ["خلاط", "عصائر", "مطبخ"],
    bundleSlugs: ["smart-kitchen-bundle", "morning-essentials-bundle"],
  },
  {
    slug: "philips-hair-dryer",
    sku: "NEB-HD-015",
    name: "مجفف شعر فيليبس 2200 وات",
    brandSlug: "philips",
    categorySlug: "personal-care",
    subcategorySlug: "hair-dryers",
    room: "ركن العناية",
    useCase: "تجفيف يومي سريع",
    price: 3699,
    oldPrice: 4299,
    rating: 4.5,
    reviewCount: 97,
    stockLabel: "متوفر الآن",
    availability: "شحن سريع خلال يوم عمل.",
    warranty: "ضمان سنة.",
    delivery: "توصيل سريع.",
    installmentMonths: 3,
    installmentNote: "تقسيط قصير لبعض البطاقات.",
    energyLabel: "A",
    shortDescription:
      "مجفف شعر بتدفق قوي وتحكم حراري مناسب للعناية اليومية داخل المنزل.",
    description:
      "مناسب للاستخدام المنزلي المتكرر بفضل وزنه العملي وتدرج الحرارة السهل، ويمنحك مظهرًا مرتبًا بأقل مجهود يومي.",
    highlights: [
      "2200 وات لتجفيف أسرع",
      "درجتا حرارة وسرعتان",
      "فوهة مركزة للتصفيف",
      "تصميم خفيف نسبيًا",
    ],
    specs: [
      { label: "القدرة", value: "2200 وات" },
      { label: "عدد السرعات", value: "2" },
      { label: "الحرارة", value: "3 مستويات" },
      { label: "ملحقات", value: "فوهة تركيز" },
      { label: "اللون", value: "فضي / وردي" },
    ],
    images: [pexels(973406), pexels(32433132), pexels(973406, 1000)],
    flags: { newArrival: true, recommended: true },
    badge: "عناية يومية",
    tags: ["مجفف شعر", "عناية", "شخصي"],
    bundleSlugs: ["personal-care-bundle"],
  },
  {
    slug: "moulinex-kettle-glass",
    sku: "NEB-KT-016",
    name: "غلاية مولينكس زجاج 1.7 لتر",
    brandSlug: "philips",
    categorySlug: "small-appliances",
    subcategorySlug: "kettles",
    room: "ركن المشروبات",
    useCase: "غلي سريع للمشروبات",
    price: 2899,
    oldPrice: 3399,
    rating: 4.6,
    reviewCount: 143,
    stockLabel: "متوفر الآن",
    availability: "يشحن في نفس اليوم داخل نطاقات مختارة.",
    warranty: "ضمان سنة.",
    delivery: "توصيل سريع.",
    installmentMonths: 3,
    installmentNote: "تقسيط قصير متاح.",
    energyLabel: "A",
    shortDescription:
      "غلاية زجاجية أنيقة تسخّن بسرعة وتناسب ركن القهوة أو الاستخدام العائلي اليومي.",
    description:
      "تضيف لمسة حديثة إلى الرخامة مع تحكم سهل وسعة مناسبة للاستخدام اليومي، وتناسب محبي المشروبات الساخنة والروتين الصباحي السريع.",
    highlights: [
      "تسخين سريع",
      "هيكل زجاجي أنيق",
      "قاعدة دوران مريحة",
      "سعة مناسبة للعائلة",
    ],
    specs: [
      { label: "السعة", value: "1.7 لتر" },
      { label: "القدرة", value: "2200 وات" },
      { label: "الخامة", value: "زجاج" },
      { label: "إيقاف تلقائي", value: "نعم" },
      { label: "اللون", value: "أسود / شفاف" },
    ],
    images: [pexels(30319693), pexels(30319669), pexels(3847567)],
    flags: { bestseller: true, flashDeal: true, recommended: true },
    badge: "أكثر طلبًا",
    tags: ["غلاية", "مشروبات", "مطبخ"],
    bundleSlugs: ["morning-essentials-bundle", "smart-kitchen-bundle"],
  },
  {
    slug: "braun-beard-trimmer",
    sku: "NEB-GR-017",
    name: "ماكينة تشذيب براون بريسيجن",
    brandSlug: "philips",
    categorySlug: "personal-care",
    subcategorySlug: "grooming-kits",
    room: "ركن العناية",
    useCase: "تشذيب دقيق",
    price: 4199,
    oldPrice: 4799,
    rating: 4.7,
    reviewCount: 84,
    stockLabel: "متوفر الآن",
    availability: "متاح للشحن خلال 24 ساعة.",
    warranty: "ضمان سنة.",
    delivery: "توصيل سريع.",
    installmentMonths: 3,
    installmentNote: "دفعات قصيرة متاحة.",
    energyLabel: "A",
    shortDescription:
      "ماكينة تشذيب دقيقة للاستخدام المنزلي مع درجات متعددة ونتائج مرتبة باستمرار.",
    description:
      "مناسبة للروتين الشخصي المنتظم لمن يريد تحكمًا أوضح وخطوطًا أكثر دقة من دون تعقيد في الإعداد أو التنظيف.",
    highlights: [
      "درجات تشذيب متعددة",
      "شحن عملي للاستخدام اليومي",
      "ملاءمة جيدة للحواف الدقيقة",
      "تصميم سهل الإمساك",
    ],
    specs: [
      { label: "عدد الأطوال", value: "20 طولًا" },
      { label: "مدة التشغيل", value: "100 دقيقة" },
      { label: "الشحن", value: "سريع" },
      { label: "الاستعمال", value: "جاف" },
      { label: "اللون", value: "أسود" },
    ],
    images: [pexels(13631862), pexels(32433132), pexels(13631862, 1000)],
    flags: { recommended: true, newArrival: true },
    badge: "دقة أنيقة",
    tags: ["تشذيب", "عناية", "ماكينة"],
    bundleSlugs: ["personal-care-bundle"],
  },
  {
    slug: "sharp-upright-freezer",
    sku: "NEB-FZ-018",
    name: "فريزر شارب رأسي 7 درج",
    brandSlug: "samsung",
    categorySlug: "cooling-appliances",
    subcategorySlug: "freezers",
    room: "مخزن المطبخ",
    useCase: "تخزين أسبوعي كبير",
    price: 28499,
    oldPrice: 31999,
    rating: 4.6,
    reviewCount: 52,
    stockLabel: "متوفر الآن",
    availability: "شحن خلال 48 ساعة مع معاينة عند الاستلام.",
    warranty: "ضمان 5 سنوات على الموتور.",
    delivery: "توصيل مجاني.",
    installmentMonths: 18,
    installmentNote: "تقسيط حتى 18 شهر.",
    energyLabel: "A++",
    shortDescription:
      "فريزر رأسي عملي يمنح مساحة تخزين إضافية واضحة للعائلات ومحبي الشراء الشهري.",
    description:
      "يساعد على تنظيم المشتريات المجمدة بشكل أسهل بفضل الأدراج المنفصلة، ويمنح البيت حل تخزين مرتبًا بدلًا من التكدس داخل الثلاجة الأساسية.",
    highlights: [
      "7 أدراج واضحة للتنظيم",
      "سحب سهل للأصناف المخزنة",
      "استهلاك طاقة متوازن",
      "واجهة نظيفة مناسبة للمطابخ الحديثة",
    ],
    specs: [
      { label: "عدد الأدراج", value: "7" },
      { label: "السعة", value: "280 لتر" },
      { label: "النوع", value: "رأسي" },
      { label: "التجميد", value: "سريع" },
      { label: "اللون", value: "فضي" },
    ],
    images: [pexels(8032016), pexels(6631793), pexels(7027762)],
    flags: { recommended: true, bestseller: true },
    badge: "تخزين ذكي",
    tags: ["فريزر", "تخزين", "تبريد"],
    bundleSlugs: ["summer-cooling-bundle"],
  },
  {
    slug: "xiaomi-smart-projector",
    sku: "NEB-PJ-019",
    name: "بروجكتور شاومي سمارت 4K",
    brandSlug: "samsung",
    categorySlug: "entertainment",
    subcategorySlug: "projectors",
    room: "جلسات السينما المنزلية",
    useCase: "عرض مرن وكبير",
    price: 32999,
    oldPrice: 35999,
    rating: 4.6,
    reviewCount: 41,
    stockLabel: "طلب مسبق",
    availability: "يشحن خلال 4 أيام عمل.",
    warranty: "ضمان سنة.",
    delivery: "توصيل سريع مع دعم للإعداد الأولي.",
    installmentMonths: 12,
    installmentNote: "تقسيط حتى 12 شهر.",
    energyLabel: "A",
    shortDescription:
      "بروجكتور ذكي لجلسات مشاهدة مرنة في غرفة المعيشة أو غرفة الألعاب المنزلية.",
    description:
      "خيار مثالي لمن يريد شاشة كبيرة دون تعليق دائم، مع مرونة في الاستخدام الداخلي وتجربة مرئية ممتعة للعائلة والأصدقاء.",
    highlights: [
      "صورة كبيرة للمساحات المنزلية",
      "واجهة ذكية مبسطة",
      "مرونة في التحريك بين الغرف",
      "مناسب لجلسات الأفلام والألعاب",
    ],
    specs: [
      { label: "الدقة", value: "4K" },
      { label: "النظام", value: "سمارت" },
      { label: "مقاس العرض", value: "حتى 120 بوصة" },
      { label: "الاتصال", value: "واي فاي / بلوتوث" },
      { label: "اللون", value: "أسود" },
    ],
    images: [pexels(29606737), pexels(13675289), pexels(29606737, 1100)],
    flags: { newArrival: true, trending: true, recommended: true },
    badge: "جلسة سينما",
    tags: ["بروجكتور", "ترفيه", "مشاهدة"],
    bundleSlugs: ["movie-night-bundle"],
  },
  {
    slug: "ariston-built-in-hob",
    sku: "NEB-HB-020",
    name: "مسطح أريستون بلت إن 5 شعلة",
    brandSlug: "ariston",
    categorySlug: "built-in-appliances",
    subcategorySlug: "hobs",
    room: "المطبخ المدمج",
    useCase: "طهي عائلي واسع",
    price: 15499,
    oldPrice: 17699,
    rating: 4.5,
    reviewCount: 57,
    stockLabel: "متوفر الآن",
    availability: "تركيب حسب جدول المعاينة.",
    warranty: "ضمان 3 سنوات.",
    delivery: "يشمل تنسيق أولي مع فريق التركيب.",
    installmentMonths: 9,
    installmentNote: "تقسيط حتى 9 أشهر.",
    energyLabel: "A",
    shortDescription:
      "مسطح مدمج واسع للطهي العائلي بمظهر راقٍ يتكامل مع وحدات المطبخ الحديثة.",
    description:
      "يمنح المطبخ المدمج مظهرًا احترافيًا ويخدم الأسر التي تحتاج أكثر من وعاء في الوقت نفسه، مع توزيع شعلة مريح وسطح سهل التنظيف.",
    highlights: [
      "5 شعلات للاستخدام العائلي",
      "سطح سهل التنظيف",
      "مظهر بلت إن فاخر",
      "ينسجم مع الأفران المدمجة",
    ],
    specs: [
      { label: "عدد الشعلات", value: "5" },
      { label: "النوع", value: "غاز" },
      { label: "الخامة", value: "زجاج / ستانلس" },
      { label: "الإشعال", value: "ذاتي" },
      { label: "اللون", value: "أسود" },
    ],
    images: [pexels(7027852), pexels(8142867), pexels(7511699)],
    flags: { featured: true, recommended: true },
    badge: "تفصيل مطبخ فاخر",
    tags: ["مسطح", "بلت إن", "مطبخ"],
    bundleSlugs: ["built-in-chef-bundle"],
  },
];

const bundles: Bundle[] = [
  {
    slug: "smart-kitchen-bundle",
    name: "باقة المطبخ الذكي",
    description:
      "ثلاجة + ميكروويف + قلاية هوائية + غلاية لبدء مطبخ عملي ومتكامل من أول يوم.",
    image: pexels(7027762),
    oldPrice: 95296,
    price: 86999,
    badge: "توفير قوي",
    idealFor: "الانتقال إلى بيت جديد أو تجديد المطبخ الرئيسي.",
    productSlugs: [
      "samsung-family-hub-fridge",
      "panasonic-microwave-grill",
      "tefal-airfryer-xl",
      "moulinex-kettle-glass",
    ],
    benefits: [
      "تناغم بصري داخل المطبخ",
      "توفير أعلى من شراء المنتجات منفصلة",
      "أجهزة أساسية للاستخدام اليومي",
    ],
  },
  {
    slug: "new-home-bundle",
    name: "باقة البيت الجديد",
    description:
      "غسالة + مكنسة + تكييف + تلفزيون لتجهيز البيت بسرعة وبصورة متوازنة.",
    image: pexels(13675289),
    oldPrice: 149496,
    price: 136999,
    badge: "أعلى قيمة",
    idealFor: "الأسر الجديدة أو الشقق المؤثثة حديثًا.",
    productSlugs: [
      "lg-steam-washer",
      "dyson-vacuum-cordless",
      "midea-split-ac",
      "samsung-qled-tv",
    ],
    benefits: [
      "يرفع متوسط جاهزية البيت من اليوم الأول",
      "تقسيط أسهل على سلة واحدة",
      "تركيبة متوازنة بين الضروري واليومي",
    ],
  },
  {
    slug: "summer-cooling-bundle",
    name: "باقة التبريد الصيفية",
    description:
      "تكييف + مروحة + مبرد مياه + فريزر لتجهيز الموسم الحار من أول مرة.",
    image: pexels(19059039),
    oldPrice: 74296,
    price: 67999,
    badge: "جاهز للصيف",
    idealFor: "الأسر التي تستعد لموسم الصيف مبكرًا.",
    productSlugs: [
      "midea-split-ac",
      "sharp-standing-fan",
      "toshiba-water-dispenser",
      "sharp-upright-freezer",
    ],
    benefits: [
      "راحة أعلى خلال الحر الشديد",
      "تغطية احتياجات التبريد اليومية والموسمية",
      "تركيب وشحن منسق تحت طلب واحد",
    ],
  },
  {
    slug: "built-in-chef-bundle",
    name: "باقة المطبخ المدمج",
    description:
      "فرن بلت إن + مسطح + غسالة أطباق + ميكروويف لتخطيط مطبخ متناسق ومرتب.",
    image: pexels(7511699),
    oldPrice: 76796,
    price: 70999,
    badge: "مظهر راقٍ",
    idealFor: "المطابخ الجديدة التي تعتمد على التخطيط المدمج.",
    productSlugs: [
      "beko-built-in-oven",
      "ariston-built-in-hob",
      "bosch-quiet-dishwasher",
      "panasonic-microwave-grill",
    ],
    benefits: [
      "انسجام بصري في واجهة المطبخ",
      "تقليل قرارات الشراء المتفرقة",
      "أجهزة أساسية مع خدمة تركيب منظمة",
    ],
  },
  {
    slug: "morning-essentials-bundle",
    name: "باقة الصباح السريع",
    description:
      "ماكينة قهوة + غلاية + خلاط لروتين صباحي مرتب وسريع في مطبخ واحد.",
    image: pexels(31897998),
    oldPrice: 24897,
    price: 21999,
    badge: "ركن القهوة",
    idealFor: "من يقدّر المشروبات اليومية والسرعة داخل المطبخ.",
    productSlugs: [
      "nespresso-coffee-machine",
      "moulinex-kettle-glass",
      "kenwood-power-blender",
    ],
    benefits: [
      "ينشئ ركن قهوة ومشروبات متكامل",
      "أجهزة صغيرة بعائد يومي واضح",
      "مناسب كهدية منزل جديد أيضًا",
    ],
  },
  {
    slug: "personal-care-bundle",
    name: "باقة العناية اليومية",
    description:
      "مجفف شعر + ماكينة تشذيب لتجهيز ركن العناية الشخصية داخل المنزل.",
    image: pexels(973406),
    oldPrice: 8498,
    price: 7399,
    badge: "عناية منزلية",
    idealFor: "الروتين السريع والمرتب صباحًا ومساءً.",
    productSlugs: ["philips-hair-dryer", "braun-beard-trimmer"],
    benefits: [
      "أجهزة يومية أساسية بحجم صغير",
      "قيمة واضحة مقابل السعر",
      "خيار مناسب للهدايا العملية",
    ],
  },
  {
    slug: "movie-night-bundle",
    name: "باقة ليلة الفيلم",
    description:
      "تلفزيون + بروجكتور + ماكينة قهوة لتجربة مشاهدة منزلية دافئة ومكتملة.",
    image: pexels(29606737),
    oldPrice: 94997,
    price: 87499,
    badge: "جلسة متكاملة",
    idealFor: "عشاق الترفيه المنزلي والجلسات العائلية.",
    productSlugs: [
      "samsung-qled-tv",
      "xiaomi-smart-projector",
      "nespresso-coffee-machine",
    ],
    benefits: [
      "يرفع تجربة الترفيه داخل المنزل",
      "مزيج بين الشاشة الرئيسية والعرض المرن",
      "إضافة جهاز يومي يعزز قيمة الباقة",
    ],
  },
];

export const offerCards: OfferCard[] = [
  {
    title: "خصم حتى 18%",
    description: "على فئات التبريد والتهوية قبل ذروة الصيف.",
    accent: "تبريد موسمي",
    cta: "تسوّق عروض الصيف",
    href: "/offers",
  },
  {
    title: "باقات تجهيز البيت",
    description: "أسعار مجمعة وطلبات موحدة لتجهيز البيت الجديد بسرعة.",
    accent: "قيمة أعلى",
    cta: "استكشف الباقات",
    href: "/bundles",
  },
  {
    title: "تقسيط حتى 24 شهر",
    description: "خطة مريحة على المنتجات الأعلى سعرًا مع توضيح شهري كامل.",
    accent: "دفع آمن",
    cta: "اعرف خيارات الدفع",
    href: "/checkout",
  },
];

export const trustPoints: TrustPoint[] = [
  {
    title: "دفع إلكتروني آمن",
    description: "حماية كاملة لبيانات الدفع مع مؤشرات أمان واضحة أثناء الإتمام.",
  },
  {
    title: "توصيل وتركيب منسق",
    description: "مواعيد واضحة وتحديثات قبل الوصول للمنتجات الكبيرة والأجهزة المدمجة.",
  },
  {
    title: "ضمانات أصلية",
    description: "عرض الضمان، التغطية، وطبيعة الخدمة بعد البيع على صفحة كل منتج.",
  },
  {
    title: "خدمة تساعدك قبل القرار",
    description: "مقارنة سريعة، مواصفات سهلة، وبطاقات واضحة لا تشتت العميل.",
  },
];

export const roomCollections: RoomCollection[] = [
  {
    slug: "smart-kitchen",
    title: "تسوّق حسب الغرفة: المطبخ الذكي",
    description:
      "ابدأ من الأجهزة الأساسية ثم أضف الأجهزة الصغيرة التي ترفع سرعة الروتين اليومي.",
    image: pexels(7027762),
    href: "/categories/kitchen-appliances",
    highlights: ["ثلاجات", "ميكروويف", "قلايات هوائية"],
  },
  {
    slug: "living-room",
    title: "تسوّق حسب الاستخدام: غرفة المعيشة",
    description:
      "شاشات وتبريد ومراوح تمنح العائلة مساحة مريحة وواضحة للجلوس والمشاهدة.",
    image: pexels(13675289),
    href: "/categories/entertainment",
    highlights: ["تلفزيونات", "مكيفات", "مراوح"],
  },
  {
    slug: "laundry-zone",
    title: "تسوّق حسب الاستخدام: منطقة الغسيل والتنظيف",
    description:
      "دورة عناية متكاملة من الغسالة وحتى المكنسة مع منتجات تركز على الهدوء.",
    image: pexels(28479466),
    href: "/categories/cleaning-appliances",
    highlights: ["غسالات", "مكانس", "غسالات أطباق"],
  },
  {
    slug: "care-corner",
    title: "تسوّق حسب الغرفة: ركن العناية",
    description:
      "أجهزة صغيرة تمنحك نتائج ثابتة في الصباح والمساء بدون تعقيد أو فوضى.",
    image: pexels(973406),
    href: "/categories/personal-care",
    highlights: ["مجففات شعر", "أدوات تشذيب"],
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "مي عبدالسلام",
    city: "القاهرة",
    title: "التجربة أوضح من أي متجر جربته",
    quote:
      "سهولة الوصول للمواصفات والضمان وخيارات الدفع خلت قرار الشراء أسرع بكثير، خصوصًا مع الأجهزة الكبيرة.",
    rating: 5,
  },
  {
    name: "كريم حازم",
    city: "الإسكندرية",
    title: "الباقات مفيدة فعلًا",
    quote:
      "بدل ما أشتري كل جهاز لوحده، قدرت أجهز المطبخ كله بسلة واحدة وسعر أوضح وخدمة أفضل.",
    rating: 5,
  },
  {
    name: "سارة محسن",
    city: "المنصورة",
    title: "الثقة كانت حاضرة في صفحة الدفع",
    quote:
      "الملخص النهائي وخيارات الشحن وطريقة عرض الأمان والدفع الإلكتروني أعطوني راحة كبيرة قبل إتمام الطلب.",
    rating: 5,
  },
];

const categoryMap = new Map(categories.map((category) => [category.slug, category]));
const brandMap = new Map(brands.map((brand) => [brand.slug, brand]));
const subcategoryMap = new Map(
  categories.flatMap((category) =>
    category.subcategories.map((subcategory) => [
      `${category.slug}:${subcategory.slug}`,
      subcategory,
    ]),
  ),
);

const enrichProduct = (product: BaseProduct): StoreProduct => {
  const category = categoryMap.get(product.categorySlug);
  const brand = brandMap.get(product.brandSlug);
  const subcategory = subcategoryMap.get(
    `${product.categorySlug}:${product.subcategorySlug}`,
  );

  if (!category || !brand || !subcategory) {
    throw new Error(`منتج غير مرتبط بالتصنيفات الصحيحة: ${product.slug}`);
  }

  return {
    ...product,
    category,
    brand,
    subcategory,
    discountPercentage: buildPercentage(product.price, product.oldPrice),
    monthlyInstallment: product.installmentMonths
      ? Math.round(product.price / product.installmentMonths)
      : null,
  };
};

const enrichedProducts = products.map(enrichProduct);
const enrichedBundles = bundles.map((bundle) => ({
  ...bundle,
  savings: bundle.oldPrice - bundle.price,
  products: bundle.productSlugs
    .map((slug) => enrichedProducts.find((product) => product.slug === slug))
    .filter(Boolean) as StoreProduct[],
}));

const searchInProduct = (product: StoreProduct, search?: string) => {
  if (!search) {
    return true;
  }

  return [
    product.name,
    product.shortDescription,
    product.description,
    product.brand.name,
    product.category.name,
    product.subcategory.name,
    product.room,
    product.useCase,
    ...product.tags,
    ...product.specs.map((spec) => `${spec.label} ${spec.value}`),
  ].some((value) => slugIncludesQuery(value, search));
};

const sortProducts = (items: StoreProduct[], sort?: string) => {
  const nextItems = [...items];

  switch (sort) {
    case "price-asc":
      nextItems.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      nextItems.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      nextItems.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
      break;
    case "discount":
      nextItems.sort((a, b) => b.discountPercentage - a.discountPercentage);
      break;
    case "newest":
      nextItems.sort(
        (a, b) =>
          Number(Boolean(b.flags.newArrival)) - Number(Boolean(a.flags.newArrival)),
      );
      break;
    default:
      nextItems.sort((a, b) => {
        const scoreA =
          Number(Boolean(a.flags.recommended)) * 5 +
          Number(Boolean(a.flags.bestseller)) * 4 +
          Number(Boolean(a.flags.featured)) * 3 +
          Number(Boolean(a.flags.trending)) * 2 +
          a.rating;
        const scoreB =
          Number(Boolean(b.flags.recommended)) * 5 +
          Number(Boolean(b.flags.bestseller)) * 4 +
          Number(Boolean(b.flags.featured)) * 3 +
          Number(Boolean(b.flags.trending)) * 2 +
          b.rating;

        return scoreB - scoreA;
      });
      break;
  }

  return nextItems;
};

export const getNavigation = async () => {
  await wait();
  return navigation;
};

export const getCategories = async () => {
  await wait();
  return categories;
};

export const getBrands = async () => {
  await wait();
  return brands;
};

export const getBrandBySlug = async (slug: string) => {
  await wait();
  return brands.find((brand) => brand.slug === slug) ?? null;
};

export const getBundles = async () => {
  await wait();
  return enrichedBundles;
};

export const getBundleBySlug = async (slug: string) => {
  await wait();
  return enrichedBundles.find((bundle) => bundle.slug === slug) ?? null;
};

export const getProducts = async (filters: ProductFilters = {}) => {
  await wait();

  let result = enrichedProducts.filter((product) => {
    if (filters.category && product.categorySlug !== filters.category) {
      return false;
    }

    if (filters.subcategory && product.subcategorySlug !== filters.subcategory) {
      return false;
    }

    if (filters.brand && product.brandSlug !== filters.brand) {
      return false;
    }

    if (filters.room && !slugIncludesQuery(product.room, filters.room)) {
      return false;
    }

    if (filters.offersOnly && !product.oldPrice) {
      return false;
    }

    if (filters.tag && !product.tags.some((tag) => slugIncludesQuery(tag, filters.tag))) {
      return false;
    }

    return searchInProduct(product, filters.search);
  });

  result = sortProducts(result, filters.sort);

  if (filters.limit) {
    return result.slice(0, filters.limit);
  }

  return result;
};

export const getProductBySlug = async (slug: string) => {
  await wait();
  return enrichedProducts.find((product) => product.slug === slug) ?? null;
};

export const getCategoryBySlug = async (slug: string) => {
  await wait();
  return categories.find((category) => category.slug === slug) ?? null;
};

export const getSubcategoryBySlugs = async (
  categorySlug: string,
  subcategorySlug: string,
) => {
  await wait();
  return (
    categories
      .find((category) => category.slug === categorySlug)
      ?.subcategories.find((subcategory) => subcategory.slug === subcategorySlug) ?? null
  );
};

export const getRelatedProducts = async (slug: string) => {
  const product = await getProductBySlug(slug);

  if (!product) {
    return [];
  }

  return sortProducts(
    enrichedProducts.filter(
      (candidate) =>
        candidate.slug !== slug &&
        (candidate.categorySlug === product.categorySlug ||
          candidate.room === product.room),
    ),
    "rating",
  ).slice(0, 4);
};

export const getFrequentlyBoughtTogether = async (slug: string) => {
  const product = await getProductBySlug(slug);

  if (!product) {
    return [];
  }

  const bundleProducts = product.bundleSlugs.flatMap((bundleSlug) => {
    const bundle = enrichedBundles.find((item) => item.slug === bundleSlug);
    return bundle?.products ?? [];
  });

  return bundleProducts.filter((item) => item.slug !== product.slug).slice(0, 3);
};

export const buildProductReviews = (product: StoreProduct): Review[] => [
  {
    id: `${product.slug}-review-1`,
    name: "هالة محمود",
    role: "عميلة موثقة",
    title: "وصل مرتب وواضح كما هو معروض",
    content: `أكثر ما أعجبني في ${product.name} أن صفحة المنتج كانت دقيقة جدًا، وعند الاستلام وجدت نفس المواصفات وخيارات الضمان كما قُدمت في الموقع.`,
    rating: 5,
    verified: true,
    dateLabel: "منذ 8 أيام",
  },
  {
    id: `${product.slug}-review-2`,
    name: "أحمد فوزي",
    role: "عميل متكرر",
    title: "شراء سهل وخدمة مطمئنة",
    content: `القرار كان أسرع لأن تفاصيل ${product.brand.name} وخيارات التقسيط والشحن كانت واضحة. التجربة كلها أعطت إحساس متجر احترافي فعلًا.`,
    rating: 4,
    verified: true,
    dateLabel: "منذ 3 أسابيع",
  },
];

export const getHomepagePayload = async () => {
  await wait(60);

  return {
    hero: {
      eyebrow: "الصقور للأجهزة المنزلية والإلكترونيات",
      title: "متجر عربي فاخر للأجهزة الكهربائية يسهّل القرار ويزيد الثقة.",
      description:
        "تجربة تسوق منظمة بالكامل: تصفح واضح، فئات قابلة للتوسع، بطاقات قوية، مواصفات دقيقة، وباقات ذكية ترفع قيمة كل طلب.",
      primaryCta: { href: "/shop", label: "ابدأ التسوق الآن" },
      secondaryCta: { href: "/bundles", label: "استكشف الباقات" },
      heroImage: pexels(13675289),
      floatingCards: [
        {
          title: "شحن وتركيب منسق",
          description: "للأجهزة الكبيرة والطلبات متعددة القطع.",
        },
        {
          title: "تقسيط حتى 24 شهر",
          description: "مع عرض القسط الشهري مباشرة على المنتج.",
        },
        {
          title: "خصومات تتجدد يوميًا",
          description: "من الفلاش أوفر إلى الباقات الموسمية.",
        },
      ],
    },
    flashDeals: enrichedProducts
      .filter((product) => product.flags.flashDeal)
      .slice(0, 4),
    bestSellers: enrichedProducts
      .filter((product) => product.flags.bestseller)
      .slice(0, 6),
    newArrivals: enrichedProducts
      .filter((product) => product.flags.newArrival)
      .slice(0, 6),
    featuredProducts: enrichedProducts
      .filter((product) => product.flags.featured)
      .slice(0, 8),
    trending: enrichedProducts.filter((product) => product.flags.trending).slice(0, 4),
    recommended: enrichedProducts
      .filter((product) => product.flags.recommended)
      .slice(0, 4),
    discounted: enrichedProducts.filter((product) => product.oldPrice).slice(0, 6),
    bundles: enrichedBundles.slice(0, 4),
    brands,
    categories,
    testimonials,
    trustPoints,
    roomCollections,
    offerCards,
    stats: [
      { label: "منتج جاهز للتصفح", value: "20+" },
      { label: "باقة مهيأة لرفع قيمة السلة", value: "7" },
      { label: "ماركات موثوقة داخل المتجر", value: "8" },
      { label: "واجهة عربية يمين إلى يسار كاملة", value: "100%" },
    ],
  };
};

export const getOffersPayload = async () => {
  await wait();
  return {
    featuredOffers: enrichedProducts.filter((product) => product.flags.flashDeal),
    discountedProducts: enrichedProducts.filter((product) => product.oldPrice),
    bundles: enrichedBundles.filter((bundle) => bundle.savings > 1000),
    cards: offerCards,
  };
};

export const requireCategory = async (slug: string) => {
  const category = await getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  return category;
};

export const requireSubcategory = async (
  categorySlug: string,
  subcategorySlug: string,
) => {
  const subcategory = await getSubcategoryBySlugs(categorySlug, subcategorySlug);

  if (!subcategory) {
    notFound();
  }

  return subcategory;
};

export const requireBrand = async (slug: string) => {
  const brand = await getBrandBySlug(slug);

  if (!brand) {
    notFound();
  }

  return brand;
};

export const requireProduct = async (slug: string) => {
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return product;
};

export { enrichedProducts };
