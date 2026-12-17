import { Salon, BookingRequest } from '../types';
import { SALON_IMAGES } from '../assets/imageRegistry';

export const INITIAL_SALONS: Salon[] = [
  {
    id: 'salon-1',
    name: 'سالن زیبایی ماهور',
    ownerName: 'محبوبه شریفی',
    ownerAvatar: SALON_IMAGES.womenBeautyServices,
    slogan: 'زیبایی طبیعی و اصالت هنر در قلب یزد',
    gender: 'women',
    city: 'یزد',
    district: 'صفائیه',
    address: 'یزد، صفائیه، خیابان ملاصدرا، نبش کوچه یاس ۱۲',
    phone: '۰۳۵۳۸۲۴۵۰۹۰',
    latitude: 31.8485,
    longitude: 54.3520,
    rating: 4.9,
    reviewsCount: 38,
    priceLevel: 'لوکس',
    priceRangeText: '۳۸۰,۰۰۰ الی ۲,۸۰۰,۰۰۰ تومان',
    hasHomeService: true,
    homeServiceFee: 150000,
    imageUrl: SALON_IMAGES.womenHairColorEditorial,
    galleryImages: [
      SALON_IMAGES.womenHairColorEditorial,
      SALON_IMAGES.womenBeautyServices,
      SALON_IMAGES.homeServiceBeauty
    ],
    description: 'مرکز تخصصی رنگ، لایت‌های ترکیبی و احیای نانوپروتئین در یزد. دارای لاین اختصاصی خدمات در منزل ویژه سالمندان، مادران باردار و مراسم.',
    workingHours: 'همه روزه از ساعت ۹:۰۰ الی ۲۱:۰۰ (پنجشنبه‌ها تا ۱۹:۰۰)',
    openingHour: '09:00',
    closingHour: '21:00',
    workingDays: ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه'],
    featuredServices: ['رنگ و لایت بالیاژ', 'کراتین و احیای نانو', 'میکاپ و شینیون مجلسی', 'خدمات در منزل'],
    services: [
      {
        id: 'srv-101',
        name: 'کوتاهی ژورنالی و فرم‌دهی مو',
        category: 'کوتاهی و اصلاح مو',
        price: 380000,
        priceFormatted: '۳۸۰,۰۰۰ تومان',
        durationMinutes: 45,
        homeServiceAvailable: true,
        homeServiceFeeExtra: 150000,
        description: 'کوتاهی تخصصی متناسب با فرم صورت همراه با براشینگ حرفه‌ای',
        portfolioImages: [SALON_IMAGES.womenHaircutLayered]
      },
      {
        id: 'srv-102',
        name: 'رنگ و لایت تخصصی بالیاژ روسی',
        category: 'رنگ، مش و لایت',
        price: 1850000,
        priceFormatted: '۱,۸۵۰,۰۰۰ تومان',
        durationMinutes: 180,
        homeServiceAvailable: false,
        description: 'استفاده از مواد بدون آمونیاک ایتالیایی همراه با پلکس‌تراپی رایگان',
        portfolioImages: [SALON_IMAGES.womenHairColorEditorial]
      },
      {
        id: 'srv-103',
        name: 'کراتین و پروتئین‌تراپی احیاکننده',
        category: 'خدمات تخصصی مو',
        price: 2200000,
        priceFormatted: '۲,۲۰۰,۰۰۰ تومان',
        durationMinutes: 150,
        homeServiceAvailable: true,
        homeServiceFeeExtra: 150000,
        description: 'صافی ۹۰ درصد و احیای ۱۰۰ درصد با ماندگاری ۸ ماه'
      },
      {
        id: 'srv-104',
        name: 'میکاپ VIP و شینیون ماندگار',
        category: 'میکاپ',
        price: 1400000,
        priceFormatted: '۱,۴۰۰,۰۰۰ تومان',
        durationMinutes: 90,
        homeServiceAvailable: true,
        homeServiceFeeExtra: 200000,
        description: 'زیرسازی ضدتعریق با برندهای هدی‌بیوتی و استی‌لادر'
      },
      {
        id: 'srv-105',
        name: 'کاشت و ژلیش تخصصی ناخن',
        category: 'خدمات ناخن',
        price: 450000,
        priceFormatted: '۴۵۰,۰۰۰ تومان',
        durationMinutes: 75,
        homeServiceAvailable: true,
        homeServiceFeeExtra: 120000,
        description: 'طراحی با ژل‌های ضدحساسیت و ماندگاری ۵ هفته'
      },
      {
        id: 'srv-106',
        name: 'لیفت و لمینت مژه و ابرو',
        category: 'ابرو و مژه',
        price: 390000,
        priceFormatted: '۳۹۰,۰۰۰ تومان',
        durationMinutes: 60,
        homeServiceAvailable: true,
        homeServiceFeeExtra: 100000,
        description: 'تقویت ریشه مژه با مواد بوتاکس‌تراپی ارگانیک'
      },
      {
        id: 'srv-107',
        name: 'پاکسازی عمقی و آبرسانی پوست',
        category: 'خدمات مراقبت و زیبایی پوست',
        price: 680000,
        priceFormatted: '۶۸۰,۰۰۰ تومان',
        durationMinutes: 60,
        homeServiceAvailable: true,
        homeServiceFeeExtra: 150000,
        description: 'فیشیال هفت‌مرحله‌ای با ماسک طلای کلاژن‌ساز'
      }
    ],
    portfolio: [
      {
        id: 'port-101',
        title: 'بالیاژ روسی روی موی طبیعی',
        category: 'رنگ، مش و لایت',
        imageUrl: SALON_IMAGES.womenHairColorEditorial,
        description: 'تکنیک بدون رد و خط با پایه‌ی ۹ بدون آسیب',
        serviceId: 'srv-102',
        isSample: true
      },
      {
        id: 'port-102',
        title: 'کوتاهی لیر پله‌ای و چتری پرده‌ای',
        category: 'کوتاهی و اصلاح مو',
        imageUrl: SALON_IMAGES.womenHaircutLayered,
        description: 'کوتاهی تخصصی متناسب با فرم صورت همراه با براشینگ',
        serviceId: 'srv-101',
        isSample: true
      },
      {
        id: 'port-103',
        title: 'میکاپ لایت اروپایی',
        category: 'میکاپ',
        imageUrl: SALON_IMAGES.womenMakeupFacialStudio,
        description: 'زیرسازی ماندگار و مژه‌گذاری دانه‌ای طبیعی',
        serviceId: 'srv-104',
        isSample: true
      },
      {
        id: 'port-104',
        title: 'کاشت و فرنچ ژل ناخن',
        category: 'خدمات ناخن',
        imageUrl: SALON_IMAGES.womenNailArtManicure,
        description: 'طراحی ظریف نود و فرنچ با متریال ضدحساسیت',
        serviceId: 'srv-105',
        isSample: true
      },
      {
        id: 'port-105',
        title: 'احیا و ابریشم‌سازی موهای آسیب‌دیده',
        category: 'خدمات تخصصی مو',
        imageUrl: SALON_IMAGES.womenBeautyServices,
        description: 'درمان کامل خشکی ناشی از دکلره با پروتئین‌تراپی',
        serviceId: 'srv-103',
        isSample: true
      },
      {
        id: 'port-106',
        title: 'موی فر طبیعی با فرهای مشخص و منظم',
        category: 'کوتاهی و اصلاح مو',
        imageUrl: SALON_IMAGES.collageCurlyNatural,
        description: 'فرهای طبیعی و خوش‌حالت با حفظ سلامت و انعطاف تارهای مو',
        serviceId: 'srv-101',
        isSample: true
      },
      {
        id: 'port-107',
        title: 'موی فر درشت و باز مجلسی',
        category: 'شینیون و براشینگ',
        imageUrl: SALON_IMAGES.collageCurlyLooseWaves,
        description: 'حالت‌دهی موج‌دار و درشت با ریزش آزاد روی شانه‌ها',
        serviceId: 'srv-104',
        isSample: true
      },
      {
        id: 'port-108',
        title: 'مدل باب کلاسیک و ابریشمی',
        category: 'کوتاهی و اصلاح مو',
        imageUrl: SALON_IMAGES.collageBob,
        description: 'کوتاهی دقیق تا خط چانه با فرم طبیعی اطراف صورت',
        serviceId: 'srv-101',
        isSample: true
      }
    ],
    reviews: [
      {
        id: 'rev-1',
        userName: 'مریم س.',
        date: '۱۴۰۳/۰۸/۱۵',
        rating: 5,
        comment: 'قیمت اعلام‌شده در زیبانو دقیقا با مبلغ دریافتی یکسان بود و هیچ هزینه اضافی نگرفتند. محیط سالن هم بسیار بهداشتی بود.',
        serviceName: 'کوتاهی ژورنالی',
        isVerifiedTest: true
      },
      {
        id: 'rev-2',
        userName: 'فاطمه ر.',
        date: '۱۴۰۳/۰۸/۱۰',
        rating: 5,
        comment: 'برای مادرم که به علت شکستگی پا توان مراجعه نداشت خدمات در منزل گرفتیم. آرایشگر با کلیه وسایل بهداشتی و سر وقت تشریف آوردند.',
        serviceName: 'خدمات در محل',
        isVerifiedTest: true
      }
    ]
  },
  {
    id: 'salon-2',
    name: 'استودیو پیرایش آقایان نوبل',
    ownerName: 'کامران دهقان',
    ownerAvatar: SALON_IMAGES.menBarberFadeCut,
    slogan: 'آراستگی مدرن، استایل پایدار',
    gender: 'men',
    city: 'یزد',
    district: 'کاشانی',
    address: 'یزد، خیابان آیت‌الله کاشانی، بعد از بیمارستان مرتاض، ساختمان خاتم',
    phone: '۰۳۵۳۸۲۴۲۲۱۱',
    latitude: 31.8740,
    longitude: 54.3685,
    rating: 4.8,
    reviewsCount: 42,
    priceLevel: 'متوسط',
    priceRangeText: '۱۵۰,۰۰۰ الی ۹۰۰,۰۰۰ تومان',
    hasHomeService: true,
    homeServiceFee: 100000,
    imageUrl: SALON_IMAGES.menBarberFadeCut,
    galleryImages: [
      SALON_IMAGES.menBarberFadeCut,
      SALON_IMAGES.menStudioGroomingChair
    ],
    description: 'گرومینگ تخصصی آقایان، فید حرفه‌ای، طراحی خط ریش، پاکسازی پوست با دستگاه هیدروفیشیال و خدمات اعزام آرایشگر به محل.',
    workingHours: 'شنبه تا چهارشنبه ۱۰:۰۰ الی ۲۲:۰۰، جمعه‌ها ۱۶:۰۰ الی ۲۲:۰۰',
    openingHour: '10:00',
    closingHour: '22:00',
    workingDays: ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه'],
    featuredServices: ['پیرایش و فید تخصصی', 'اصلاح ریش با حوله داغ', 'پاکسازی پوست VIP', 'پیرایش در منزل'],
    services: [
      {
        id: 'srv-201',
        name: 'کوتاهی مو و هیرکات مدرن',
        category: 'کوتاهی مو',
        price: 190000,
        priceFormatted: '۱۹۰,۰۰۰ تومان',
        durationMinutes: 30,
        homeServiceAvailable: true,
        homeServiceFeeExtra: 100000,
        description: 'کوتاهی مو با قیچی و ماشین، فرم‌دهی و شستشوی سر',
        portfolioImages: [SALON_IMAGES.menBarberFadeCut]
      },
      {
        id: 'srv-202',
        name: 'اصلاح و مرتب‌سازی تخصصی ریش',
        category: 'اصلاح و مرتب‌سازی ریش',
        price: 120000,
        priceFormatted: '۱۲۰,۰۰۰ تومان',
        durationMinutes: 25,
        homeServiceAvailable: true,
        homeServiceFeeExtra: 100000,
        description: 'خط‌گیری دقیق با تیغ یکبارمصرف و ماساژ روغن آرگان'
      },
      {
        id: 'srv-203',
        name: 'پکیج اصلاح کامل مو و ریش با حوله داغ',
        category: 'اصلاح مو و ریش',
        price: 290000,
        priceFormatted: '۲۹۰,۰۰۰ تومان',
        durationMinutes: 50,
        homeServiceAvailable: true,
        homeServiceFeeExtra: 100000,
        description: 'اصلاح سر و صورت به همراه بخور سرد و حوله معطر'
      },
      {
        id: 'srv-204',
        name: 'پاکسازی و هیدروفیشیال ۵ مرحله‌ای پوست',
        category: 'پاکسازی و مراقبت پوست',
        price: 450000,
        priceFormatted: '۴۵۰,۰۰۰ تومان',
        durationMinutes: 45,
        homeServiceAvailable: false,
        description: 'تخلیه جوش‌های سرسیاه، میکرودرم و ماسک طلا برای شادابی پوست'
      },
      {
        id: 'srv-205',
        name: 'پکیج گریم و استایل داماد VIP',
        category: 'خدمات داماد',
        price: 1800000,
        priceFormatted: '۱,۸۰۰,۰۰۰ تومان',
        durationMinutes: 120,
        homeServiceAvailable: true,
        homeServiceFeeExtra: 250000,
        description: 'پکیج کامل شامل پاکسازی پوست، کوتاهی، استایل مو، گریم متعادل‌سازی چهره'
      },
      {
        id: 'srv-206',
        name: 'رنگ و جوانسازی طبیعی مو و ریش',
        category: 'رنگ مو',
        price: 320000,
        priceFormatted: '۳۲۰,۰۰۰ تومان',
        durationMinutes: 40,
        homeServiceAvailable: true,
        homeServiceFeeExtra: 100000,
        description: 'پوشش کامل تارهای سفید با تناژ طبیعی بدون اثر قرمزی'
      }
    ],
    portfolio: [
      {
        id: 'port-201',
        title: 'اسکین فید میانی (Mid Skin Fade)',
        category: 'فید و اصلاح مو',
        imageUrl: SALON_IMAGES.menBarberFadeCut,
        description: 'محو دقیق با صفر ماشین و استایل با واکس مات',
        serviceId: 'srv-201',
        isSample: true
      },
      {
        id: 'port-202',
        title: 'طراحی خط ریش و فرم‌دهی چهره',
        category: 'اصلاح و مرتب‌سازی ریش',
        imageUrl: SALON_IMAGES.menBeardTrimShaping,
        description: 'ایجاد زاویه فک طبیعی و اصلاح دقیق گونه‌ها',
        serviceId: 'srv-202',
        isSample: true
      },
      {
        id: 'port-203',
        title: 'رنگساژ دودی و جوانسازی طبیعی مو',
        category: 'رنگ مو',
        imageUrl: SALON_IMAGES.menHairColorStyle,
        description: 'پوشش یکنواخت تارهای سفید با تناژ طبیعی و بدون قرمزی',
        serviceId: 'srv-206',
        isSample: true
      },
      {
        id: 'port-204',
        title: 'اصلاح کلاسیک سر و ریش با حوله داغ',
        category: 'اصلاح مو و ریش',
        imageUrl: SALON_IMAGES.menGroomingServices,
        description: 'کوتاهی مرتب به همراه مرتب‌سازی و بخور گرم صورت',
        serviceId: 'srv-203',
        isSample: true
      }
    ],
    reviews: [
      {
        id: 'rev-201',
        userName: 'امیرحسین م.',
        date: '۱۴۰۳/۰۸/۱۲',
        rating: 5,
        comment: 'بدون معطلی سر همون ساعتی که توی زیبانو ثبت کرده بودم نوبتم شد. برخورد عالی و کار بسیار تمیز.',
        serviceName: 'اصلاح کلاسیک',
        isVerifiedTest: true
      },
      {
        id: 'rev-202',
        userName: 'محمدرضا د.',
        date: '۱۴۰۳/۰۸/۰۴',
        rating: 4.8,
        comment: 'آرایشگر برای پدر سالمندم اومد منزل. فوق‌العاده با حوصله و محترم بودند. واقعا این سرویس توی یزد لازم بود.',
        serviceName: 'پیرایش در منزل',
        isVerifiedTest: true
      }
    ]
  },
  {
    id: 'salon-3',
    name: 'مرکز تخصصی زیبایی رز سفید',
    ownerName: 'پریناز افشار',
    ownerAvatar: SALON_IMAGES.womenMakeupFacialStudio,
    slogan: 'شکوه، ظرافت و درخشش در زیباترین روزهای زندگی',
    gender: 'women',
    city: 'تهران',
    district: 'سعادت‌آباد',
    address: 'تهران، سعادت‌آباد، میدان کاج، خیابان سرو شرقی، پلاک ۴۴',
    phone: '۰۲۱۲۲۳۸۵۰۰۰',
    latitude: 35.7820,
    longitude: 51.3730,
    rating: 4.9,
    reviewsCount: 89,
    priceLevel: 'لوکس',
    priceRangeText: '۵۵۰,۰۰۰ الی ۴,۵۰۰,۰۰۰ تومان',
    hasHomeService: true,
    homeServiceFee: 250000,
    imageUrl: SALON_IMAGES.womenMakeupFacialStudio,
    galleryImages: [
      SALON_IMAGES.womenMakeupFacialStudio,
      SALON_IMAGES.heroSalonLuxury
    ],
    description: 'سالن زیبایی سطح یک با کادر بین‌المللی. ارائه‌دهنده تکنیک‌های روز میکاپ عروس، بالیاژ تلفیقی و اکستنشن طبیعی مو.',
    workingHours: 'همه روزه ۱۰:۰۰ الی ۲۰:۰۰ (جمعه‌ها با هماهنگی قبلی)',
    openingHour: '10:00',
    closingHour: '20:00',
    workingDays: ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه'],
    featuredServices: ['میکاپ عروس VIP', 'رنگ و آمبره مو', 'اکستنشن لیزری', 'خدمات زیبایی در منزل'],
    services: [
      {
        id: 'srv-301',
        name: 'کوتاهی مدرن لیر و استایلینگ',
        category: 'کوتاهی و اصلاح مو',
        price: 550000,
        priceFormatted: '۵۵۰,۰۰۰ تومان',
        durationMinutes: 45,
        homeServiceAvailable: true,
        homeServiceFeeExtra: 250000,
        description: 'کوتاهی بر اساس ساختار جمجمه و تار مو'
      },
      {
        id: 'srv-302',
        name: 'آمبره و کالرمِلتینگ فرانسوی',
        category: 'رنگ، مش و لایت',
        price: 3200000,
        priceFormatted: '۳,۲۰۰,۰۰۰ تومان',
        durationMinutes: 210,
        homeServiceAvailable: false,
        description: 'سایه‌روشن ظریف با رنگ‌های ارگانیک لورآل'
      },
      {
        id: 'srv-303',
        name: 'میکاپ مجلسی لوکس با متریال شارلوت تیلبری',
        category: 'میکاپ',
        price: 2100000,
        priceFormatted: '۲,۱۰۰,۰۰۰ تومان',
        durationMinutes: 75,
        homeServiceAvailable: true,
        homeServiceFeeExtra: 300000,
        description: 'ماندگاری ۴۸ ساعته با مژه‌سازی تخصصی'
      }
    ],
    portfolio: [
      {
        id: 'port-301',
        title: 'آمبره مو روی موی بلوند دودی',
        category: 'رنگ، مش و لایت',
        imageUrl: SALON_IMAGES.womenHairColorEditorial,
        description: 'ترکیب دودی زیتونی با تناژ خنثی',
        serviceId: 'srv-302',
        isSample: true
      },
      {
        id: 'port-302',
        title: 'کوتاهی مدرن لیر و استایلینگ',
        category: 'کوتاهی و اصلاح مو',
        imageUrl: SALON_IMAGES.womenHaircutLayered,
        description: 'فرم‌دهی تخصصی بر اساس ساختار چهره و حجم مو',
        serviceId: 'srv-301',
        isSample: true
      },
      {
        id: 'port-303',
        title: 'میکاپ مجلسی لوکس و گریم کلاسیک',
        category: 'میکاپ',
        imageUrl: SALON_IMAGES.womenMakeupFacialStudio,
        description: 'کانتورینگ نرم با ماندگاری بالا و مژه طبیعی',
        serviceId: 'srv-303',
        isSample: true
      },
      {
        id: 'port-304',
        title: 'موی فر بلند و پرحجم',
        category: 'کوتاهی و اصلاح مو',
        imageUrl: SALON_IMAGES.collageCurlyLongVoluminous,
        description: 'تلفیق بافت فر پرحجم با ریشه‌گیری طبیعی و بدون وز',
        serviceId: 'srv-301',
        isSample: true
      },
      {
        id: 'port-305',
        title: 'چتری پرده‌ای و لایه‌بندی مدرن',
        category: 'کوتاهی و اصلاح مو',
        imageUrl: SALON_IMAGES.collageCurtainBangs,
        description: 'کوتاهی متعادل با چتری نرم در دو طرف پیشانی',
        serviceId: 'srv-301',
        isSample: true
      },
      {
        id: 'port-306',
        title: 'شینیون جمع بافت‌دار با تارهای رها',
        category: 'شینیون و براشینگ',
        imageUrl: SALON_IMAGES.collageUpdoBun,
        description: 'جمع کردن ظریف مو در بالا با حالت طبیعی اطراف صورت',
        serviceId: 'srv-301',
        isSample: true
      }
    ],
    reviews: [
      {
        id: 'rev-301',
        userName: 'سارا ک.',
        date: '۱۴۰۳/۰۸/۲۲',
        rating: 5,
        comment: 'عالی از هر نظر. رزرو آنلاین از طریق زیبانو خیلی سریع تایید شد و پیامک یادآوری هم ارسال شد.',
        serviceName: 'کوتاهی مدرن لیر',
        isVerifiedTest: true
      }
    ]
  },
  {
    id: 'salon-4',
    name: 'باربرشاپ و گرومینگ آرتین',
    ownerName: 'آرتین یغمایی',
    ownerAvatar: SALON_IMAGES.menStudioGroomingChair,
    slogan: 'استاندارد جهانی پیرایش در شمال تهران',
    gender: 'men',
    city: 'تهران',
    district: 'جردن',
    address: 'تهران، جردن (نلسون ماندلا)، بالاتر از پل میرداماد، برج سایه',
    phone: '۰۲۱۸۸۶۷۹۹۴۰',
    latitude: 35.7650,
    longitude: 51.4210,
    rating: 4.7,
    reviewsCount: 54,
    priceLevel: 'لوکس',
    priceRangeText: '۲۸۰,۰۰۰ الی ۱,۵۰۰,۰۰۰ تومان',
    hasHomeService: true,
    homeServiceFee: 200000,
    imageUrl: SALON_IMAGES.menStudioGroomingChair,
    galleryImages: [
      SALON_IMAGES.menStudioGroomingChair,
      SALON_IMAGES.menBarberFadeCut
    ],
    description: 'آرایشگاه مدرن مردانه با فضای اختصاصی، خدمات هیرکات به سبک لندنی، فیشیال پوست با اسکین‌اسکرابر و نوبت‌دهی منظم.',
    workingHours: 'شنبه تا پنجشنبه ۹:۳۰ الی ۲۱:۳۰',
    openingHour: '09:30',
    closingHour: '21:30',
    workingDays: ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه'],
    featuredServices: ['هیرکات فرمول وان', 'فیشیال پاکسازی تخصصی', 'فرم‌دهی ریش ایتالیایی', 'اعزام به محل'],
    services: [
      {
        id: 'srv-401',
        name: 'هیرکات اختصاصی و استایلینگ سر',
        category: 'کوتاهی مو',
        price: 280000,
        priceFormatted: '۲۸۰,۰۰۰ تومان',
        durationMinutes: 40,
        homeServiceAvailable: true,
        homeServiceFeeExtra: 200000,
        description: 'اصلاح با تفکیک زاویه و شستشو با شامپوی تقویتی'
      },
      {
        id: 'srv-402',
        name: 'پاکسازی و لایه‌برداری پوست صورت',
        category: 'پاکسازی و مراقبت پوست',
        price: 650000,
        priceFormatted: '۶۵۰,۰۰۰ تومان',
        durationMinutes: 60,
        homeServiceAvailable: false,
        description: 'پاکسازی عمیق منافذ با بخور سرد و ماسک جلبک دریایی'
      }
    ],
    portfolio: [
      {
        id: 'port-401',
        title: 'فید تکسچر با قیچی تیغ‌دار',
        category: 'فید و اصلاح مو',
        imageUrl: SALON_IMAGES.menBarberFadeCut,
        description: 'مدل موی ترند متناسب چهره‌های مربعی',
        serviceId: 'srv-401',
        isSample: true
      },
      {
        id: 'port-402',
        title: 'هیرکات کلاسیک لندنی و استایلینگ',
        category: 'کوتاهی مو',
        imageUrl: SALON_IMAGES.menGroomingServices,
        description: 'کوتاهی مرتب و متعادل همراه با حالت‌دهی مات',
        serviceId: 'srv-401',
        isSample: true
      }
    ],
    reviews: [
      {
        id: 'rev-401',
        userName: 'کیوان ن.',
        date: '۱۴۰۳/۰۸/۱۸',
        rating: 4.8,
        comment: 'بهترین تجربه آرایشگاهی در جردن. وقت‌شناسی فوق‌العاده و مقایسه امکانات در سایت عالی بود.',
        serviceName: 'هیرکات اختصاصی',
        isVerifiedTest: true
      }
    ]
  },
  {
    id: 'salon-5',
    name: 'سالن زیبایی و عروس نگارین',
    ownerName: 'نگار فتاحی',
    ownerAvatar: SALON_IMAGES.womenBeautyServices,
    slogan: 'ظرافت نصف جهان در تلفیق مدرنیته و سنت',
    gender: 'women',
    city: 'اصفهان',
    district: 'مرداویج',
    address: 'اصفهان، مرداویج، خیابان شیخ کلینی، نبش کوچه رسالت',
    phone: '۰۳۱۳۶۶۹۱۱۰۰',
    latitude: 32.6180,
    longitude: 51.6680,
    rating: 4.8,
    reviewsCount: 31,
    priceLevel: 'متوسط',
    priceRangeText: '۳۰۰,۰۰۰ الی ۲,۱۰۰,۰۰۰ تومان',
    hasHomeService: true,
    homeServiceFee: 120000,
    imageUrl: SALON_IMAGES.womenBeautyServices,
    galleryImages: [
      SALON_IMAGES.womenBeautyServices,
      SALON_IMAGES.homeServiceBeauty
    ],
    description: 'ارائه کلیه خدمات تخصصی رنگ و مش، کوپ‌های مدرن، میکاپ اروپایی و شینیون با سال‌ها سابقه درخشان در اصفهان.',
    workingHours: 'شنبه تا چهارشنبه ۹:۰۰ الی ۱۹:۳۰',
    openingHour: '09:00',
    closingHour: '19:30',
    workingDays: ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه'],
    featuredServices: ['رنگ و مش کلاهی و فویلی', 'میکاپ لایت', 'کوتاهی مو با موزر و قیچی', 'خدمات در منزل'],
    services: [
      {
        id: 'srv-501',
        name: 'کوپ تخصصی و براشینگ مجلسی',
        category: 'کوتاهی و اصلاح مو',
        price: 320000,
        priceFormatted: '۳۲۰,۰۰۰ تومان',
        durationMinutes: 40,
        homeServiceAvailable: true,
        homeServiceFeeExtra: 120000,
        description: 'کوپ‌های فانتزی و کلاسیک با قیچی‌های الماسی'
      },
      {
        id: 'srv-502',
        name: 'رنگساژ و تکنیک فیس‌فریم مو',
        category: 'رنگ، مش و لایت',
        price: 1100000,
        priceFormatted: '۱,۱۰۰,۰۰۰ تومان',
        durationMinutes: 120,
        homeServiceAvailable: false,
        description: 'روشن‌سازی دو طرف صورت جهت جذابیت فرم چهره'
      }
    ],
    portfolio: [
      {
        id: 'port-501',
        title: 'فیس‌فریم شنی کاراملی',
        category: 'رنگ، مش و لایت',
        imageUrl: SALON_IMAGES.womenHairColorEditorial,
        description: 'تکنیک ملایم بدون آسیب به ریشه مو',
        serviceId: 'srv-502',
        isSample: true
      },
      {
        id: 'port-502',
        title: 'کوپ لیر ژورنالی و براشینگ',
        category: 'کوتاهی و اصلاح مو',
        imageUrl: SALON_IMAGES.womenHaircutLayered,
        description: 'کوتاهی دقیق همراه با براشینگ حالت‌دار',
        serviceId: 'srv-501',
        isSample: true
      },
      {
        id: 'port-503',
        title: 'براشینگ ابریشمی و فرم‌دهی موج‌دار',
        category: 'کوتاهی و اصلاح مو',
        imageUrl: SALON_IMAGES.womenBeautyServices,
        description: 'استایل مجلسی نرم با تثبیت‌کننده بدون چسبندگی',
        serviceId: 'srv-501',
        isSample: true
      },
      {
        id: 'port-504',
        title: 'موی فر متوسط با حالت لایه‌ای',
        category: 'کوتاهی و اصلاح مو',
        imageUrl: SALON_IMAGES.collageCurlyNatural,
        description: 'کوتاهی طبقه‌طبقه روی موی فر برای سبک‌تر شدن فرم سر',
        serviceId: 'srv-501',
        isSample: true
      },
      {
        id: 'port-505',
        title: 'لایت کاراملی روی کوتاهی لیر بلند',
        category: 'رنگ، مش و لایت',
        imageUrl: SALON_IMAGES.collageLayeredLong,
        description: 'رنگساژ گرم و لایه‌بندی نرم اطراف گونه',
        serviceId: 'srv-502',
        isSample: true
      },
      {
        id: 'port-506',
        title: 'موی صاف ابریشمی بلند',
        category: 'کوتاهی و اصلاح مو',
        imageUrl: SALON_IMAGES.collageStraightLong,
        description: 'صاف‌سازی و کوتاهی یکدست با درخشندگی طبیعی تارهای مو',
        serviceId: 'srv-501',
        isSample: true
      }
    ],
    reviews: [
      {
        id: 'rev-501',
        userName: 'الهام ق.',
        date: '۱۴۰۳/۰۸/۰۸',
        rating: 4.7,
        comment: 'شفاف بودن قیمت‌ها باعث شد با خیال راحت انتخاب کنم و راضی بودم.',
        serviceName: 'کوپ تخصصی',
        isVerifiedTest: true
      }
    ]
  },
  {
    id: 'salon-6',
    name: 'مجموعه مراقبت و پیرایش کلاسیک',
    ownerName: 'پژمان رضایی',
    ownerAvatar: SALON_IMAGES.menGroomingServices,
    slogan: 'کیفیت بالا، نرخ منصفانه و اصالت',
    gender: 'men',
    city: 'شیراز',
    district: 'قصردشت',
    address: 'شیراز، خیابان قصردشت، نبش کوچه ۵۴، مجتمع پلاتین',
    phone: '۰۷۱۳۶۲۸۹۴۲۰',
    latitude: 29.6380,
    longitude: 52.5110,
    rating: 4.6,
    reviewsCount: 26,
    priceLevel: 'اقتصادی',
    priceRangeText: '۱۰۰,۰۰۰ الی ۵۰۰,۰۰۰ تومان',
    hasHomeService: false,
    homeServiceFee: 0,
    imageUrl: SALON_IMAGES.menGroomingServices,
    galleryImages: [
      SALON_IMAGES.menGroomingServices,
      SALON_IMAGES.menStudioGroomingChair
    ],
    description: 'پیرایش صمیمی و حرفه‌ای با قیمت‌های مصوب و منصفانه. نوبت‌دهی سریع و بدون معطلی در دل منطقه قصردشت شیراز.',
    workingHours: 'همه روزه ۹:۰۰ الی ۲۲:۰۰',
    openingHour: '09:00',
    closingHour: '22:00',
    workingDays: ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه'],
    featuredServices: ['اصلاح سر استاندارد', 'اصلاح ریش با ژیلت و فوم', 'کراتینه و نرم‌کنندگی مو'],
    services: [
      {
        id: 'srv-601',
        name: 'اصلاح سر و سشوار فرم‌دهی',
        category: 'کوتاهی مو',
        price: 130000,
        priceFormatted: '۱۳۰,۰۰۰ تومان',
        durationMinutes: 30,
        homeServiceAvailable: false,
        description: 'کوتاهی ساده، کلاسیک یا اداری به همراه فرم‌دهی'
      },
      {
        id: 'srv-602',
        name: 'اصلاح و آنکادر ریش با روغن خنک‌کننده',
        category: 'اصلاح و مرتب‌سازی ریش',
        price: 80000,
        priceFormatted: '۸۰,۰۰۰ تومان',
        durationMinutes: 20,
        homeServiceAvailable: false,
        description: 'خط ریش تمیز با حفظ حالت طبیعی صورت'
      }
    ],
    portfolio: [
      {
        id: 'port-601',
        title: 'استایل کلاسیک اداری',
        category: 'کوتاهی مو',
        imageUrl: SALON_IMAGES.menGroomingServices,
        description: 'مدل تمیز، مرتب و متناسب جلسات رسمی',
        serviceId: 'srv-601',
        isSample: true
      },
      {
        id: 'port-602',
        title: 'آنکادر دقیق ریش و خط‌گیری',
        category: 'اصلاح و مرتب‌سازی ریش',
        imageUrl: SALON_IMAGES.menBeardTrimShaping,
        description: 'اصلاح و زاویه‌سازی ریش همراه با روغن خنک‌کننده',
        serviceId: 'srv-602',
        isSample: true
      }
    ],
    reviews: [
      {
        id: 'rev-601',
        userName: 'پژمان ط.',
        date: '۱۴۰۳/۰۸/۱۴',
        rating: 4.5,
        comment: 'قیمت اقتصادی و مناسب و کار با کیفیت بالا. دسترسی راحت در قصردشت.',
        serviceName: 'اصلاح سر و سشوار',
        isVerifiedTest: true
      }
    ]
  },
  {
    id: 'salon-7',
    name: 'سالن تخصصی زیبایی پرنیان',
    ownerName: 'پرنیان حسینی',
    ownerAvatar: SALON_IMAGES.homeServiceBeauty,
    slogan: 'درخشش شما، تخصص بی‌پایان ماست',
    gender: 'women',
    city: 'مشهد',
    district: 'احمدآباد',
    address: 'مشهد، احمدآباد، بلوار بعثت، نبش بعثت ۶',
    phone: '۰۵۱۳۸۴۱۷۰۰۲',
    latitude: 36.3050,
    longitude: 59.5780,
    rating: 4.9,
    reviewsCount: 47,
    priceLevel: 'متوسط',
    priceRangeText: '۳۵۰,۰۰۰ الی ۲,۳۰۰,۰۰۰ تومان',
    hasHomeService: true,
    homeServiceFee: 140000,
    imageUrl: SALON_IMAGES.heroSalonLuxury,
    galleryImages: [
      SALON_IMAGES.heroSalonLuxury,
      SALON_IMAGES.womenMakeupFacialStudio,
      SALON_IMAGES.homeServiceBeauty
    ],
    description: 'ارائه‌دهنده پکیج‌های کامل شینیون، بافت‌های آفریقایی و مکزیکی، فیشیال پوست و اعزام آرایشگر به محل جهت مجالس و مراسم.',
    workingHours: 'همه روزه ۹:۳۰ الی ۲۰:۰۰',
    openingHour: '09:30',
    closingHour: '20:00',
    workingDays: ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه'],
    featuredServices: ['شینیون و استایل مواج', 'پاکسازی پوست درمااف', 'بافت مو فانتزی', 'خدمات در منزل'],
    services: [
      {
        id: 'srv-701',
        name: 'شینیون خطی و کلاسیک مجلسی',
        category: 'شینیون و براشینگ',
        price: 650000,
        priceFormatted: '۶۵۰,۰۰۰ تومان',
        durationMinutes: 60,
        homeServiceAvailable: true,
        homeServiceFeeExtra: 140000,
        description: 'شینیون بادوام و مقاوم در برابر رطوبت و تعریق'
      },
      {
        id: 'srv-702',
        name: 'بافت مکزیکی و بافت فرانسوی با موی اضافه',
        category: 'کوتاهی و اصلاح مو',
        price: 450000,
        priceFormatted: '۴۵۰,۰۰۰ تومان',
        durationMinutes: 90,
        homeServiceAvailable: true,
        homeServiceFeeExtra: 140000,
        description: 'بافت یکدست بدون کشیدگی پوست سر'
      }
    ],
    portfolio: [
      {
        id: 'port-701',
        title: 'شینیون مواج و مرواریدی مجلسی',
        category: 'شینیون و براشینگ',
        imageUrl: SALON_IMAGES.womenChignonUpdo,
        description: 'استایل پرطرفدار شینیون پایین همراه با سنجاق‌های مرواریدی',
        serviceId: 'srv-701',
        isSample: true
      },
      {
        id: 'port-702',
        title: 'بافت فرانسوی و تیغ‌ماهی دوتایی',
        category: 'بافت مو',
        imageUrl: SALON_IMAGES.womenHairBraiding,
        description: 'بافت یکدست و بادوام بدون کشیدگی پوست سر',
        serviceId: 'srv-702',
        isSample: true
      },
      {
        id: 'port-703',
        title: 'موی فر بلند و پرحجم',
        category: 'شینیون و براشینگ',
        imageUrl: SALON_IMAGES.collageCurlyLongVoluminous,
        description: 'فرهای منظم و پرحجم مناسب مراسم و استایل روزمره',
        serviceId: 'srv-701',
        isSample: true
      },
      {
        id: 'port-704',
        title: 'موی فر ریز و فنری طبیعی',
        category: 'شینیون و براشینگ',
        imageUrl: SALON_IMAGES.womenHairCurly,
        description: 'فرهای ریز متراکم با انعطاف طبیعی و بدون خشکی مو',
        serviceId: 'srv-701',
        isSample: true
      },
      {
        id: 'port-705',
        title: 'شینیون جمع مدرن و بافت‌دار',
        category: 'شینیون و براشینگ',
        imageUrl: SALON_IMAGES.collageUpdoBun,
        description: 'شینیون سبک بالا با قاب‌سازی نرم اطراف چهره',
        serviceId: 'srv-701',
        isSample: true
      }
    ],
    reviews: [
      {
        id: 'rev-701',
        userName: 'نگین ح.',
        date: '۱۴۰۳/۰۸/۲۵',
        rating: 5,
        comment: 'نمونه‌کارها کاملا واقعی بود و نتیجه دقیقا شبیه عکسی شد که انتخاب کرده بودم.',
        serviceName: 'شینیون خطی',
        isVerifiedTest: true
      }
    ]
  },
  {
    id: 'salon-8',
    name: 'پیرایش مدرن تبریز',
    ownerName: 'آیدین نوبری',
    ownerAvatar: SALON_IMAGES.menBarberFadeCut,
    slogan: 'هنر هیرکات اروپایی با دقت خطوط تبریزی',
    gender: 'men',
    city: 'تبریز',
    district: 'ولیعصر',
    address: 'تبریز، کوی ولیعصر، خیابان فروغی، مجتمع آیدین',
    phone: '۰۴۱۳۳۳۲۱۱۸۰',
    latitude: 38.0750,
    longitude: 46.3620,
    rating: 4.8,
    reviewsCount: 35,
    priceLevel: 'متوسط',
    priceRangeText: '۱۸۰,۰۰۰ الی ۸۰۰,۰۰۰ تومان',
    hasHomeService: true,
    homeServiceFee: 110000,
    imageUrl: SALON_IMAGES.menBarberFadeCut,
    galleryImages: [
      SALON_IMAGES.menBarberFadeCut,
      SALON_IMAGES.menStudioGroomingChair
    ],
    description: 'مرکز تخصصی کوتاهی مو، سایه‌کاری، پاکسازی صورت با بخور و ماسک‌های گیاهی و پشتیبانی از خدمات در محل در تمام مناطق تبریز.',
    workingHours: '۱۰:۰۰ الی ۲۲:۰۰',
    openingHour: '10:00',
    closingHour: '22:00',
    workingDays: ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه'],
    featuredServices: ['کوتاهی مو با متد روز', 'پاکسازی پوست گیاهی', 'اصلاح ریش فرم‌دار', 'پیرایش در منزل'],
    services: [
      {
        id: 'srv-801',
        name: 'کوتاهی مو و لایه‌برداری ملایم پوست',
        category: 'کوتاهی مو',
        price: 220000,
        priceFormatted: '۲۲۰,۰۰۰ تومان',
        durationMinutes: 40,
        homeServiceAvailable: true,
        homeServiceFeeExtra: 110000,
        description: 'اصلاح با تجهیزات ضدعفونی‌شده و اسکراب پوست'
      }
    ],
    portfolio: [
      {
        id: 'port-801',
        title: 'فید مخملی تبریزی',
        category: 'فید و اصلاح مو',
        imageUrl: SALON_IMAGES.menBarberFadeCut,
        description: 'خطوط تمیز و محو متناسب با فیس آقایان',
        serviceId: 'srv-801',
        isSample: true
      },
      {
        id: 'port-802',
        title: 'کوتاهی مدرن و استایل طبیعی',
        category: 'کوتاهی مو',
        imageUrl: SALON_IMAGES.menHairColorStyle,
        description: 'فرم‌دهی بافت مو با قیچی و حالت‌دهی طبیعی',
        serviceId: 'srv-801',
        isSample: true
      }
    ],
    reviews: [
      {
        id: 'rev-801',
        userName: 'آیدین ت.',
        date: '۱۴۰۳/۰۸/۲۷',
        rating: 4.9,
        comment: 'امکان مقایسه قیمت با سالن‌های دیگر در زیبانو باعث شد اینجا را انتخاب کنم و کاملا راضی هستم.',
        serviceName: 'کوتاهی مو',
        isVerifiedTest: true
      }
    ]
  }
];

export const INITIAL_BOOKINGS: BookingRequest[] = [
  {
    id: 'book-1',
    trackingCode: 'ZB-84291',
    salonId: 'salon-1',
    salonName: 'سالن زیبایی ماهور',
    serviceId: 'srv-101',
    serviceName: 'کوتاهی ژورنالی و فرم‌دهی مو',
    price: 380000,
    serviceType: 'in_salon',
    customerName: 'سپیده اسدی',
    customerPhone: '09131234567',
    date: '2026-11-10',
    timeSlot: '16:00 - 17:00',
    durationMinutes: 45,
    notes: 'نوبت عصر ترجیحا',
    status: 'pending',
    createdAt: '۱۴۰۳/۰۸/۲۹',
    reminderEnabled: true
  },
  {
    id: 'book-2',
    trackingCode: 'ZB-92104',
    salonId: 'salon-2',
    salonName: 'استودیو پیرایش آقایان نوبل',
    serviceId: 'srv-201',
    serviceName: 'کوتاهی مو و هیرکات مدرن',
    price: 290000,
    homeFee: 100000,
    serviceType: 'at_home',
    customerName: 'رضا میرجلیلی',
    customerPhone: '09139876543',
    customerAddress: 'یزد، صفائیه، میدان اطلسی، کوچه شهید مطهری، پلاک ۱۸',
    addressDetail: {
      province: 'یزد',
      city: 'یزد',
      address: 'صفائیه، میدان اطلسی، کوچه شهید مطهری',
      plaque: '۱۸',
      unit: '۲',
      notes: 'درب سفید رنگ، زنگ دوم',
      lat: 31.845,
      lng: 54.358
    },
    date: '2026-11-12',
    timeSlot: '11:00 - 12:00',
    durationMinutes: 30,
    notes: 'برای پدربزرگ با سابقه جراحی زانو',
    status: 'approved',
    createdAt: '۱۴۰۳/۰۸/۲۸',
    reminderEnabled: true
  },
  // Additional past booking to enable revisit suggestion calculation:
  {
    id: 'book-3',
    trackingCode: 'ZB-73110',
    salonId: 'salon-2',
    salonName: 'استودیو پیرایش آقایان نوبل',
    serviceId: 'srv-201',
    serviceName: 'کوتاهی مو و هیرکات مدرن',
    price: 190000,
    serviceType: 'in_salon',
    customerName: 'رضا میرجلیلی',
    customerPhone: '09139876543',
    date: '2026-10-25',
    timeSlot: '18:00 - 19:00',
    durationMinutes: 30,
    status: 'completed',
    createdAt: '۱۴۰۳/۰۸/۰۴',
    reminderEnabled: false
  }
];

export const IRAN_CITIES = [
  'همه شهرها',
  'یزد',
  'تهران',
  'اصفهان',
  'شیراز',
  'مشهد',
  'تبریز',
  'کرمان'
];

export const WOMEN_SERVICE_CATEGORIES = [
  'همه خدمات',
  'کوتاهی و اصلاح مو',
  'رنگ، مش و لایت',
  'شینیون و براشینگ',
  'میکاپ',
  'خدمات ناخن',
  'ابرو و مژه',
  'خدمات مراقبت و زیبایی پوست'
];

export const MEN_SERVICE_CATEGORIES = [
  'همه خدمات',
  'کوتاهی مو',
  'اصلاح و مرتب‌سازی ریش',
  'اصلاح مو و ریش',
  'رنگ مو',
  'پاکسازی و مراقبت پوست',
  'خدمات تخصصی مو',
  'خدمات داماد'
];

export const SERVICE_CATEGORIES = [
  'همه خدمات',
  'کوتاهی و استایل',
  'کوتاهی و اصلاح مو',
  'کوتاهی مو',
  'رنگ، مش و لایت',
  'رنگ مو',
  'میکاپ',
  'شینیون و براشینگ',
  'اصلاح و مرتب‌سازی ریش',
  'اصلاح مو و ریش',
  'خدمات ناخن',
  'ابرو و مژه',
  'پاکسازی و مراقبت پوست',
  'خدمات تخصصی مو',
  'خدمات داماد'
];

export const TIME_SLOTS = [
  '09:00 - 10:00',
  '10:30 - 11:30',
  '12:00 - 13:00',
  '15:00 - 16:00',
  '16:30 - 17:30',
  '18:00 - 19:00',
  '19:30 - 20:30'
];

// User default simulated position (e.g. Center of Yazd/Safaiyeh)
export const DEFAULT_USER_LOCATION = {
  lat: 31.8600,
  lng: 54.3600,
  city: 'یزد',
  district: 'صفائیه'
};

// Haversine distance calculator in KM
export function calculateDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
}

// Estimate travel times
export function estimateTravelTimes(distanceKm: number): { carMinutes: number; walkMinutes: number } {
  // Average urban car speed ~25 km/h
  const carMinutes = Math.max(3, Math.round((distanceKm / 25) * 60));
  // Average walking speed ~4.5 km/h
  const walkMinutes = Math.max(5, Math.round((distanceKm / 4.5) * 60));
  return { carMinutes, walkMinutes };
}

export function normalizePersianText(value?: string): string {
  if (!value) return '';
  return value
    .replace(/ي/g, 'ی')
    .replace(/ى/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/ة/g, 'ه')
    .replace(/\u200c/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

// Experimental sample coordinates per city for demo fallback if any salon lacks coordinates
export const CITY_SAMPLE_COORDINATES: Record<string, { lat: number; lng: number }> = {
  'یزد': { lat: 31.8600, lng: 54.3600 },
  'تهران': { lat: 35.7540, lng: 51.3970 },
  'اصفهان': { lat: 32.6539, lng: 51.6660 },
  'شیراز': { lat: 29.6180, lng: 52.5310 },
  'مشهد': { lat: 36.2972, lng: 59.6067 },
  'تبریز': { lat: 38.0792, lng: 46.2887 },
  'کرمان': { lat: 30.2839, lng: 57.0834 }
};

export function resolveSalonCoordinates(
  salon: Salon,
  index = 0
): { lat: number; lng: number; isSampleFallback: boolean } {
  const latNum = Number(salon.latitude);
  const lngNum = Number(salon.longitude);

  if (
    Number.isFinite(latNum) &&
    Number.isFinite(lngNum) &&
    latNum >= -90 &&
    latNum <= 90 &&
    lngNum >= -180 &&
    lngNum <= 180 &&
    !(latNum === 0 && lngNum === 0)
  ) {
    return { lat: latNum, lng: lngNum, isSampleFallback: false };
  }

  const initialMatch = INITIAL_SALONS.find((s) => s.id === salon.id);
  if (
    initialMatch &&
    Number.isFinite(initialMatch.latitude) &&
    Number.isFinite(initialMatch.longitude)
  ) {
    return {
      lat: initialMatch.latitude,
      lng: initialMatch.longitude,
      isSampleFallback: true
    };
  }

  const normalizedCity = normalizePersianText(salon.city);
  const matchedCityKey = Object.keys(CITY_SAMPLE_COORDINATES).find(
    (k) => normalizePersianText(k) === normalizedCity
  );
  const base = matchedCityKey
    ? CITY_SAMPLE_COORDINATES[matchedCityKey]
    : CITY_SAMPLE_COORDINATES['یزد'];

  // Tiny deterministic offset so multiple fallback salons in one city remain clickable
  const offset = (index % 5) * 0.004;
  return {
    lat: Number((base.lat + offset).toFixed(4)),
    lng: Number((base.lng + offset).toFixed(4)),
    isSampleFallback: true
  };
}

