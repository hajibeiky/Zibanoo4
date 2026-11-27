import React, { useState } from 'react';
import { Salon, UserAccount, ActiveView } from '../../types';
import { SalonCard } from '../common/SalonCard';
import { SALON_IMAGES } from '../../assets/imageRegistry';
import {
  Search,
  Scissors,
  Sparkles,
  Home as HomeIcon,
  ArrowLeftRight,
  CalendarCheck,
  ArrowLeft,
  SlidersHorizontal,
  Palette,
  Crown,
  Droplets,
  UserCheck
} from 'lucide-react';

interface CustomerHomeViewProps {
  currentUser: UserAccount;
  salons: Salon[];
  comparedSalonIds: string[];
  myBookingsCount: number;
  onSelectSalon: (salon: Salon) => void;
  onBookSalon: (salon: Salon) => void;
  onToggleCompare: (salon: Salon) => void;
  onNavigate: (view: ActiveView, extra?: any) => void;
  onOpenSimulator: () => void;
}

export const CustomerHomeView: React.FC<CustomerHomeViewProps> = ({
  currentUser,
  salons,
  comparedSalonIds,
  myBookingsCount,
  onSelectSalon,
  onBookSalon,
  onToggleCompare,
  onNavigate,
  onOpenSimulator
}) => {
  const [quickQuery, setQuickQuery] = useState('');
  const isMen = currentUser.gender === 'men';
  const targetGender: 'women' | 'men' = isMen ? 'men' : 'women';

  const scopedSalons = salons.filter(s => s.gender === targetGender || s.gender === 'both');
  const filteredQuick = quickQuery.trim()
    ? scopedSalons.filter(
        s =>
          s.name.toLowerCase().includes(quickQuery.trim().toLowerCase()) ||
          s.district.toLowerCase().includes(quickQuery.trim().toLowerCase()) ||
          s.city.toLowerCase().includes(quickQuery.trim().toLowerCase()) ||
          s.services.some(srv => srv.name.toLowerCase().includes(quickQuery.trim().toLowerCase()))
      )
    : scopedSalons;

  const womenCategories = [
    { label: 'کوتاهی و استایل', category: 'کوتاهی و اصلاح مو', bg: 'bg-[#F9EBEE]', icon: <Scissors className="w-5 h-5 text-[#B76E79]" />, sub: 'مدل ژورنالی' },
    { label: 'رنگ و لایت', category: 'رنگ، مش و لایت', bg: 'bg-[#F3EEF9]', icon: <Palette className="w-5 h-5 text-[#5B357A]" />, sub: 'بالیاژ و آمبره' },
    { label: 'میکاپ و شینیون', category: 'میکاپ', bg: 'bg-[#EAF1F9]', icon: <Crown className="w-5 h-5 text-[#3B679E]" />, sub: 'مجلسی و عروس' },
    { label: 'خدمات در محل', category: 'at_home', bg: 'bg-[#F7F1E5]', icon: <HomeIcon className="w-5 h-5 text-[#9C7840]" />, sub: 'اعزام به منزل' }
  ];

  const menCategories = [
    { label: 'کوتاهی و فید', category: 'کوتاهی مو', bg: 'bg-[#F3EEF9]', icon: <Scissors className="w-5 h-5 text-[#2E3573]" />, sub: 'هیرکات مدرن' },
    { label: 'اصلاح ریش', category: 'اصلاح و مرتب‌سازی ریش', bg: 'bg-[#EAF0F9]', icon: <UserCheck className="w-5 h-5 text-[#3F3A8F]" />, sub: 'آنکادر و خط ریش' },
    { label: 'پاکسازی پوست', category: 'پاکسازی و مراقبت پوست', bg: 'bg-[#F9EBEE]', icon: <Droplets className="w-5 h-5 text-[#8A4D62]" />, sub: 'هیدروفیشیال' },
    { label: 'پیرایش در محل', category: 'at_home', bg: 'bg-[#F7F1E5]', icon: <HomeIcon className="w-5 h-5 text-[#9C7840]" />, sub: 'اعزام به منزل' }
  ];

  const categoryTiles = isMen ? menCategories : womenCategories;

  const handleCategoryClick = (cat: string) => {
    if (cat === 'at_home') {
      onNavigate('search', { gender: targetGender, homeServiceOnly: true });
    } else {
      onNavigate('search', { gender: targetGender, category: cat });
    }
  };

  return (
    <div
      className={`min-h-screen pb-24 lg:pb-12 pt-6 ${
        isMen ? 'bg-[#F7F9FC]' : 'bg-[#FFF9FA]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Greeting & Search Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span
              className={`text-xs font-bold ${
                isMen ? 'text-[#4A5699]' : 'text-[#B76E79]'
              }`}
            >
              {isMen ? 'فضای اختصاصی آقایان' : 'فضای اختصاصی بانوان'}
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-[#241C33] mt-0.5">
              سلام، {currentUser.fullName || currentUser.name}
            </h1>
            <p className="text-xs sm:text-sm text-[#645B75] mt-1">
              {isMen
                ? 'آماده انتخاب یک استایل جدید و رزرو بی‌دردسر نوبت هستید؟'
                : 'زیبایی و انتخاب آگاهانه سالن مناسب، با شفافیت کامل قیمت‌ها و نمونه‌کارها.'}
            </p>
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-72">
              <input
                type="text"
                placeholder={isMen ? 'جستجوی باربرشاپ، فید، محله...' : 'جستجوی سالن، بالیاژ، محله...'}
                value={quickQuery}
                onChange={(e) => setQuickQuery(e.target.value)}
                className="w-full bg-white border border-[#E5DFF0] rounded-2xl px-4 py-2.5 pl-9 text-xs font-medium text-[#241C33] shadow-xs focus:outline-none focus:ring-2 focus:ring-[#5A3E8C]/20"
              />
              <Search className="w-4 h-4 text-[#8E84A1] absolute left-3 top-3" />
            </div>
            <button
              onClick={() => onNavigate(isMen ? 'men-salons' : 'women-salons')}
              title="فیلترهای پیشرفته"
              className="p-2.5 rounded-2xl bg-white border border-[#E5DFF0] text-[#472C70] hover:bg-[#F3EEF9] shadow-xs cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Editorial Hero Promo Card */}
        <div
          className={`rounded-3xl overflow-hidden shadow-sm border ${
            isMen
              ? 'bg-gradient-to-l from-[#2E3573] via-[#3F3A8F] to-[#4F61A3] border-[#3F3A8F]/20 text-white'
              : 'bg-gradient-to-l from-[#6A3B6E] via-[#9C546B] to-[#C6707C] border-[#B76E79]/25 text-white'
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 p-6 sm:p-9 space-y-4">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold bg-white/15 px-3 py-1 rounded-full border border-white/20">
                <Sparkles className="w-3.5 h-3.5 text-[#E7D8B9]" />
                <span>{isMen ? 'استایل جدید، تجربه متفاوت' : 'پیشنهاد ویژه زیبانو'}</span>
              </span>

              <h2 className="text-xl sm:text-3xl font-black leading-snug">
                {isMen
                  ? 'مقایسه شفاف برترین آرایشگاه‌های آقایان و رزرو بدون انتظار'
                  : 'انتخاب آگاهانه سالن زیبایی با مقایسه قیمت و نمونه‌کار واقعی'}
              </h2>

              <p className="text-xs sm:text-sm text-white/90 max-w-xl leading-relaxed">
                {isMen
                  ? 'نزدیک‌ترین پیرایشگاه‌ها، نرخ دقیق اصلاح مو و ریش، تقویم سانس‌های آزاد و اعزام آرایشگر به منزل را یکجا بررسی کنید.'
                  : 'تعرفه‌های شفاف خدمات بانوان، نمونه‌کارهای دسته‌بندی‌شده، شبیه‌ساز چهره و امکان اعزام آرایشگر به منزل در سراسر شهر.'}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  onClick={() => onNavigate(isMen ? 'men-salons' : 'women-salons')}
                  className="px-5 py-2.5 rounded-xl bg-white text-[#241C33] hover:bg-[#FAF8FB] text-xs font-bold transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <span>{isMen ? 'مشاهده آرایشگاه‌های آقایان' : 'مشاهده سالن‌های بانوان'}</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>

                <button
                  onClick={onOpenSimulator}
                  className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-[#E7D8B9]" />
                  <span>شبیه‌ساز چهره</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 h-56 lg:h-full min-h-[230px] relative">
              <img
                src={isMen ? SALON_IMAGES.menBarberFadeCut : SALON_IMAGES.womenHairColorEditorial}
                alt={isMen ? 'خدمات پیرایش آقایان' : 'خدمات زیبایی بانوان'}
                className="w-full h-full object-cover"
              />
              <div
                className={`absolute inset-0 bg-gradient-to-r ${
                  isMen ? 'from-[#3F3A8F]/65 via-transparent to-transparent' : 'from-[#9C546B]/65 via-transparent to-transparent'
                } hidden lg:block`}
              />
            </div>
          </div>
        </div>

        {/* Popular Services Pastel Icon Tiles (Inspired by Screenshots 1 & 2) */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-black text-[#241C33]">
              {isMen ? 'خدمات پرطرفدار آقایان' : 'خدمات پرطرفدار بانوان'}
            </h2>
            <button
              onClick={() => onNavigate(isMen ? 'men-salons' : 'women-salons')}
              className="text-xs font-bold text-[#5A3E8C] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>مشاهده همه</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            {categoryTiles.map((tile) => (
              <button
                key={tile.label}
                onClick={() => handleCategoryClick(tile.category)}
                className="bg-white rounded-2xl border border-[#EAE4F2] p-4 text-right hover:shadow-sm hover:border-[#C7B7DE] transition-all flex items-center gap-3 cursor-pointer"
              >
                <div className={`w-12 h-12 rounded-2xl ${tile.bg} flex items-center justify-center shrink-0`}>
                  {tile.icon}
                </div>
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-extrabold text-[#241C33] truncate">
                    {tile.label}
                  </div>
                  <div className="text-[11px] text-[#645B75] truncate mt-0.5">{tile.sub}</div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Quick Customer Shortcuts */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            onClick={() => onNavigate('compare')}
            className="bg-white rounded-2xl border border-[#EAE4F2] p-4 flex items-center justify-between hover:shadow-sm transition-shadow cursor-pointer text-right"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#F3EEF9] text-[#472C70] flex items-center justify-center">
                <ArrowLeftRight className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-extrabold text-[#241C33]">
                  مقایسه تطبیقی آرایشگاه‌ها
                </div>
                <div className="text-[11px] text-[#645B75]">
                  {comparedSalonIds.length > 0
                    ? `${comparedSalonIds.length} سالن در لیست مقایسه شما`
                    : 'حداکثر ۳ سالن را کنار هم مقایسه کنید'}
                </div>
              </div>
            </div>
            <ArrowLeft className="w-4 h-4 text-[#5A3E8C]" />
          </button>

          <button
            onClick={() => onNavigate('my-bookings')}
            className="bg-white rounded-2xl border border-[#EAE4F2] p-4 flex items-center justify-between hover:shadow-sm transition-shadow cursor-pointer text-right"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#EAF1F9] text-[#2E3573] flex items-center justify-center">
                <CalendarCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-extrabold text-[#241C33]">
                  نوبت‌ها و یادآوری‌های من
                </div>
                <div className="text-[11px] text-[#645B75]">
                  {myBookingsCount > 0
                    ? `${myBookingsCount} نوبت ثبت‌شده برای حساب شما`
                    : 'پیگیری وضعیت رزرو و زمان مراجعه بعدی'}
                </div>
              </div>
            </div>
            <ArrowLeft className="w-4 h-4 text-[#2E3573]" />
          </button>
        </section>

        {/* Top Salons For Customer Gender */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg sm:text-xl font-black text-[#241C33]">
                {isMen ? 'برترین آرایشگاه‌های آقایان' : 'برترین سالن‌های زیبایی بانوان'}
              </h2>
              <p className="text-xs text-[#645B75] mt-0.5">
                دارای شفافیت تعرفه، نمونه‌کار واقعی و امکان رزرو آنلاین
              </p>
            </div>
            <button
              onClick={() => onNavigate('search', { gender: targetGender })}
              className="text-xs font-bold text-[#5A3E8C] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>جستجوی پیشرفته</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredQuick.map((salon) => (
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
      </div>
    </div>
  );
};
