import React, { useState } from 'react';
import { Salon, ActiveView } from '../../types';
import { SalonCard } from '../common/SalonCard';
import { SmartPreviewConcept } from './SmartPreviewConcept';
import { Logo } from '../common/Logo';
import { IRAN_CITIES, SERVICE_CATEGORIES } from '../../data/mockData';
import { SALON_IMAGES } from '../../assets/imageRegistry';
import {
  Search,
  MapPin,
  Scissors,
  ArrowLeftRight,
  DollarSign,
  Layers,
  Home as HomeIcon,
  CalendarCheck,
  Sparkles,
  Users,
  Bell,
  CheckCircle2,
  ArrowLeft,
  ChevronLeft,
  ShieldCheck,
  Star,
  BookOpen,
  UserCheck
} from 'lucide-react';

interface HomeViewProps {
  salons: Salon[];
  onSelectSalon: (salon: Salon) => void;
  onBookSalon: (salon: Salon) => void;
  onToggleCompare: (salon: Salon) => void;
  comparedSalonIds: string[];
  onNavigate: (view: ActiveView, extra?: any) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  salons,
  onSelectSalon,
  onBookSalon,
  onToggleCompare,
  comparedSalonIds,
  onNavigate
}) => {
  const [selectedCity, setSelectedCity] = useState('همه شهرها');
  const [selectedGender, setSelectedGender] = useState<'all' | 'women' | 'men'>('all');
  const [selectedCategory, setSelectedCategory] = useState('همه خدمات');

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigate('search', {
      city: selectedCity,
      gender: selectedGender,
      category: selectedCategory
    });
  };

  const featuredSalons = salons.slice(0, 4);

  return (
    <div className="space-y-16 pb-20 bg-[#FAF8FB]">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden pt-6 pb-12 sm:pt-10 sm:pb-16 bg-gradient-to-b from-[#F3EEF9]/70 via-[#FAF8FB] to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-7 space-y-6 text-right">
              {/* Trust Eyebrow */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#E5DFF0] shadow-xs text-xs font-semibold text-[#472C70]">
                <span className="w-2 h-2 rounded-full bg-[#C8A262]" />
                <span>سامانه هوشمند جستجو، مقایسه و رزرو خدمات آرایشگاهی</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-[#241C33] tracking-tight leading-[1.25]">
                آرایشگاه مناسب خودت را <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-l from-[#472C70] via-[#7A437A] to-[#B76E79]">
                  هوشمندانه انتخاب کن
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#564D68] leading-relaxed max-w-2xl font-normal">
                خدمات آرایشگاهی را در شهرهای مختلف پیدا کن، قیمت‌ها و نمونه‌کارها را بدون سردرگمی در یک صفحه مقایسه کن و با اطمینان درخواست رزرو بده؛ حتی با خدمات در محل برای کسانی که امکان مراجعه حضوری ندارند.
              </p>

              {/* Clear Public Entry CTAs: Demo Login & Analytical Dossier */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('role-select')}
                  className="px-6 py-3 rounded-2xl bg-[#472C70] hover:bg-[#5A3E8C] text-white text-xs sm:text-sm font-bold shadow-sm transition-all flex items-center gap-2 cursor-pointer"
                >
                  <UserCheck className="w-4 h-4 text-[#E7D8B9]" />
                  <span>ورود به دمو (مشتری / آرایشگر)</span>
                  <ArrowLeft className="w-4 h-4 text-[#E7D8B9]" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('dossier')}
                  className="px-5 py-3 rounded-2xl bg-white hover:bg-[#F3EEF9] text-[#472C70] border border-[#D8CCEC] text-xs sm:text-sm font-bold shadow-xs transition-all flex items-center gap-2 cursor-pointer"
                >
                  <BookOpen className="w-4 h-4 text-[#C8A262]" />
                  <span>پرونده تحلیلی کسب‌وکار</span>
                </button>
              </div>

              {/* Quick Search Box */}
              <form
                onSubmit={handleHeroSearch}
                className="bg-white p-3.5 sm:p-4 rounded-2xl shadow-sm border border-[#EAE4F2] space-y-3"
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {/* City Select */}
                  <div>
                    <label className="block text-[11px] font-bold text-[#4E4660] mb-1">
                      انتخاب شهر
                    </label>
                    <div className="relative">
                      <select
                        value={selectedCity}
                        onChange={(e) => setSelectedCity(e.target.value)}
                        className="w-full bg-[#FAF8FB] border border-[#E5DFF0] rounded-xl px-3 py-2 text-xs font-medium text-[#241C33] focus:outline-none focus:ring-2 focus:ring-[#5A3E8C]/20 focus:border-[#5A3E8C] appearance-none"
                      >
                        {IRAN_CITIES.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                      <MapPin className="w-3.5 h-3.5 text-[#8E84A1] absolute left-3 top-3 pointer-events-none" />
                    </div>
                  </div>

                  {/* Gender Select */}
                  <div>
                    <label className="block text-[11px] font-bold text-[#4E4660] mb-1">
                      نوع خدمات
                    </label>
                    <div className="relative">
                      <select
                        value={selectedGender}
                        onChange={(e) => setSelectedGender(e.target.value as 'all' | 'women' | 'men')}
                        className="w-full bg-[#FAF8FB] border border-[#E5DFF0] rounded-xl px-3 py-2 text-xs font-medium text-[#241C33] focus:outline-none focus:ring-2 focus:ring-[#5A3E8C]/20 focus:border-[#5A3E8C] appearance-none"
                      >
                        <option value="all">بانوان و آقایان</option>
                        <option value="women">بانوان</option>
                        <option value="men">آقایان</option>
                      </select>
                      <Users className="w-3.5 h-3.5 text-[#8E84A1] absolute left-3 top-3 pointer-events-none" />
                    </div>
                  </div>

                  {/* Category Select */}
                  <div>
                    <label className="block text-[11px] font-bold text-[#4E4660] mb-1">
                      دسته خدمت
                    </label>
                    <div className="relative">
                      <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="w-full bg-[#FAF8FB] border border-[#E5DFF0] rounded-xl px-3 py-2 text-xs font-medium text-[#241C33] focus:outline-none focus:ring-2 focus:ring-[#5A3E8C]/20 focus:border-[#5A3E8C] appearance-none"
                      >
                        {SERVICE_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                      <Scissors className="w-3.5 h-3.5 text-[#8E84A1] absolute left-3 top-3 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="submit"
                    className="flex-1 py-2.5 px-4 bg-[#472C70] hover:bg-[#5A3E8C] text-white rounded-xl text-xs sm:text-sm font-bold shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Search className="w-4 h-4 text-[#E7D8B9]" />
                    جستجوی هوشمند آرایشگاه
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('search', { homeServiceOnly: true })}
                    className="py-2.5 px-4 bg-[#F7F1E5] hover:bg-[#EFE5D1] text-[#6E5120] border border-[#E2D3B3] rounded-xl text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    <HomeIcon className="w-4 h-4 text-[#9C7840]" />
                    <span>خدمات در محل</span>
                  </button>
                </div>
              </form>

              {/* Quick links */}
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#645B75]">
                <span className="font-bold text-[#472C70]">دسترسی سریع:</span>
                <button
                  onClick={() => onNavigate('women-salons')}
                  className="px-2.5 py-1 rounded-lg bg-white border border-[#EAE4F2] hover:border-[#B76E79] text-[#5B357A] transition-colors cursor-pointer"
                >
                  سالن‌های زنانه
                </button>
                <button
                  onClick={() => onNavigate('men-salons')}
                  className="px-2.5 py-1 rounded-lg bg-white border border-[#EAE4F2] hover:border-[#2E3573] text-[#2E3573] transition-colors cursor-pointer"
                >
                  پیرایش‌های مردانه
                </button>
                <button
                  onClick={() => onNavigate('simulator')}
                  className="px-2.5 py-1 rounded-lg bg-[#F9EBEE] border border-[#F0D5DB] text-[#7A437A] hover:bg-[#F4DDE2] transition-colors font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Sparkles className="w-3 h-3 text-[#B76E79]" />
                  شبیه‌ساز زیبایی چهره
                </button>
                <button
                  onClick={() => onNavigate('dossier')}
                  className="px-2.5 py-1 rounded-lg bg-[#F3EEF9] text-[#472C70] hover:bg-[#EAE1F5] transition-colors font-medium flex items-center gap-1 cursor-pointer"
                >
                  <BookOpen className="w-3 h-3" />
                  پرونده تحلیلی کسب‌وکار
                </button>
              </div>
            </div>

            {/* Hero Image Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-lg border-4 border-white aspect-[4/3] lg:aspect-[1/1] bg-[#F3EEF9]">
                <img
                  src={SALON_IMAGES.heroSalonLuxury}
                  alt="محیط آرایشگاه لوکس زیبانو"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#39225C]/65 via-transparent to-transparent" />

                {/* Overlay Card on bottom */}
                <div className="absolute bottom-4 right-4 left-4 p-4 rounded-2xl bg-white/95 backdrop-blur-md shadow-md border border-white/70 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#472C70] flex items-center gap-1">
                      <ShieldCheck className="w-4 h-4 text-[#5A3E8C]" />
                      تضمین شفافیت قیمت و کیفیت
                    </span>
                    <span className="text-[11px] font-bold text-[#2E3573] bg-[#EAF1F9] px-2 py-0.5 rounded-md border border-[#D3E0F2]">
                      سامانه برخط
                    </span>
                  </div>
                  <p className="text-xs text-[#564D68] leading-relaxed">
                    زیبانو با گردآوری اطلاعات موثق و امکان مقایسه دقیق، ریسک نارضایتی و اتلاف وقت را به حداقل می‌رساند.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Introducing Two Pillars: Women & Men */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#241C33] tracking-tight">
            خدمات تخصصی متناسب با نیاز شما
          </h2>
          <p className="text-sm text-[#645B75]">
            زیبانو سامانه یکپارچه‌ای برای هر دو جامعه مخاطب است؛ بدون جداسازی پلتفرم، با کیفیت و هویت حرفه‌ای یکسان.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Women Card */}
          <div className="group relative rounded-3xl overflow-hidden shadow-xs border border-[#F0D5DB] bg-white flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="relative aspect-[16/10] overflow-hidden bg-[#F9EBEE]">
              <img
                src={SALON_IMAGES.womenHairColorEditorial}
                alt="خدمات زیبایی بانوان"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#4D295E]/75 via-[#4D295E]/15 to-transparent" />
              <div className="absolute bottom-4 right-4 text-white">
                <span className="text-xs font-bold text-[#F9EBEE]">دسته‌بندی تخصصی</span>
                <h3 className="text-2xl font-black">خدمات زیبایی بانوان</h3>
              </div>
            </div>

            <div className="p-6 space-y-4 bg-gradient-to-b from-[#FFF9FA] to-white">
              <p className="text-sm text-[#564D68] leading-relaxed">
                تخصصی‌ترین مراکز رنگ، مش، بالیاژ، کوپ ژورنالی، کراتین و احیا، میکاپ عروس، پاکسازی پوست و همچنین لاین ویژه آرایشگران اعزامی به منزل در سراسر شهر.
              </p>
              <div className="flex flex-wrap gap-2 text-xs font-medium text-[#5B357A]">
                <span className="px-2.5 py-1 rounded-lg bg-[#F9EBEE]">رنگ و لایت تخصصی</span>
                <span className="px-2.5 py-1 rounded-lg bg-[#F9EBEE]">میکاپ و شینیون</span>
                <span className="px-2.5 py-1 rounded-lg bg-[#F3EEF9]">کراتین و پروتئین‌تراپی</span>
                <span className="px-2.5 py-1 rounded-lg bg-[#F7F1E5] text-[#6E5120]">خدمات در محل</span>
              </div>
              <button
                onClick={() => onNavigate('women-salons')}
                className="w-full py-3 px-4 bg-[#B76E79] hover:bg-[#A15B66] text-white rounded-xl text-sm font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>مشاهده سالن‌های زیبایی بانوان</span>
                <ArrowLeft className="w-4 h-4 text-[#FFF9FA]" />
              </button>
            </div>
          </div>

          {/* Men Card */}
          <div className="group relative rounded-3xl overflow-hidden shadow-xs border border-[#DCE5F2] bg-white flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="relative aspect-[16/10] overflow-hidden bg-[#EAF0F9]">
              <img
                src={SALON_IMAGES.menBarberFadeCut}
                alt="خدمات پیرایش آقایان"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2E3573]/80 via-[#2E3573]/15 to-transparent" />
              <div className="absolute bottom-4 right-4 text-white">
                <span className="text-xs font-bold text-[#DCE5F2]">دسته‌بندی تخصصی</span>
                <h3 className="text-2xl font-black">خدمات آرایش و پیرایش آقایان</h3>
              </div>
            </div>

            <div className="p-6 space-y-4 bg-gradient-to-b from-[#F7F9FC] to-white">
              <p className="text-sm text-[#564D68] leading-relaxed">
                برترین باربرشاپ‌ها و استودیوهای گرومینگ آقایان؛ هیرکات کلاسیک و مدرن، فید مو، طراحی خط ریش، پاکسازی پوست (هیدروفیشیال)، پکیج‌های داماد و خدمات در محل.
              </p>
              <div className="flex flex-wrap gap-2 text-xs font-medium text-[#2E3573]">
                <span className="px-2.5 py-1 rounded-lg bg-[#EAF0F9]">فید و هیرکات مدرن</span>
                <span className="px-2.5 py-1 rounded-lg bg-[#EAF0F9]">آنکادر ریش حرفه‌ای</span>
                <span className="px-2.5 py-1 rounded-lg bg-[#F3EEF9]">فیشیال پوست آقایان</span>
                <span className="px-2.5 py-1 rounded-lg bg-[#F7F1E5] text-[#6E5120]">پیرایش در منزل</span>
              </div>
              <button
                onClick={() => onNavigate('men-salons')}
                className="w-full py-3 px-4 bg-[#2E3573] hover:bg-[#3F3A8F] text-white rounded-xl text-sm font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>مشاهده آرایشگاه‌های مردانه</span>
                <ArrowLeft className="w-4 h-4 text-[#E7D8B9]" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 8 Competitive Advantages of ZIBANO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6E5120] bg-[#F7F1E5] px-3 py-1 rounded-full">
            تمایزهای بنیادین پلتفرم
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#241C33] tracking-tight">
            چرا کاربران زیبانو را انتخاب می‌کنند؟
          </h2>
          <p className="text-sm text-[#645B75]">
            مقایسه راهکار زیبانو با الگوهای سنتی (اینستاگرام، تلفن و پرس‌وجوی حضوری)
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Adv 1 */}
          <div className="bg-white p-5 rounded-2xl border border-[#EAE4F2] shadow-xs hover:border-[#5A3E8C]/40 transition-colors space-y-3 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#F3EEF9] text-[#472C70] flex items-center justify-center">
                <ArrowLeftRight className="w-5 h-5 text-[#9C7840]" />
              </div>
              <h3 className="font-bold text-base text-[#241C33]">چند آرایشگاه، یک انتخاب هوشمندانه</h3>
              <p className="text-xs text-[#645B75] leading-relaxed">
                آرایشگاه‌های موردنظرت را کنار هم قرار بده و قیمت خدمات، نمونه‌کارها، امکانات و فاصله آن‌ها را بررسی کن تا انتخاب مناسب‌تری داشته باشی.
              </p>
            </div>
            <button
              onClick={() => onNavigate('compare')}
              className="mt-2 w-full py-2 px-3 rounded-lg bg-[#F3EEF9] hover:bg-[#EAE1F5] text-[#472C70] text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>شروع مقایسه آرایشگاه‌ها</span>
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Adv 2 */}
          <div className="bg-white p-5 rounded-2xl border border-[#EAE4F2] shadow-xs hover:border-[#5A3E8C]/40 transition-colors space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#F3EEF9] text-[#472C70] flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-[#9C7840]" />
            </div>
            <h3 className="font-bold text-base text-[#241C33]">۲. شفافیت کامل قیمت‌ها</h3>
            <p className="text-xs text-[#645B75] leading-relaxed">
              مشاهده لیست مصوب و دقیق خدمات و اطلاع از تمام هزینه‌ها پیش از رزرو نوبت، بدون نیاز به تماس تلفنی یا غافلگیری در سالن.
            </p>
          </div>

          {/* Adv 3 */}
          <div className="bg-white p-5 rounded-2xl border border-[#EAE4F2] shadow-xs hover:border-[#5A3E8C]/40 transition-colors space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#F9EBEE] text-[#B76E79] flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-[#241C33]">۳. نمونه‌کارهای دسته‌بندی‌شده</h3>
            <p className="text-xs text-[#645B75] leading-relaxed">
              تفکیک آلبوم کارهای واقعی بر اساس نوع خدمت (رنگ، کوتاهی، میکاپ، فید) برای تصمیم‌گیری آگاهانه و سریع.
            </p>
          </div>

          {/* Adv 4 */}
          <div className="bg-gradient-to-b from-[#FAF5EB] to-white p-5 rounded-2xl border border-[#E5D7BC] shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#C8A262] text-white flex items-center justify-center font-bold">
              <HomeIcon className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-[#241C33]">۴. خدمات آرایشگری در محل</h3>
            <p className="text-xs text-[#645B75] leading-relaxed">
              پاسخ به یک نیاز پنهان کشف‌شده در مصاحبه میدانی: اعزام آرایشگر به منزل برای سالمندان، بیماران، مصدومان و افراد پرمشغله.
            </p>
          </div>

          {/* Adv 5 */}
          <div className="bg-white p-5 rounded-2xl border border-[#EAE4F2] shadow-xs hover:border-[#5A3E8C]/40 transition-colors space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#EAF1F9] text-[#2E3573] flex items-center justify-center">
              <CalendarCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-[#241C33]">۵. رزرو آنلاین بدون تداخل</h3>
            <p className="text-xs text-[#645B75] leading-relaxed">
              انتخاب آزادترین سانس و خدمت مورد نظر، ثبت مشخصات آزمایشی و دریافت کد رهگیری آنی بدون اتلاف وقت تلفنی.
            </p>
          </div>

          {/* Adv 6 */}
          <div className="bg-white p-5 rounded-2xl border border-[#EAE4F2] shadow-xs hover:border-[#5A3E8C]/40 transition-colors space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#F3EEF9] text-[#5A3E8C] flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-[#241C33]">۶. پیش‌نمایش هوشمند آینده</h3>
            <p className="text-xs text-[#645B75] leading-relaxed">
              طراحی ماژولار زیرساخت اتصال به هوش مصنوعی جهت آزمایش مجازی مدل مو روی چهره کاربر پیش از مراجعه در فاز بعدی.
            </p>
          </div>

          {/* Adv 7 */}
          <div className="bg-white p-5 rounded-2xl border border-[#EAE4F2] shadow-xs hover:border-[#5A3E8C]/40 transition-colors space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#EAF1F9] text-[#2E3573] flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-[#241C33]">۷. پوشش فراگیر زنانه و مردانه</h3>
            <p className="text-xs text-[#645B75] leading-relaxed">
              پلتفرمی مستقل برای تمام اعضای خانواده، پوشش آرایشگاه‌های معتبر شهرهای ایران با رعایت کامل استانداردهای هر بخش.
            </p>
          </div>

          {/* Adv 8 */}
          <div className="bg-white p-5 rounded-2xl border border-[#EAE4F2] shadow-xs hover:border-[#5A3E8C]/40 transition-colors space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#F9EBEE] text-[#B76E79] flex items-center justify-center">
              <Bell className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-[#241C33]">۸. مدیریت نوبت و پیگیری</h3>
            <p className="text-xs text-[#645B75] leading-relaxed">
              ثبت تاریخچه کامل درخواست‌ها، امکان لغو یا پیگیری وضعیت تأیید آرایشگر و جلوگیری از فراموشی نوبت.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Featured Salons */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#472C70] mb-1">
              <Star className="w-3.5 h-3.5 fill-[#C8A262] text-[#C8A262]" />
              مجموعه‌های منتخب زیبانو
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#241C33] tracking-tight">
              آرایشگاه‌های برگزیده و دارای تاییدیه
            </h2>
            <p className="text-xs sm:text-sm text-[#645B75] mt-1">
              دارای بالاترین امتیاز رضایت، قیمت‌های شفاف و نمونه‌کارهای تاییدشده
            </p>
          </div>

          <button
            onClick={() => onNavigate('search')}
            className="text-xs font-bold text-[#472C70] hover:text-[#5A3E8C] flex items-center gap-1 self-start sm:self-auto cursor-pointer"
          >
            <span>مشاهده همه آرایشگاه‌ها ({salons.length} مجموعه)</span>
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredSalons.map((salon) => (
            <SalonCard
              key={salon.id}
              salon={salon}
              onSelect={onSelectSalon}
              onBook={onBookSalon}
              onToggleCompare={onToggleCompare}
              isCompared={comparedSalonIds.includes(salon.id)}
            />
          ))}
        </div>
      </section>

      {/* 5. Dedicated At-Home Services Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-[#F9F4EC] via-white to-[#F3EEF9] rounded-3xl p-6 sm:p-10 border border-[#E5D7BC] shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Visual */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-sm border-2 border-white">
                <img
                  src={SALON_IMAGES.homeServiceBeauty}
                  alt="خدمات آرایشگری در محل مشتری"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3 bg-[#472C70] text-white text-xs font-bold px-3 py-1 rounded-lg shadow-xs flex items-center gap-1">
                  <HomeIcon className="w-3.5 h-3.5 text-[#E7D8B9]" />
                  خدمت نوآورانه زیبانو
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="lg:col-span-7 order-1 lg:order-2 space-y-5 text-right">
              <div className="space-y-2">
                <span className="text-xs font-bold text-[#6E5120] bg-[#F3E9D4] px-3 py-1 rounded-full">
                  ارزش اجتماعی و انسانی
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-[#241C33] tracking-tight">
                  زیبایی، بدون نیاز به خروج از خانه
                </h2>
                <p className="text-sm sm:text-base text-[#564D68] leading-relaxed">
                  یافته‌های مصاحبه میدانی نشان داد بسیاری از سالمندان، مادران دارای نوزاد، بیماران، افراد دارای آسیب‌دیدگی جسمانی یا افراد پرمشغله امکان مراجعه حضوری به آرایشگاه را ندارند. زیبانو این امکان را فراهم کرده تا آرایشگران متعهد با تجهیزات بهداشتی پرتابل به منزل شما بیایند.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#4E4660]">
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-[#EAE4F2]">
                  <CheckCircle2 className="w-4 h-4 text-[#5A3E8C] shrink-0" />
                  <span>تجهیزات بهداشتی و ضدعفونی‌شده پرتابل</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-[#EAE4F2]">
                  <CheckCircle2 className="w-4 h-4 text-[#5A3E8C] shrink-0" />
                  <span>تعرفه مشخص ایاب‌وذهاب و خدمات شفاف</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-[#EAE4F2]">
                  <CheckCircle2 className="w-4 h-4 text-[#5A3E8C] shrink-0" />
                  <span>پوشش خدمات زنانه و مردانه در سراسر شهر</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-[#EAE4F2]">
                  <CheckCircle2 className="w-4 h-4 text-[#5A3E8C] shrink-0" />
                  <span>هماهنگی دقیق زمان بدون معطلی و انتظار</span>
                </div>
              </div>

              <div>
                <button
                  onClick={() => onNavigate('search', { homeServiceOnly: true })}
                  className="px-6 py-3 bg-[#472C70] hover:bg-[#5A3E8C] text-white text-xs sm:text-sm font-bold rounded-xl transition-colors shadow-sm flex items-center gap-2 cursor-pointer"
                >
                  <HomeIcon className="w-4 h-4 text-[#E7D8B9]" />
                  <span>مشاهده آرایشگران ارائه‌دهنده خدمات در محل</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Four-Step Journey Timeline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#472C70] bg-[#F3EEF9] px-3 py-1 rounded-full">
            تجربه کاربری آسان
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#241C33] tracking-tight">
            مراحل استفاده از سامانه زیبانو
          </h2>
          <p className="text-sm text-[#645B75]">
            چهار گام سریع برای دستیابی به بهترین خدمت زیبایی
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          <div className="bg-white p-6 rounded-2xl border border-[#EAE4F2] shadow-xs relative space-y-3">
            <span className="text-3xl font-black text-[#C8A262] tabular-nums">01</span>
            <h3 className="text-base font-bold text-[#241C33]">جستجوی آرایشگاه</h3>
            <p className="text-xs text-[#645B75] leading-relaxed">
              فیلتر بر اساس شهر، محله، جنسیت (بانوان یا آقایان)، نوع خدمت و رده قیمتی دلخواه.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#EAE4F2] shadow-xs relative space-y-3">
            <span className="text-3xl font-black text-[#C8A262] tabular-nums">02</span>
            <h3 className="text-base font-bold text-[#241C33]">بررسی و مقایسه</h3>
            <p className="text-xs text-[#645B75] leading-relaxed">
              مقایسه رو در روی ۲ یا ۳ آرایشگاه، دیدن آلبوم نمونه‌کارها و اطلاع از قیمت شفاف هر خدمت.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#EAE4F2] shadow-xs relative space-y-3">
            <span className="text-3xl font-black text-[#C8A262] tabular-nums">03</span>
            <h3 className="text-base font-bold text-[#241C33]">انتخاب خدمت و زمان</h3>
            <p className="text-xs text-[#645B75] leading-relaxed">
              مشاهده سانس‌های آزاد آرایشگر و انتخاب خدمت حضوری در سالن یا خدمت در محل مشتری.
            </p>
          </div>

          <div className="bg-gradient-to-b from-[#F3EEF9] to-white p-6 rounded-2xl border border-[#D8CCEC] shadow-xs relative space-y-3">
            <span className="text-3xl font-black text-[#472C70] tabular-nums">04</span>
            <h3 className="text-base font-bold text-[#241C33]">ثبت نهایی و رهگیری</h3>
            <p className="text-xs text-[#645B75] leading-relaxed">
              دریافت کد رهگیری اختصاصی، ذخیره در لیست نوبت‌ها و امکان مدیریت وضعیت در پنل کاربری.
            </p>
          </div>
        </div>
      </section>

      {/* 7. Future Smart Preview Concept Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SmartPreviewConcept onExploreSalons={() => onNavigate('search')} />
      </section>

      {/* 8. Professional Footer */}
      <footer className="border-t border-[#EAE4F2] pt-12 text-[#645B75] text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-3 md:col-span-1">
              <Logo size="sm" />
              <p className="text-[#645B75] leading-relaxed text-xs">
                سامانه هوشمند جستجو، مقایسه و رزرو آنلاین آرایشگاه‌های زنانه و مردانه و خدمات در محل.
              </p>
              <div className="pt-2 text-[#8E84A1] text-[11px]">
                پلتفرم تخصصی معرفی و رزرو آنلاین خدمات زیبایی و مراقبت شخصی
              </div>
            </div>

            <div className="space-y-2">
              <span className="font-bold text-[#241C33] text-sm block">دسترسی سریع</span>
              <ul className="space-y-1.5 text-[#645B75]">
                <li><button onClick={() => onNavigate('home')} className="hover:text-[#472C70] cursor-pointer">صفحه اصلی</button></li>
                <li><button onClick={() => onNavigate('women-salons')} className="hover:text-[#472C70] cursor-pointer">آرایشگاه‌های زنانه</button></li>
                <li><button onClick={() => onNavigate('men-salons')} className="hover:text-[#472C70] cursor-pointer">آرایشگاه‌های مردانه</button></li>
                <li><button onClick={() => onNavigate('search', { homeServiceOnly: true })} className="hover:text-[#472C70] cursor-pointer">خدمات زیبایی در محل</button></li>
              </ul>
            </div>

            <div className="space-y-2">
              <span className="font-bold text-[#241C33] text-sm block">امکانات پلتفرم</span>
              <ul className="space-y-1.5 text-[#645B75]">
                <li><button onClick={() => onNavigate('simulator')} className="hover:text-[#472C70] cursor-pointer">شبیه‌ساز زیبایی چهره</button></li>
                <li><button onClick={() => onNavigate('compare')} className="hover:text-[#472C70] cursor-pointer">مقایسه آرایشگاه‌ها</button></li>
                <li><button onClick={() => onNavigate('my-bookings')} className="hover:text-[#472C70] cursor-pointer">پیگیری نوبت‌ها</button></li>
                <li><button onClick={() => onNavigate('barber-panel')} className="hover:text-[#472C70] cursor-pointer">پنل اختصاصی آرایشگر</button></li>
                <li><button onClick={() => onNavigate('dossier')} className="hover:text-[#472C70] font-semibold text-[#472C70] cursor-pointer">پرونده تحلیلی کسب‌وکار</button></li>
              </ul>
            </div>

            <div className="space-y-2">
              <span className="font-bold text-[#241C33] text-sm block">شفافیت و امنیت خدمات</span>
              <p className="text-[#645B75] leading-relaxed text-[11px]">
                کلیه آرایشگاه‌ها و تعرفه‌ها با تایید رسمی سالن‌داران در زیبانو ثبت شده‌اند. تسویه‌حساب نهایی خدمات در محل سالن یا منزل با رضایت کامل مشتری انجام می‌شود.
              </p>
            </div>
          </div>

          <div className="border-t border-[#EAE4F2] pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[#645B75] text-[11px]">
            <div>
              © ۱۴۰۳ زیبانو (ZIBANO) — تمامی حقوق برای سامانه هوشمند رزرو آرایشگاه محفوظ است.
            </div>
            <div className="flex items-center gap-4">
              <span>انتخاب آگاهانه، رزرو آسان</span>
              <button onClick={() => onNavigate('dossier')} className="text-[#472C70] font-bold underline cursor-pointer">
                مشاهده پرونده تحلیلی کسب‌وکار
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
