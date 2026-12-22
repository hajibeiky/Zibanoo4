import React, { useState } from 'react';
import { UserAccount, Salon } from '../../types';
import { IRAN_CITIES } from '../../data/mockData';
import { SALON_IMAGES } from '../../assets/imageRegistry';
import { Logo } from '../common/Logo';
import {
  User,
  Briefcase,
  Phone,
  Store,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Scissors,
  ShieldCheck,
  CheckCircle2,
  BookOpen,
  Info
} from 'lucide-react';

export const ACCOUNTS_STORAGE_KEY = 'zibano_accounts_v1';

interface RoleSelectionViewProps {
  salons: Salon[];
  accessNotice?: string | null;
  onSuccessLogin: (account: UserAccount, newSalon?: Salon) => void;
  onBackPublic: () => void;
  onOpenDossier: () => void;
}

const DEMO_CUSTOMERS: UserAccount[] = [
  {
    id: 'demo-cust-women',
    name: 'سپیده اسدی',
    fullName: 'سپیده اسدی',
    phone: '09131234567',
    role: 'customer',
    gender: 'women'
  },
  {
    id: 'demo-cust-men',
    name: 'رضا میرجلیلی',
    fullName: 'رضا میرجلیلی',
    phone: '09139876543',
    role: 'customer',
    gender: 'men'
  }
];

const DEMO_BARBERS: { account: UserAccount; label: string }[] = [
  {
    label: 'مدیریت سالن زیبایی ماهور (بانوان · یزد)',
    account: {
      id: 'demo-barber-1',
      name: 'محبوبه شریفی',
      fullName: 'محبوبه شریفی',
      phone: '09130001010',
      role: 'barber',
      salonId: 'salon-1'
    }
  },
  {
    label: 'مدیریت استودیو پیرایش آقایان نوبل (آقایان · یزد)',
    account: {
      id: 'demo-barber-2',
      name: 'کامران دهقان',
      fullName: 'کامران دهقان',
      phone: '09130002020',
      role: 'barber',
      salonId: 'salon-2'
    }
  }
];

function loadStoredAccounts(): UserAccount[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore storage errors
  }
  return [];
}

function saveStoredAccount(account: UserAccount) {
  try {
    const list = loadStoredAccounts();
    const filtered = list.filter(a => !(a.phone === account.phone && a.role === account.role));
    localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify([account, ...filtered]));
  } catch {
    // ignore storage errors
  }
}

export const RoleSelectionView: React.FC<RoleSelectionViewProps> = ({
  salons,
  accessNotice,
  onSuccessLogin,
  onBackPublic,
  onOpenDossier
}) => {
  const [step, setStep] = useState<'pick-role' | 'auth-form'>('pick-role');
  const [role, setRole] = useState<'customer' | 'barber'>('customer');
  const [isRegister, setIsRegister] = useState(true);

  // Common form fields
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [customerGender, setCustomerGender] = useState<'women' | 'men'>('women');

  // Barber fields
  const [salonName, setSalonName] = useState('');
  const [city, setCity] = useState('یزد');
  const [district, setDistrict] = useState('');
  const [salonGender, setSalonGender] = useState<'women' | 'men'>('women');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const chooseRole = (selected: 'customer' | 'barber') => {
    setRole(selected);
    setErrorMsg(null);
    setStep('auth-form');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedPhone = phone.trim();
    const phoneRegex = /^09[0-9]{9}$/;

    if (!phoneRegex.test(trimmedPhone)) {
      setErrorMsg('شماره موبایل نامعتبر است. نمونه صحیح: 09123456789');
      return;
    }

    if (!isRegister) {
      // Login path: lookup stored accounts or demo accounts
      const allKnown: UserAccount[] = [
        ...loadStoredAccounts(),
        ...DEMO_CUSTOMERS,
        ...DEMO_BARBERS.map(d => d.account)
      ];
      const matched = allKnown.find(a => a.phone === trimmedPhone && a.role === role);

      if (matched) {
        const enriched: UserAccount =
          role === 'customer'
            ? { ...matched, gender: matched.gender || customerGender }
            : matched;
        saveStoredAccount(enriched);
        onSuccessLogin(enriched);
        return;
      }

      if (!fullName.trim() || fullName.trim().length < 3) {
        setErrorMsg('حساب قبلی با این شماره یافت نشد. نام و نام خانوادگی را وارد کنید تا حساب جدید ساخته شود یا حالت ثبت‌نام را انتخاب نمایید.');
        return;
      }
    }

    if (isRegister) {
      const allKnown: UserAccount[] = [
        ...loadStoredAccounts(),
        ...DEMO_CUSTOMERS,
        ...DEMO_BARBERS.map(d => d.account)
      ];
      const duplicate = allKnown.find(a => a.phone === trimmedPhone && a.role === role);
      if (duplicate) {
        setErrorMsg('حساب کاربری با این شماره موبایل و نقش قبلاً ثبت شده است. لطفاً گزینه «ورود» را انتخاب کنید.');
        return;
      }
    }

    if (!fullName.trim() || fullName.trim().length < 3) {
      setErrorMsg('لطفاً نام و نام خانوادگی خود را کامل وارد کنید.');
      return;
    }

    if (role === 'barber') {
      if (!salonName.trim() || salonName.trim().length < 3) {
        setErrorMsg('لطفاً نام سالن یا آرایشگاه را وارد کنید.');
        return;
      }

      const newSalonId = `salon-user-${Date.now()}`;
      const coverImg =
        salonGender === 'women'
          ? SALON_IMAGES.womenHairColorEditorial
          : SALON_IMAGES.menBarberFadeCut;

      const newSalon: Salon = {
        id: newSalonId,
        name: salonName.trim(),
        ownerName: fullName.trim(),
        ownerAvatar: coverImg,
        slogan: 'ارائه باکیفیت‌ترین خدمات زیبایی و آراستگی',
        gender: salonGender,
        city,
        district: district.trim() || 'مرکز شهر',
        address: `${city}، ${district.trim() || 'مرکز شهر'}، خیابان اصلی`,
        phone: trimmedPhone,
        latitude: city === 'یزد' ? 31.86 : city === 'تهران' ? 35.75 : 32.65,
        longitude: city === 'یزد' ? 54.36 : city === 'تهران' ? 51.40 : 51.66,
        rating: 5.0,
        reviewsCount: 1,
        priceLevel: 'متوسط',
        priceRangeText: '۲۰۰,۰۰۰ الی ۱,۵۰۰,۰۰۰ تومان',
        hasHomeService: true,
        homeServiceFee: 120000,
        imageUrl: coverImg,
        galleryImages: [
          coverImg,
          salonGender === 'women'
            ? SALON_IMAGES.womenMakeupFacialStudio
            : SALON_IMAGES.menStudioGroomingChair
        ],
        description: `مرکز تخصصی ارائه خدمات زیبایی و پیرایش در ${city} با مدیریت ${fullName.trim()}.`,
        workingHours: 'همه روزه ۹:۰۰ الی ۲۱:۰۰',
        openingHour: '09:00',
        closingHour: '21:00',
        workingDays: ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه'],
        featuredServices:
          salonGender === 'women'
            ? ['کوتاهی و استایل', 'رنگ و لایت', 'میکاپ']
            : ['کوتاهی مو', 'اصلاح ریش', 'پاکسازی پوست'],
        services: [
          {
            id: `srv-${Date.now()}-1`,
            name: salonGender === 'women' ? 'کوتاهی و براشینگ مجلسی' : 'کوتاهی و هیرکات مدرن',
            category: salonGender === 'women' ? 'کوتاهی و اصلاح مو' : 'کوتاهی مو',
            price: 250000,
            priceFormatted: '۲۵۰,۰۰۰ تومان',
            durationMinutes: 45,
            homeServiceAvailable: true,
            homeServiceFeeExtra: 100000,
            description: 'کوتاهی تخصصی با ژورنال روز'
          }
        ],
        portfolio: [
          {
            id: `port-${Date.now()}-1`,
            title: salonGender === 'women' ? 'مدل کوتاهی ژورنالی' : 'مدل فید مردانه',
            category: salonGender === 'women' ? 'کوتاهی و اصلاح مو' : 'کوتاهی مو',
            imageUrl: salonGender === 'women' ? SALON_IMAGES.womenHaircutLayered : SALON_IMAGES.menBarberFadeCut,
            description: 'نمونه‌کار ثبت‌شده در بدو ثبت‌نام',
            serviceId: `srv-${Date.now()}-1`,
            isSample: true
          }
        ],
        reviews: []
      };

      const account: UserAccount = {
        id: `user-${Date.now()}`,
        name: fullName.trim(),
        fullName: fullName.trim(),
        phone: trimmedPhone,
        role: 'barber',
        salonId: newSalonId
      };

      saveStoredAccount(account);
      onSuccessLogin(account, newSalon);
      return;
    }

    // Customer Registration
    const account: UserAccount = {
      id: `user-${Date.now()}`,
      name: fullName.trim(),
      fullName: fullName.trim(),
      phone: trimmedPhone,
      role: 'customer',
      gender: customerGender
    };
    saveStoredAccount(account);
    onSuccessLogin(account);
  };

  const handleQuickDemoLogin = (account: UserAccount) => {
    saveStoredAccount(account);
    onSuccessLogin(account);
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-gradient-to-b from-[#FAF8FB] via-[#F5F1FA] to-[#EFF4FB] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Top bar back link */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={step === 'auth-form' ? () => setStep('pick-role') : onBackPublic}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#E5DFF0] text-xs font-bold text-[#472C70] hover:bg-[#F3EEF9] transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
            <span>{step === 'auth-form' ? 'بازگشت به انتخاب نقش' : 'بازگشت به صفحه معرفی زیبانو'}</span>
          </button>

          <button
            onClick={onOpenDossier}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#E5DFF0] text-xs font-bold text-[#5A3E8C] hover:bg-[#F3EEF9] transition-colors cursor-pointer"
          >
            <BookOpen className="w-4 h-4 text-[#C8A262]" />
            <span>پرونده تحلیلی کسب‌وکار</span>
          </button>
        </div>

        {/* Access Gate Notice */}
        {accessNotice && (
          <div className="p-4 rounded-2xl bg-[#F3EEF9] border border-[#D8CCEC] text-xs text-[#39225C] flex items-center gap-2.5 shadow-xs">
            <Info className="w-4 h-4 text-[#5A3E8C] shrink-0" />
            <span className="font-semibold">{accessNotice}</span>
          </div>
        )}

        {/* Step 1: Role Selection Cards */}
        {step === 'pick-role' && (
          <div className="bg-white rounded-3xl border border-[#EAE4F2] shadow-sm p-6 sm:p-10 space-y-8">
            <div className="text-center max-w-xl mx-auto space-y-3">
              <div className="flex justify-center">
                <Logo size="lg" showSlogan />
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-[#241C33] tracking-tight pt-2">
                ورود به سامانه آزمایشی (دمو) زیبانو
              </h1>
              <p className="text-xs sm:text-sm text-[#645B75] leading-relaxed">
                لطفاً نقش کاربری خود را انتخاب کنید تا فضای اختصاصی، منوها و سطح دسترسی متناسب با نیاز شما فعال شود.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Customer Card */}
              <div
                onClick={() => chooseRole('customer')}
                className="group cursor-pointer rounded-3xl border border-[#EAE4F2] bg-gradient-to-b from-[#FFF9FA] to-white p-6 sm:p-7 hover:border-[#B76E79] hover:shadow-md transition-all flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-[#F9EBEE] text-[#B76E79] flex items-center justify-center border border-[#F0D5DB]">
                      <User className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold text-[#5B357A] bg-[#F3EEF9] px-2.5 py-1 rounded-lg">
                      تجربه بانوان و آقایان
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h2 className="text-lg font-black text-[#241C33]">ورود به عنوان مشتری</h2>
                    <p className="text-xs text-[#645B75] leading-relaxed">
                      جستجو و مقایسه سالن‌های بانوان یا آقایان، بررسی شفاف قیمت‌ها، شبیه‌ساز چهره، رزرو آنلاین نوبت حضوری یا در محل و پیگیری نوبت‌های من.
                    </p>
                  </div>

                  <ul className="space-y-1.5 text-[11px] text-[#4E4660] pt-1">
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#5A3E8C] shrink-0" />
                      <span>شخصی‌سازی فضا بر اساس انتخاب بخش بانوان یا آقایان</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#5A3E8C] shrink-0" />
                      <span>دسترسی به مقایسه تطبیقی، نقشه و نوبت‌های شخصی</span>
                    </li>
                  </ul>
                </div>

                <button
                  type="button"
                  className="w-full py-3 px-4 rounded-2xl bg-[#472C70] group-hover:bg-[#5A3E8C] text-white text-xs font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>انتخاب حساب مشتری</span>
                  <ArrowLeft className="w-4 h-4 text-[#E7D8B9]" />
                </button>
              </div>

              {/* Barber Card */}
              <div
                onClick={() => chooseRole('barber')}
                className="group cursor-pointer rounded-3xl border border-[#EAE4F2] bg-gradient-to-b from-[#F7F9FC] to-white p-6 sm:p-7 hover:border-[#2E3573] hover:shadow-md transition-all flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-[#EAF0F9] text-[#2E3573] flex items-center justify-center border border-[#D3E0F2]">
                      <Briefcase className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold text-[#2E3573] bg-[#EAF0F9] px-2.5 py-1 rounded-lg">
                      داشبورد مدیریت سالن
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h2 className="text-lg font-black text-[#241C33]">ورود به عنوان آرایشگر / صاحب سالن</h2>
                    <p className="text-xs text-[#645B75] leading-relaxed">
                      مدیریت اختصاصی سالن خودتان؛ تأیید یا رد نوبت‌های دریافتی، مسدودسازی سانس‌ها، ویرایش اطلاعات و تعرفه خدمات و افزودن نمونه‌کارها.
                    </p>
                  </div>

                  <ul className="space-y-1.5 text-[11px] text-[#4E4660] pt-1">
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#2E3573] shrink-0" />
                      <span>دسترسی محدود و اختصاصی به پنل سالن ثبت‌شده خود</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#2E3573] shrink-0" />
                      <span>مدیریت تقویم روزانه، تعرفه‌ها و خدمات در محل</span>
                    </li>
                  </ul>
                </div>

                <button
                  type="button"
                  className="w-full py-3 px-4 rounded-2xl bg-[#2E3573] group-hover:bg-[#3F3A8F] text-white text-xs font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>انتخاب حساب آرایشگر</span>
                  <ArrowLeft className="w-4 h-4 text-[#E7D8B9]" />
                </button>
              </div>
            </div>

            {/* Client-side demo transparency note */}
            <div className="p-3.5 rounded-2xl bg-[#FAF8FB] border border-[#EAE4F2] text-[11px] text-[#645B75] flex items-start gap-2 leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-[#5A3E8C] shrink-0 mt-0.5" />
              <span>
                در این نسخه نمونه (MVP)، اطلاعات حساب‌ها، نوبت‌ها و تنظیمات سالن به‌صورت محلی در مرورگر (LocalStorage) ذخیره می‌شوند تا امکان تجربه کامل تفکیک نقش مشتری و آرایشگر بدون نیاز به سرور خارجی فراهم باشد.
              </span>
            </div>
          </div>
        )}

        {/* Step 2: Role-Specific Login / Registration Form */}
        {step === 'auth-form' && (
          <div className="max-w-xl mx-auto bg-white rounded-3xl border border-[#EAE4F2] shadow-sm overflow-hidden">
            {/* Header */}
            <div
              className={`p-6 text-white flex items-center justify-between ${
                role === 'customer'
                  ? customerGender === 'men'
                    ? 'bg-gradient-to-l from-[#2E3573] to-[#4A5699]'
                    : 'bg-gradient-to-l from-[#472C70] via-[#5B357A] to-[#8C4D65]'
                  : 'bg-gradient-to-l from-[#2E3573] to-[#472C70]'
              }`}
            >
              <div>
                <span className="text-[11px] font-semibold text-[#E7D8B9]">
                  {role === 'customer' ? 'فضای اختصاصی مشتریان زیبانو' : 'پنل اختصاصی آرایشگران زیبانو'}
                </span>
                <h2 className="text-lg sm:text-xl font-black mt-0.5">
                  {isRegister
                    ? role === 'customer'
                      ? 'ثبت‌نام مشتری جدید'
                      : 'ثبت‌نام آرایشگر و ایجاد سالن'
                    : role === 'customer'
                    ? 'ورود به حساب مشتری'
                    : 'ورود به پنل مدیریت سالن'}
                </h2>
              </div>

              <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center border border-white/20">
                {role === 'customer' ? <User className="w-5 h-5" /> : <Scissors className="w-5 h-5" />}
              </div>
            </div>

            <div className="p-6 space-y-5 text-xs">
              {/* Toggle Register vs Login */}
              <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F4F0F8] rounded-2xl border border-[#EAE4F2]">
                <button
                  type="button"
                  onClick={() => {
                    setIsRegister(true);
                    setErrorMsg(null);
                  }}
                  className={`py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isRegister ? 'bg-white text-[#472C70] shadow-xs' : 'text-[#645B75] hover:text-[#241C33]'
                  }`}
                >
                  ثبت‌نام حساب جدید
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsRegister(false);
                    setErrorMsg(null);
                  }}
                  className={`py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    !isRegister ? 'bg-white text-[#472C70] shadow-xs' : 'text-[#645B75] hover:text-[#241C33]'
                  }`}
                >
                  ورود به حساب قبلی
                </button>
              </div>

              {errorMsg && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 font-medium">
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {(isRegister || role === 'customer') && (
                  <div className="space-y-1.5">
                    <label className="font-bold text-[#241C33]">نام و نام خانوادگی:</label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder={role === 'customer' ? 'مثلاً: سارا حسینی یا امیرحسین مرادی' : 'مثلاً: محبوبه شریفی'}
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full bg-[#FAF8FB] border border-[#E5DFF0] rounded-xl px-3 py-2.5 pl-9 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#5A3E8C]/20 focus:border-[#5A3E8C]"
                      />
                      <User className="w-4 h-4 text-[#8E84A1] absolute left-3 top-2.5" />
                    </div>
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="font-bold text-[#241C33]">شماره موبایل:</label>
                  <div className="relative">
                    <input
                      type="tel"
                      dir="ltr"
                      placeholder="09123456789"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-[#FAF8FB] border border-[#E5DFF0] rounded-xl px-3 py-2.5 pl-9 text-xs font-medium text-left focus:outline-none focus:ring-2 focus:ring-[#5A3E8C]/20 focus:border-[#5A3E8C]"
                    />
                    <Phone className="w-4 h-4 text-[#8E84A1] absolute left-3 top-2.5" />
                  </div>
                </div>

                {/* Customer Gender Selector */}
                {role === 'customer' && (
                  <div className="space-y-2">
                    <label className="font-bold text-[#241C33] block">
                      انتخاب بخش و تجربه کاربری شما:
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setCustomerGender('women')}
                        className={`p-3 rounded-2xl border text-right transition-all cursor-pointer ${
                          customerGender === 'women'
                            ? 'bg-[#F9EBEE] border-[#B76E79] text-[#5B357A] font-bold shadow-xs'
                            : 'bg-[#FAF8FB] border-[#E5DFF0] text-[#645B75] hover:bg-white'
                        }`}
                      >
                        <span className="block text-xs font-extrabold">بخش بانوان</span>
                        <span className="block text-[10px] opacity-80 mt-0.5">
                          رنگ و لایت، میکاپ، کوتاهی و خدمات زیبایی
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setCustomerGender('men')}
                        className={`p-3 rounded-2xl border text-right transition-all cursor-pointer ${
                          customerGender === 'men'
                            ? 'bg-[#EAF0F9] border-[#2E3573] text-[#2E3573] font-bold shadow-xs'
                            : 'bg-[#FAF8FB] border-[#E5DFF0] text-[#645B75] hover:bg-white'
                        }`}
                      >
                        <span className="block text-xs font-extrabold">بخش آقایان</span>
                        <span className="block text-[10px] opacity-80 mt-0.5">
                          هیرکات، فید، اصلاح ریش و فیشیال آقایان
                        </span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Barber Registration Fields */}
                {role === 'barber' && isRegister && (
                  <div className="p-4 rounded-2xl bg-[#F7F9FC] border border-[#DCE5F2] space-y-3">
                    <div className="font-bold text-[#2E3573] text-xs flex items-center gap-1.5">
                      <Store className="w-4 h-4 text-[#C8A262]" />
                      <span>اطلاعات سالن اختصاصی شما:</span>
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-[#241C33]">نام سالن یا کسب‌وکار:</label>
                      <input
                        type="text"
                        placeholder="مثلاً: سالن زیبایی آناهیتا یا استودیو پیرایش آریا"
                        value={salonName}
                        onChange={(e) => setSalonName(e.target.value)}
                        className="w-full bg-white border border-[#DCE5F2] rounded-xl px-3 py-2 text-xs"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="space-y-1">
                        <label className="font-bold text-[#241C33]">نوع سالن:</label>
                        <select
                          value={salonGender}
                          onChange={(e) => setSalonGender(e.target.value as 'women' | 'men')}
                          className="w-full bg-white border border-[#DCE5F2] rounded-xl px-2.5 py-2 text-xs font-semibold"
                        >
                          <option value="women">بانوان</option>
                          <option value="men">آقایان</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="font-bold text-[#241C33]">شهر فعالیت:</label>
                        <select
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className="w-full bg-white border border-[#DCE5F2] rounded-xl px-2.5 py-2 text-xs font-semibold"
                        >
                          {IRAN_CITIES.filter(c => c !== 'همه شهرها').map(c => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-[#241C33]">محله یا منطقه:</label>
                      <input
                        type="text"
                        placeholder="مثلاً: صفائیه / سعادت‌آباد"
                        value={district}
                        onChange={(e) => setDistrict(e.target.value)}
                        className="w-full bg-white border border-[#DCE5F2] rounded-xl px-3 py-2 text-xs"
                      />
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  className={`w-full py-3 rounded-2xl text-white font-bold text-xs transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer ${
                    role === 'barber'
                      ? 'bg-[#2E3573] hover:bg-[#3F3A8F]'
                      : customerGender === 'men'
                      ? 'bg-[#2E3573] hover:bg-[#3F3A8F]'
                      : 'bg-[#472C70] hover:bg-[#5A3E8C]'
                  }`}
                >
                  <span>
                    {isRegister
                      ? role === 'barber'
                        ? 'ثبت سالن و ورود به پنل اختصاصی'
                        : 'تکمیل ثبت‌نام و ورود به محیط کاربری'
                      : 'ورود به حساب کاربری'}
                  </span>
                  <ArrowLeft className="w-4 h-4 text-[#E7D8B9]" />
                </button>
              </form>

              {/* Quick Demo Accounts for easy presentation */}
              <div className="pt-4 border-t border-[#EAE4F2] space-y-2.5">
                <span className="block text-[11px] font-bold text-[#645B75] flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#C8A262]" />
                  <span>ورود سریع با حساب آماده نمایشی (دمو):</span>
                </span>

                {role === 'customer' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {DEMO_CUSTOMERS.map((acc) => (
                      <button
                        key={acc.id}
                        type="button"
                        onClick={() => handleQuickDemoLogin(acc)}
                        className={`p-2.5 rounded-xl border text-right transition-colors cursor-pointer ${
                          acc.gender === 'women'
                            ? 'bg-[#FFF9FA] border-[#F0D5DB] hover:border-[#B76E79]'
                            : 'bg-[#F7F9FC] border-[#DCE5F2] hover:border-[#2E3573]'
                        }`}
                      >
                        <div className="font-bold text-[#241C33]">{acc.fullName}</div>
                        <div className="text-[10px] text-[#645B75] mt-0.5 tabular-nums">
                          {acc.gender === 'women' ? 'مشتری بانوان' : 'مشتری آقایان'} · {acc.phone}
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-2">
                    {DEMO_BARBERS.map((item) => {
                      const matchedSalon = salons.find(s => s.id === item.account.salonId);
                      return (
                        <button
                          key={item.account.id}
                          type="button"
                          onClick={() => handleQuickDemoLogin(item.account)}
                          className="w-full p-2.5 rounded-xl border border-[#DCE5F2] bg-[#F7F9FC] hover:border-[#2E3573] text-right transition-colors flex items-center justify-between cursor-pointer"
                        >
                          <div>
                            <div className="font-bold text-[#241C33]">
                              {matchedSalon?.name || item.label}
                            </div>
                            <div className="text-[10px] text-[#645B75] mt-0.5">
                              مدیر سالن: {item.account.fullName} · {item.account.phone}
                            </div>
                          </div>
                          <ArrowLeft className="w-4 h-4 text-[#2E3573]" />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
