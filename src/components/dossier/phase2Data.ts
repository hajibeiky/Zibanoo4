export type Phase2SectionId =
  | 'value-surplus'
  | 'intermediary'
  | 'bmc'
  | 'revenue'
  | 'competitors';

export interface Phase2SectionMeta {
  id: Phase2SectionId;
  number: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  keyStat: string;
  tag: string;
}

export const PHASE2_SECTIONS: Phase2SectionMeta[] = [
  {
    id: 'value-surplus',
    number: '۸',
    title: 'ارزش، ابعاد سه‌گانه و مازاد اقتصادی',
    shortTitle: 'ارزش و مازاد اقتصادی',
    subtitle: 'چرا زیبانو ارزش پرداخت دارد؟ تحلیل ارزش به‌کارگیری، مبادله‌ای، استراتژیک و مازاد مصرف‌کننده',
    keyStat: '۱۵۰ هزار تومان مازاد نمونه',
    tag: 'ارزش‌آفرینی'
  },
  {
    id: 'intermediary',
    number: '۹',
    title: 'واسطه‌گری الکترونیکی و کارکردهای ۴گانه',
    shortTitle: 'نقش واسطه‌گری',
    subtitle: 'بررسی جایگاه زیبانو به‌عنوان واسطه ارزش‌آفرین، کاهش ارتباطات و صرفه‌جویی مقیاس',
    keyStat: '۴ کارکرد کلیدی واسطه‌گری',
    tag: 'واسطه دیجیتال'
  },
  {
    id: 'bmc',
    number: '۱۰',
    title: 'بوم مدل کسب‌وکار (BMC)',
    shortTitle: 'بوم مدل کسب‌وکار',
    subtitle: 'نقشه ۹بخشی زیبانو از بخش‌های مشتریان و ارزش پیشنهادی تا زیرساخت، شرکا و جریان درآمدی',
    keyStat: '۹ بلوک تعاملی بوم',
    tag: 'معماری مدل'
  },
  {
    id: 'revenue',
    number: '۱۱',
    title: 'معماری جریان درآمدی و توجیه اقتصادی',
    shortTitle: 'جریان درآمدی',
    subtitle: 'ترکیب کمیسیون، اشتراک و تبلیغات؛ همسویی با بازار هدف و مدل‌های غیرمنتخب فاز فعلی',
    keyStat: '۳ جریان فعال + ۳ مدل آتی',
    tag: 'پایداری مالی'
  },
  {
    id: 'competitors',
    number: '۱۲',
    title: 'تحلیل تطبیقی رقبا',
    shortTitle: 'ماتریس رقبا',
    subtitle: 'مقایسه ساختاری زیبانو با ۵ رقیب بازار در ۸ معیار کلیدی محصول، فناوری و خدمات در محل',
    keyStat: '۶ سامانه × ۸ معیار',
    tag: 'مزیت رقابتی'
  }
];

export interface ValueDimensionItem {
  id: 'use' | 'exchange' | 'strategic';
  title: string;
  englishLabel: string;
  coreIdea: string;
  highlights: { label: string; detail: string }[];
  deepNote: string;
}

export const VALUE_CORE_PROPOSITION = {
  headline: 'حذف سردرگمی جست‌وجو و به حداقل رساندن ریسک انتخاب',
  summary:
    'در روش سنتی مشتری برای یک رزرو باید صفحات متعدد اینستاگرام را ببیند و با ۵ آرایشگاه تماس بگیرد. زیبانو با تجمیع اطلاعات، مقایسه قیمت و کاهش اتلاف وقت، ارزش ملموس خلق می‌کند.'
};

export const VALUE_DIMENSIONS: ValueDimensionItem[] = [
  {
    id: 'use',
    title: 'ارزش به‌کارگیری',
    englishLabel: 'Use Value',
    coreIdea: 'ارزش ذهنی و نسبی است و بر اساس نیاز هر گروه از کاربران تعریف می‌شود.',
    highlights: [
      {
        label: 'بانوان جوان',
        detail: 'مشاهده نمونه‌کارهای دقیق و دسته‌بندی‌شده پیش از تصمیم‌گیری نهایی.'
      },
      {
        label: 'آقایان پرمشغله',
        detail: 'یافتن سریع باربرشاپ معتبر و رزرو آنلاین بدون تماس تلفنی.'
      },
      {
        label: 'سالمندان و مادران',
        detail: 'دسترسی مطمئن به خدمات زیبایی و مراقبت شخصی در منزل.'
      }
    ],
    deepNote:
      'وجه مشترک هر سه گروه، صرفه‌جویی در زمان و کاهش تردید است؛ همین منفعت ذهنی انگیزه استفاده مستمر از پلتفرم را شکل می‌دهد.'
  },
  {
    id: 'exchange',
    title: 'ارزش مبادله‌ای',
    englishLabel: 'Exchange Value',
    coreIdea: 'زیبانو در هر دو سمت بازار دو ارزش مبادله‌ای متمایز خلق می‌کند.',
    highlights: [
      {
        label: 'سمت مشتری',
        detail: 'استفاده از سایت رایگان است؛ مشتری هزینه خدمت را با اطمینان از کیفیت و قیمت از طریق زیبانو می‌پردازد.'
      },
      {
        label: 'سمت آرایشگر',
        detail: 'پرداخت کارمزد یا حق اشتراک در ازای دریافت مشتری واقعی و بازاریابی هدفمند.'
      }
    ],
    deepNote:
      'تفکیک هزینه پلتفرم از کاربر نهایی، مانع ورود مشتریان را حذف کرده و تمایل آرایشگران را به پرداخت مبتنی بر نتیجه افزایش می‌دهد.'
  },
  {
    id: 'strategic',
    title: 'ارزش استراتژیک',
    englishLabel: 'Strategic Value',
    coreIdea: 'فراتر از نرم‌افزار نوبت‌دهی؛ خلق دارایی داده و برند مرجع مقایسه.',
    highlights: [
      {
        label: 'پایگاه داده متمرکز',
        detail: 'ثبت داده‌های تقاضا (مدل‌های محبوب، محله‌های پرتقاضا و الگوهای زمانی) برای تصمیم‌سازی آتی.'
      },
      {
        label: 'برند مرجع اعتماد',
        detail: 'تبدیل قابلیت مقایسه شفاف به معیار اعتماد مشتریان هنگام انتخاب سالن.'
      }
    ],
    deepNote:
      'هرچه تراکنش‌ها و مقایسه‌ها روی پلتفرم بیشتر شود، کیفیت داده‌های بازار و مزیت شبکه‌ای زیبانو عمیق‌تر خواهد شد.'
  }
];

// Exact sample numbers documented in Phase 2 PDF (Page 2)
export const PDF_SURPLUS_BASELINE = {
  totalMonetaryValueThousand: 200,
  experienceCostThousand: 50,
  surplusThousand: 150,
  note: 'مثال نمونه سند فاز دوم: سقف ارزش ذهنی ۲۰۰ هزار تومان − هزینه زمانی/راحتی ۵۰ هزار تومان = ۱۵۰ هزار تومان مازاد مصرف‌کننده.'
};

export const SUPPLIER_VALUE_ADDED_MODEL = {
  formulaSummary: 'ارزش افزوده سالن = قیمت فروش خدمت − بهای عوامل تولید (مواد، اجاره، قبض و دستمزد)',
  mechanism:
    'زیبانو بدون افزایش قیمت برای مشتری، با پر کردن نوبت‌های خالی سالن و کاهش هزینه‌های تبلیغات، درآمد سالن را روی همان هزینه‌های ثابت بالا می‌برد.'
};

export interface IntermediaryFunctionItem {
  id: string;
  letter: string;
  title: string;
  shortBenefit: string;
  traditionalFriction: string;
  zibanoMechanism: string;
  metricTag: string;
}

export const INTERMEDIARY_DEFINITION = {
  headline: 'زیبانو یک واسطه الکترونیکی (Intermediary) دوطرفه است',
  summary:
    'زیبانو نه خود آرایشگر است و نه مشتری؛ بلکه بستری تخصصی بین متقاضیان خدمات زیبایی و سالن‌هاست تا دو طرف یکدیگر را بیابند، تعرفه‌ها را مقایسه کنند و نوبت رزرو نمایند.'
};

export const INTERMEDIARY_FUNCTIONS: IntermediaryFunctionItem[] = [
  {
    id: 'contacts',
    letter: 'الف',
    title: 'کاهش تعداد ارتباطات تجاری',
    shortBenefit: 'تجمیع جست‌وجوها و تبلیغات پراکنده در یک نقطه متمرکز',
    traditionalFriction: 'مشتری ناچار به بررسی ده‌ها پیج و تماس با ۱۰ سالن است؛ آرایشگر هم باید هزینه سنگین تبلیغات بدهد.',
    zibanoMechanism: 'تمام سالن‌ها، تعرفه‌ها و نمونه‌کارها در یک پلتفرم دیده می‌شوند و ارتباطات موردنیاز معامله به حداقل می‌رسد.',
    metricTag: 'تمرکز ۱۰ به ۱'
  },
  {
    id: 'scale',
    letter: 'ب',
    title: 'افزایش مقیاس و صرفه‌جویی ناشی از مقیاس',
    shortBenefit: 'هدایت تقاضای شهری به سانس‌های خالی سالن‌ها',
    traditionalFriction: 'بسیاری از سالن‌ها در ساعات یا روزهای خاصی نوبت خالی دارند اما هزینه‌های ثابت (اجاره و حقوق) پابرجاست.',
    zibanoMechanism: 'تجمیع تقاضا در شهر باعث تقسیم هزینه‌های ثابت سالن روی نوبت‌های بیشتر و تحقق صرفه‌جویی مقیاس بدون فشار مالی می‌شود.',
    metricTag: 'تکمیل ظرفیت خالی'
  },
  {
    id: 'expertise',
    letter: 'ج',
    title: 'ایجاد ارزش از طریق تخصص و تجربه',
    shortBenefit: 'دسته‌بندی فنی خدمات زنانه/آقایان و اتصال به نمونه‌کار مرتبط',
    traditionalFriction: 'در شبکه‌های اجتماعی نمونه‌کارها نامرتبط و پراکنده هستند و مشتری تصویر دقیقی از خدمت موردنظر ندارد.',
    zibanoMechanism: 'تفکیک تخصصی بانوان و آقایان و زیرشاخه‌ها (رنگ، لایت، بالیاژ، فید، ریش) همراه با تعرفه و نمونه‌کار دقیق همان خدمت.',
    metricTag: 'تخصص دسته‌بندی‌شده'
  },
  {
    id: 'risk',
    letter: 'د',
    title: 'ایجاد ارزش از طریق کاهش ریسک',
    shortBenefit: 'اطمینان از قیمت، کیفیت و جلوگیری از تداخل نوبت‌ها',
    traditionalFriction: 'نگرانی مشتری درباره تغییر قیمت نهایی، تطابق کیفیت با انتظار و از دست رفتن نوبت تلفنی.',
    zibanoMechanism: 'انتشار قیمت شفاف، نمایش نمونه‌کار، مدیریت آنلاین نوبت و منطق «جلوگیری از ثبت نوبت تکراری» برای حذف تداخل زمانی.',
    metricTag: 'حذف نوبت تکراری'
  }
];

export const INTERMEDIARY_ELIMINATION_TEST = {
  criterion: 'معیار درس: «واسطه ارزش‌آفرین کسی است که با حذف آن، دو طرف رابطه تجاری آسیب ببینند.»',
  withoutZibano: [
    'مشتری دوباره باید ساعت‌ها در شبکه‌های اجتماعی جست‌وجو کند و با چند سالن تماس بگیرد.',
    'آرایشگر ناچار به پرداخت هزینه‌های سنگین تبلیغات یا تحمل ظرفیت خالی سالن می‌شود.'
  ],
  withZibano: [
    'زیبانو هزینه خود را (کارمزد یا اشتراک) دقیقاً از محلی تأمین می‌کند که خودش ارزش ساخته است: افزایش نوبت‌های واقعی سالن‌ها.'
  ]
};

export interface BmcBlockItem {
  id:
    | 'partners'
    | 'activities'
    | 'resources'
    | 'value-prop'
    | 'relationships'
    | 'channels'
    | 'segments'
    | 'costs'
    | 'revenue';
  num: string;
  title: string;
  englishTitle: string;
  coreQuestion: string;
  shortBullets: string[];
  detailSummary: string;
  group: 'frontstage' | 'value' | 'backstage' | 'finance';
}

export const BMC_BLOCKS: BmcBlockItem[] = [
  {
    id: 'segments',
    num: '۱',
    title: 'بخش‌های مشتریان',
    englishTitle: 'Customer Segments',
    coreQuestion: 'مشتری کیست و چرا زیبانو را انتخاب می‌کند؟',
    shortBullets: [
      'مشتریان نهایی (بانوان و آقایان): خریدار «صرفه‌جویی زمانی و انتخاب آگاهانه».',
      'آرایشگران و صاحبان سالن: خریدار «جذب مشتری هدفمند و پر کردن ظرفیت خالی».'
    ],
    detailSummary:
      'در اینستاگرام قیمت شفاف نیست و مقایسه دشوار است؛ زیبانو اطلاعات پراکنده را برای مشتری یکپارچه کرده و برای سالن‌ها جایگزین هزینه‌های سنگین تبلیغاتی می‌شود.',
    group: 'frontstage'
  },
  {
    id: 'value-prop',
    num: '۲',
    title: 'ارزش پیشنهادی',
    englishTitle: 'Value Proposition',
    coreQuestion: 'چه ارزشمندی به مشتری می‌دهیم؟',
    shortBullets: [
      'برای مشتریان: «انتخاب آگاهانه و رزرو آسان بدون اتلاف وقت» با مقایسه قیمت و نمونه‌کار.',
      'برای آرایشگران: «دیده شدن در بستر تخصصی و دریافت نوبت آنلاین» برای پر کردن ساعات خالی.'
    ],
    detailSummary:
      'ارزش اصلی تبدیل جست‌وجوی پراکنده به مقایسه همزمان در یک محیط شفاف برای مشتری و کاهش هزینه جذب مشتری برای آرایشگران است.',
    group: 'value'
  },
  {
    id: 'channels',
    num: '۳',
    title: 'کانال‌ها',
    englishTitle: 'Channels',
    coreQuestion: 'چه بخشی آنلاین و چه بخشی حضوری است؟',
    shortBullets: [
      'آنلاین: وب‌سایت رسمی زیبانو + اینستاگرام و تلگرام برای بازاریابی.',
      'تحویل خدمت: جست‌وجو، مقایسه و رزرو آنلاین؛ انجام فیزیکی خدمت حضوری (در سالن یا منزل).'
    ],
    detailSummary:
      'زیبانو یک «سرویس ترکیبی» است و نقش پل ارتباطی میان مرحله انتخاب برخط و اجرای حضوری خدمت زیبایی را ایفا می‌کند.',
    group: 'frontstage'
  },
  {
    id: 'relationships',
    num: '۴',
    title: 'ارتباط با مشتریان',
    englishTitle: 'Customer Relationships',
    coreQuestion: 'چگونه با دو سمت بازار در ارتباط هستیم؟',
    shortBullets: [
      'مشتریان: رزرو آنلاین، ثبت نظر و امتیازدهی به سالن‌ها + پشتیبانی آنلاین.',
      'آرایشگران: پنل اختصاصی مدیریت نوبت + سیستم یادآوری پیامکی در فاز بعدی.'
    ],
    detailSummary:
      'ارتباط مستمر بر پایه شفافیت بازخورد، پاسخ‌گویی آنلاین به رزروها و برنامه‌ریزی پیامکی برای جلوگیری از فراموشی نوبت بنا شده است.',
    group: 'frontstage'
  },
  {
    id: 'revenue',
    num: '۵',
    title: 'جریان‌های درآمدی',
    englishTitle: 'Revenue Streams',
    coreQuestion: 'مدل درآمدی پلتفرم چگونه کار می‌کند؟',
    shortBullets: [
      'کارمزد از آرایشگران: درصد مشخص از هر نوبت موفق رزروشده.',
      'اشتراک ویژه: پلن ماهانه برای قرارگیری در صدر نتایج و ثبت نمونه‌کار نامحدود.'
    ],
    detailSummary:
      'مدل کارمزد برای سالن‌ها کاملاً منصفانه است زیرا آرایشگر فقط پس از دریافت مشتری واقعی هزینه می‌پردازد؛ اشتراک ویژه نیز درآمد ثابت پلتفرم را می‌سازد.',
    group: 'finance'
  },
  {
    id: 'resources',
    num: '۶',
    title: 'منابع کلیدی',
    englishTitle: 'Key Resources',
    coreQuestion: 'منابع اصلی شرکت کدام‌اند؟',
    shortBullets: [
      'فنی: سامانه تحت وب (React) به‌عنوان زیرساخت اصلی.',
      'اطلاعاتی و انسانی: پایگاه داده سالن‌ها و تعرفه‌ها + تیم توسعه، پشتیبانی و جذب سالن.'
    ],
    detailSummary:
      'هم‌افزایی زیرساخت نرم‌افزاری سبک، دیتابیس ساختاریافته خدمات/نمونه‌کارها و تیم عملیات جذب سالن هسته دارایی زیبانو است.',
    group: 'backstage'
  },
  {
    id: 'activities',
    num: '۷',
    title: 'فعالیت‌های کلیدی',
    englishTitle: 'Key Activities',
    coreQuestion: 'کار روزمره و اصلی زیبانو چیست؟',
    shortBullets: [
      'توسعه و به‌روزرسانی مداوم بستر یکپارچه مقایسه و رزرو آنلاین.',
      'جذب و احراز هویت آرایشگاه‌های معتبر + بازاریابی دیجیتال برای جذب مشتریان.'
    ],
    detailSummary:
      'تضمین کیفیت داده‌های سالن‌ها از طریق احراز هویت و حفظ تعادل عرضه و تقاضا محور فعالیت‌های روزمره پلتفرم است.',
    group: 'backstage'
  },
  {
    id: 'partners',
    num: '۸',
    title: 'شرکای کلیدی',
    englishTitle: 'Key Partners',
    coreQuestion: 'شرکای راهبردی و زیرساختی چه کسانی هستند؟',
    shortBullets: [
      'آرایشگاه‌ها و سالن‌های زیبایی (مهم‌ترین شرکای ارائه‌دهنده خدمت).',
      'سرویس‌های نقشه (مانند OpenStreetMap) و درگاه‌های پرداخت در فاز توسعه.'
    ],
    detailSummary:
      'سالن‌های معتبر قلب ارائه خدمت هستند و سرویس‌های نقشه و درگاه پرداخت تجربه مکانی و مالی سامانه را تکمیل می‌کنند.',
    group: 'backstage'
  },
  {
    id: 'costs',
    num: '۹',
    title: 'ساختار هزینه‌ها',
    englishTitle: 'Cost Structure',
    coreQuestion: 'هزینه‌های ثابت و متغیر پلتفرم کدام‌اند؟',
    shortBullets: [
      'هزینه‌های ثابت: توسعه و نگهداری سامانه، هاست/دامنه (Server/Domain) و بازاریابی بلندمدت.',
      'هزینه‌های متغیر: پشتیبانی فنی با رشد کاربران، تبلیغات کلیکی و ارتقاء زیرساخت.'
    ],
    detailSummary:
      'ساختار هزینه نرم‌افزاری چابک است و بخش متغیر آن متناسب با رشد واقعی کاربران و نیاز زیرساختی افزایش می‌یابد.',
    group: 'finance'
  }
];

export interface RevenueStreamModel {
  id: 'commission' | 'subscription' | 'advertising';
  title: string;
  englishLabel: string;
  description: string;
  rationale: string;
  revenueNature: string;
}

export const SELECTED_REVENUE_MODELS: RevenueStreamModel[] = [
  {
    id: 'commission',
    title: 'حق تراکنش / کمیسیون',
    englishLabel: 'Commission & Transaction Fee',
    description: 'دریافت درصدی از مبلغ هر رزرو موفقی که از طریق زیبانو انجام می‌شود.',
    rationale: 'ریسک اولیه سالن‌ها را صفر می‌کند؛ آرایشگر فقط وقتی مشتری واقعی بگیرد هزینه می‌پردازد.',
    revenueNature: 'درآمد پویا و متغیر'
  },
  {
    id: 'subscription',
    title: 'حق اشتراک ویژه',
    englishLabel: 'Subscription',
    description: 'پلن‌های ماهانه یا سالانه برای دسترسی سالن‌ها به امکانات ویژه.',
    rationale: 'سالن‌های خواهان دیده‌شدن بیشتر، برای صدر نتایج (Featured Listing) و نمونه‌کار نامحدود اشتراک می‌خرند.',
    revenueNature: 'درآمد ثابت و تکرارشونده'
  },
  {
    id: 'advertising',
    title: 'تبلیغات و اسپانسرشیپ',
    englishLabel: 'Advertising & Sponsorship',
    description: 'نمایش بنر برندهای مرتبط زیبایی و مراقبت پوست در صفحه اصلی یا نتایج جست‌وجو.',
    rationale: 'مخاطب هدفمند زیبانو فضای تبلیغاتی ارزشمندی برای برندهای لوازم آرایشی می‌سازد.',
    revenueNature: 'درآمد جانبی هدفمند'
  }
];

export const REVENUE_JUSTIFICATIONS = [
  {
    id: 'barber-fit',
    title: 'همسویی با رفتار آرایشگران',
    summary: 'آرایشگران در ایران با مدل «درصدی از فروش» (مشابه اسنپ و دیجی‌کالا) آشنا هستند و کارمزد نتیجه‌محور را به هزینه تبلیغاتی سنگین ترجیح می‌دهند.'
  },
  {
    id: 'customer-fit',
    title: 'همسویی با رفتار مشتریان',
    summary: 'استفاده از سایت برای مشتری رایگان است؛ این رویکرد اصطکاک جذب کاربر را حذف کرده و نرخ تبدیل جست‌وجو به رزرو را بالا می‌برد.'
  },
  {
    id: 'sustainability',
    title: 'پایداری مالی (Sustainability)',
    summary: 'ترکیب «کمیسیون» (درآمد پویا) با «اشتراک» (درآمد ثابت ماهانه) جریان نقدینگی پلتفرم را در ماه‌های کم‌رزرو نیز پایدار نگه می‌دارد.'
  }
];

export const EXCLUDED_REVENUE_MODELS = [
  {
    id: 'sale-markup',
    title: 'فروش و مارک‌آپ (Sale & Markup)',
    reason: 'زیبانو مالک خدمات یا کالا نیست و صرفاً نقش واسطه دارد؛ بنابراین اعمال مارک‌آپ روی تعرفه سالن‌ها موضوعیت ندارد.'
  },
  {
    id: 'franchise',
    title: 'فرنچایز و لایسنس',
    reason: 'مناسب فازهای بلندمدت و پس از تثبیت کامل برند زیبانو در بازار است و در فاز فعلی اولویت ندارد.'
  },
  {
    id: 'time-based',
    title: 'حق مشترک زمانی (Time-based)',
    reason: 'زیبانو خدمت را به‌صورت ساعتی نمی‌فروشد؛ هر رزرو به‌صورت یک نوبت خدمت مشخص ارائه می‌شود.'
  }
];

export interface CompetitorInfo {
  id: 'zibanoo' | 'sandaly' | 'planovin' | 'vaghtghabli' | 'reservam' | 'sisno';
  name: string;
  englishName?: string;
  isZibano?: boolean;
  coreFocus: string;
  keyAdvantage: string;
}

export type SupportLevel = 'yes' | 'partial' | 'no';

export interface CompetitorCriterionRow {
  id: string;
  criterion: string;
  isDifferentiator?: boolean;
  values: Record<
    CompetitorInfo['id'],
    {
      status: SupportLevel;
      text: string;
    }
  >;
}

export const COMPETITORS_LIST: CompetitorInfo[] = [
  {
    id: 'zibanoo',
    name: 'زیبانو',
    englishName: 'Zibanoo',
    isZibano: true,
    coreFocus: 'تجربه کاربری مشتری، شبیه‌ساز هوشمند و رزرو هدفمند',
    keyAdvantage: 'ترکیب AI شبیه‌ساز، شخصی‌سازی و تجربه مدرن'
  },
  {
    id: 'sandaly',
    name: 'صندلی',
    englishName: 'Sandaly',
    coreFocus: 'دایرکتوری سالن‌ها، رزرو و تخفیف',
    keyAdvantage: 'تنوع مراکز و تخفیف‌های دوره‌ای'
  },
  {
    id: 'planovin',
    name: 'پلنوین',
    englishName: 'Planovin',
    coreFocus: 'مدیریت سالن، CRM، شیفت، کمیسیون و رزرو',
    keyAdvantage: 'ابزار کامل CRM، پرسنل و مالی سالن'
  },
  {
    id: 'vaghtghabli',
    name: 'وقت قبلی',
    coreFocus: 'جست‌وجو و رزرو آنلاین سالن‌های زیبایی',
    keyAdvantage: 'پوشش سراسری و دسترسی ساده به نظرات'
  },
  {
    id: 'reservam',
    name: 'رزرور',
    englishName: 'Reservam',
    coreFocus: 'معرفی سالن‌ها و ثبت نوبت آنلاین',
    keyAdvantage: 'سهولت رزرو اولیه'
  },
  {
    id: 'sisno',
    name: 'سیسنو / موآرا',
    coreFocus: 'مدیریت نوبت، شیفت و باشگاه مشتریان',
    keyAdvantage: 'مدیریت منظم چارت و مشتریان'
  }
];

export const COMPETITOR_MATRIX_ROWS: CompetitorCriterionRow[] = [
  {
    id: 'focus',
    criterion: 'تمرکز اصلی محصول',
    values: {
      zibanoo: { status: 'yes', text: 'تجربه کاربری مشتری، شبیه‌ساز هوشمند و رزرو هدفمند' },
      sandaly: { status: 'partial', text: 'دایرکتوری سالن‌ها، رزرو و تخفیف' },
      planovin: { status: 'partial', text: 'مدیریت سالن، CRM، شیفت، کمیسیون و رزرو' },
      vaghtghabli: { status: 'partial', text: 'جست‌وجو و رزرو آنلاین سالن‌های زیبایی' },
      reservam: { status: 'partial', text: 'معرفی سالن‌ها و ثبت نوبت آنلاین' },
      sisno: { status: 'partial', text: 'مدیریت نوبت، شیفت و باشگاه مشتریان' }
    }
  },
  {
    id: 'ai-tryon',
    criterion: 'شبیه‌ساز زیبایی چهره (AI Try-On)',
    isDifferentiator: true,
    values: {
      zibanoo: { status: 'yes', text: 'دارد (مزیت متمایز)' },
      sandaly: { status: 'no', text: 'ندارد' },
      planovin: { status: 'no', text: 'ندارد' },
      vaghtghabli: { status: 'no', text: 'ندارد' },
      reservam: { status: 'no', text: 'ندارد' },
      sisno: { status: 'no', text: 'ندارد' }
    }
  },
  {
    id: 'dynamic-theme',
    criterion: 'تم رنگی پویا (زنانه / مردانه)',
    isDifferentiator: true,
    values: {
      zibanoo: { status: 'yes', text: 'دارد' },
      sandaly: { status: 'no', text: 'ندارد' },
      planovin: { status: 'no', text: 'ندارد' },
      vaghtghabli: { status: 'no', text: 'ندارد' },
      reservam: { status: 'no', text: 'ندارد' },
      sisno: { status: 'no', text: 'ندارد' }
    }
  },
  {
    id: 'habit-suggest',
    criterion: 'پیشنهاد هوشمند نوبت بر اساس عادت',
    isDifferentiator: true,
    values: {
      zibanoo: { status: 'yes', text: 'دارد' },
      sandaly: { status: 'no', text: 'ندارد' },
      planovin: { status: 'partial', text: 'پیامک یادآوری/پیگیری دارد' },
      vaghtghabli: { status: 'partial', text: 'یادآوری نوبت دارد' },
      reservam: { status: 'partial', text: 'یادآوری نوبت دارد' },
      sisno: { status: 'partial', text: 'یادآوری نوبت دارد' }
    }
  },
  {
    id: 'online-booking',
    criterion: 'رزرو آنلاین و مدیریت نوبت',
    values: {
      zibanoo: { status: 'yes', text: 'دارد' },
      sandaly: { status: 'yes', text: 'دارد' },
      planovin: { status: 'yes', text: 'دارد' },
      vaghtghabli: { status: 'yes', text: 'دارد' },
      reservam: { status: 'yes', text: 'دارد' },
      sisno: { status: 'yes', text: 'دارد' }
    }
  },
  {
    id: 'home-map',
    criterion: 'خدمات در محل + نقشه و مسافت',
    isDifferentiator: true,
    values: {
      zibanoo: { status: 'yes', text: 'دارد (با آدرس / لوکیشن)' },
      sandaly: { status: 'partial', text: 'نزدیکی و محدوده را پوشش می‌دهد' },
      planovin: { status: 'no', text: 'تمرکز اصلی روی سالن/مراکز است' },
      vaghtghabli: { status: 'partial', text: 'محدود' },
      reservam: { status: 'partial', text: 'محدود' },
      sisno: { status: 'partial', text: 'محدود' }
    }
  },
  {
    id: 'barber-panel',
    criterion: 'مدیریت پنل آرایشگر و نمونه‌کار',
    values: {
      zibanoo: { status: 'yes', text: 'دارد' },
      sandaly: { status: 'yes', text: 'دارد' },
      planovin: { status: 'yes', text: 'بسیار پیشرفته (B2B)' },
      vaghtghabli: { status: 'yes', text: 'دارد' },
      reservam: { status: 'yes', text: 'دارد' },
      sisno: { status: 'yes', text: 'دارد' }
    }
  },
  {
    id: 'key-edge',
    criterion: 'مزیت رقابتی کلیدی',
    values: {
      zibanoo: { status: 'yes', text: 'ترکیب AI شبیه‌ساز، شخصی‌سازی و تجربه مدرن' },
      sandaly: { status: 'partial', text: 'تنوع مراکز و تخفیف‌های دوره‌ای' },
      planovin: { status: 'partial', text: 'ابزار کامل CRM، پرسنل و مالی سالن' },
      vaghtghabli: { status: 'partial', text: 'پوشش سراسری و دسترسی ساده به نظرات' },
      reservam: { status: 'partial', text: 'سهولت رزرو اولیه' },
      sisno: { status: 'partial', text: 'مدیریت منظم چارت و مشتریان' }
    }
  }
];
