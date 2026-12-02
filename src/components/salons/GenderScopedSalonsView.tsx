import React, { useState, useMemo } from 'react';
import { Salon } from '../../types';
import { SalonCard } from '../common/SalonCard';
import { SalonMapView } from '../common/SalonMapView';
import { JalaliDatePicker } from '../booking/JalaliDatePicker';
import { formatJalaliDateShort, getTodayLocalIso } from '../../utils/jalaliCalendar';
import {
  IRAN_CITIES,
  WOMEN_SERVICE_CATEGORIES,
  MEN_SERVICE_CATEGORIES,
  TIME_SLOTS,
  calculateDistanceKm,
  DEFAULT_USER_LOCATION
} from '../../data/mockData';
import {
  Search,
  Scissors,
  Home,
  SlidersHorizontal,
  RotateCcw,
  Map as MapIcon,
  Grid,
  Filter,
  Calendar,
  X
} from 'lucide-react';

interface GenderScopedSalonsViewProps {
  gender: 'women' | 'men';
  salons: Salon[];
  onSelectSalon: (salon: Salon) => void;
  onBookSalon: (salon: Salon) => void;
  onToggleCompare: (salon: Salon) => void;
  comparedSalonIds: string[];
  onOpenSimulator?: (salon: Salon) => void;
}

export const GenderScopedSalonsView: React.FC<GenderScopedSalonsViewProps> = ({
  gender,
  salons,
  onSelectSalon,
  onBookSalon,
  onToggleCompare,
  comparedSalonIds
}) => {
  const isWomen = gender === 'women';

  const [searchQuery, setSearchQuery] = useState('');
  const [city, setCity] = useState('همه شهرها');
  const [district, setDistrict] = useState('');
  const [category, setCategory] = useState('همه خدمات');
  const [priceLevel, setPriceLevel] = useState('all');
  const [serviceReception, setServiceReception] = useState<'all' | 'in_salon' | 'at_home'>('all');
  const [preferredDate, setPreferredDate] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [preferredTimeSlot, setPreferredTimeSlot] = useState('all');
  const [sortBy, setSortBy] = useState<'rating' | 'priceAsc' | 'priceDesc' | 'reviews' | 'distance'>('rating');
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const categories = isWomen ? WOMEN_SERVICE_CATEGORIES : MEN_SERVICE_CATEGORIES;

  const filteredSalons = useMemo(() => {
    return salons
      .filter((s) => {
        if (s.gender !== gender && s.gender !== 'both') return false;

        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const matchName = s.name.toLowerCase().includes(q);
          const matchOwner = s.ownerName.toLowerCase().includes(q);
          const matchDistrict = s.district.toLowerCase().includes(q);
          const matchService = s.services.some(srv => srv.name.toLowerCase().includes(q));
          if (!matchName && !matchOwner && !matchDistrict && !matchService) return false;
        }

        if (city !== 'همه شهرها' && s.city !== city) return false;

        if (district.trim() && !s.district.toLowerCase().includes(district.toLowerCase().trim())) {
          return false;
        }

        if (category !== 'همه خدمات') {
          const hasCategory = s.services.some(srv => srv.category === category);
          const hasFeatured = s.featuredServices.some(f => f.includes(category));
          if (!hasCategory && !hasFeatured) return false;
        }

        if (priceLevel !== 'all' && s.priceLevel !== priceLevel) return false;

        if (serviceReception === 'at_home' && !s.hasHomeService) {
          return false;
        }

        if (preferredTimeSlot !== 'all' && s.blockedSlots) {
          const isBlocked = s.blockedSlots.some(
            b => (preferredDate ? b.date === preferredDate : true) && b.timeSlot === preferredTimeSlot
          );
          if (isBlocked) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'distance') {
          const distA = calculateDistanceKm(DEFAULT_USER_LOCATION.lat, DEFAULT_USER_LOCATION.lng, a.latitude, a.longitude);
          const distB = calculateDistanceKm(DEFAULT_USER_LOCATION.lat, DEFAULT_USER_LOCATION.lng, b.latitude, b.longitude);
          return distA - distB;
        }
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'reviews') return b.reviewsCount - a.reviewsCount;
        if (sortBy === 'priceAsc') {
          const minA = Math.min(...a.services.map(s => s.price));
          const minB = Math.min(...b.services.map(s => s.price));
          return minA - minB;
        }
        if (sortBy === 'priceDesc') {
          const maxA = Math.max(...a.services.map(s => s.price));
          const maxB = Math.max(...b.services.map(s => s.price));
          return maxB - maxA;
        }
        return 0;
      });
  }, [salons, gender, searchQuery, city, district, category, priceLevel, serviceReception, preferredDate, preferredTimeSlot, sortBy]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setCity('همه شهرها');
    setDistrict('');
    setCategory('همه خدمات');
    setPriceLevel('all');
    setServiceReception('all');
    setPreferredDate('');
    setPreferredTimeSlot('all');
    setSortBy('rating');
  };

  const accentColor = isWomen ? '#B76E79' : '#2E3573';

  return (
    <div
      className={`min-h-screen py-8 pb-24 lg:pb-12 ${
        isWomen
          ? 'bg-gradient-to-b from-[#FFF9FA] via-[#FAF8FB] to-[#FFFFFF]'
          : 'bg-gradient-to-b from-[#F7F9FC] via-[#FAF8FB] to-[#FFFFFF]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        {/* Main Distinct Header Banner */}
        <div
          className={`rounded-3xl p-6 sm:p-10 shadow-sm border ${
            isWomen
              ? 'bg-gradient-to-l from-[#5B357A] via-[#8C4D65] to-[#B76E79] text-white border-[#F0D5DB]/40'
              : 'bg-gradient-to-l from-[#2E3573] via-[#3F3A8F] to-[#5572A8] text-white border-[#D3E0F2]/30'
          }`}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/15 text-[#F7E8CC] border border-white/25">
                <Scissors className="w-3.5 h-3.5" />
                <span>{isWomen ? 'بخش اختصاصی بانوان' : 'بخش تخصصی گرومینگ آقایان'}</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
                {isWomen ? 'جست‌وجوی آرایشگاه زنانه' : 'جست‌وجوی آرایشگاه مردانه'}
              </h1>
              <p className="text-xs sm:text-sm text-white/90 max-w-2xl leading-relaxed">
                {isWomen
                  ? 'آرایشگاه مناسب خود را پیدا کنید، نمونه‌کارها را ببینید، قیمت‌ها را مقایسه کنید و به‌راحتی نوبت بگیرید.'
                  : 'بهترین آرایشگاه متناسب با نیاز خود را پیدا کنید و خدمات، قیمت‌ها و نمونه‌کارها را مقایسه کنید.'}
              </p>
            </div>

            {/* View Mode Toggle: Grid vs Map */}
            <div className="flex items-center gap-1.5 self-start md:self-auto bg-white/15 backdrop-blur-md p-1.5 rounded-2xl border border-white/20">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                  viewMode === 'grid'
                    ? 'bg-white text-[#241C33] shadow-xs'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                <Grid className="w-4 h-4" />
                <span>نمای کارتی</span>
              </button>

              <button
                onClick={() => setViewMode('map')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                  viewMode === 'map'
                    ? 'bg-white text-[#241C33] shadow-xs'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                <MapIcon className="w-4 h-4" />
                <span>نمای نقشه و فاصله</span>
              </button>
            </div>
          </div>
        </div>

        {/* Quick Category Chips Strip */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => {
            const isSelected = category === cat;
            return (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap shrink-0 border cursor-pointer ${
                  isSelected
                    ? isWomen
                      ? 'bg-[#B76E79] text-white border-[#B76E79] shadow-xs'
                      : 'bg-[#2E3573] text-white border-[#2E3573] shadow-xs'
                    : 'bg-white text-[#4E4660] border-[#EAE4F2] hover:border-[#C7B7DE]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Layout: Sidebar Filters + Main Results */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 bg-white p-5 rounded-3xl border border-[#EAE4F2] shadow-xs space-y-5 sticky top-24">
            <div className="flex items-center justify-between border-b border-[#F2EEF8] pb-3">
              <div className="flex items-center gap-1.5 font-bold text-[#241C33] text-sm">
                <SlidersHorizontal className="w-4 h-4 text-[#C8A262]" />
                <span>فیلترهای پیشرفته</span>
              </div>
              <button
                onClick={handleResetFilters}
                className="text-[11px] font-medium text-[#645B75] hover:text-rose-600 flex items-center gap-1 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                پاکسازی
              </button>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-[#241C33]">نام سالن یا خدمت:</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="مثال: ماهور، بالیاژ، فید..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#FAF8FB] border border-[#E5DFF0] rounded-xl px-3 py-2 pl-8 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#5A3E8C]/20 focus:border-[#5A3E8C]"
                />
                <Search className="w-3.5 h-3.5 text-[#8E84A1] absolute left-2.5 top-2.5" />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-[#241C33]">شهر:</label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full bg-[#FAF8FB] border border-[#E5DFF0] rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none"
              >
                {IRAN_CITIES.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-[#241C33]">محدوده یا محله:</label>
              <input
                type="text"
                placeholder="مثال: صفائیه / سعادت‌آباد"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full bg-[#FAF8FB] border border-[#E5DFF0] rounded-xl px-3 py-2 text-xs"
              />
            </div>

            <div className="space-y-2 pt-2 border-t border-[#F2EEF8]">
              <label className="text-xs font-bold text-[#241C33] block">نحوه دریافت خدمت:</label>
              <div className="space-y-1.5 text-xs">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="reception"
                    checked={serviceReception === 'all'}
                    onChange={() => setServiceReception('all')}
                    style={{ accentColor }}
                  />
                  <span>همه (حضوری و در محل)</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="reception"
                    checked={serviceReception === 'in_salon'}
                    onChange={() => setServiceReception('in_salon')}
                    style={{ accentColor }}
                  />
                  <span>فقط مراجعه حضوری به آرایشگاه</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="reception"
                    checked={serviceReception === 'at_home'}
                    onChange={() => setServiceReception('at_home')}
                    style={{ accentColor }}
                  />
                  <span className="font-bold text-[#6E5120] flex items-center gap-1">
                    <Home className="w-3.5 h-3.5 text-[#9C7840]" />
                    فقط خدمات در محل مشتری (منزل)
                  </span>
                </label>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-[#F2EEF8]">
              <label className="text-xs font-bold text-[#241C33] block">روز و ساعت مورد نظر (شمسی):</label>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setShowDatePicker(prev => !prev)}
                  className="flex-1 bg-[#FAF8FB] border border-[#E5DFF0] rounded-xl px-3 py-2 text-xs font-semibold text-[#241C33] flex items-center justify-between cursor-pointer hover:border-[#C7B7DE]"
                >
                  <span className="tabular-nums">
                    {preferredDate ? formatJalaliDateShort(preferredDate) : 'انتخاب تاریخ شمسی'}
                  </span>
                  <Calendar className="w-3.5 h-3.5 text-[#645B75]" />
                </button>
                {preferredDate && (
                  <button
                    type="button"
                    onClick={() => setPreferredDate('')}
                    className="p-2 rounded-xl bg-[#FAF8FB] border border-[#E5DFF0] text-[#645B75] hover:text-rose-600 cursor-pointer"
                    title="پاک کردن تاریخ"
                    aria-label="پاک کردن تاریخ"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              {showDatePicker && (
                <JalaliDatePicker
                  value={preferredDate || getTodayLocalIso()}
                  onChange={(iso) => {
                    setPreferredDate(iso);
                    setShowDatePicker(false);
                  }}
                  gender={gender}
                  compact={true}
                  disablePast={true}
                />
              )}
              <select
                value={preferredTimeSlot}
                onChange={(e) => setPreferredTimeSlot(e.target.value)}
                className="w-full bg-[#FAF8FB] border border-[#E5DFF0] rounded-xl px-3 py-2 text-xs font-semibold"
              >
                <option value="all">همه سانس‌های روز</option>
                {TIME_SLOTS.map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1 pt-2 border-t border-[#F2EEF8]">
              <label className="text-xs font-bold text-[#241C33]">محدوده قیمت:</label>
              <select
                value={priceLevel}
                onChange={(e) => setPriceLevel(e.target.value)}
                className="w-full bg-[#FAF8FB] border border-[#E5DFF0] rounded-xl px-3 py-2 text-xs font-semibold"
              >
                <option value="all">همه رده‌های قیمتی</option>
                <option value="اقتصادی">اقتصادی (مناسب و به‌صرفه)</option>
                <option value="متوسط">متوسط (استاندارد)</option>
                <option value="لوکس">لوکس (VIP و برند)</option>
              </select>
            </div>
          </aside>

          {/* Results Main Area */}
          <main className="lg:col-span-9 space-y-5">
            {/* Sort & Count Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-[#EAE4F2] shadow-xs text-xs">
              <div className="flex items-center gap-2">
                <span className="font-bold text-[#241C33] tabular-nums">{filteredSalons.length}</span>
                <span className="text-[#645B75]">
                  {isWomen ? 'سالن زیبایی بانوان یافت شد' : 'آرایشگاه مردانه یافت شد'}
                </span>
                {serviceReception === 'at_home' && (
                  <span className="text-[#6E5120] font-bold bg-[#F7F1E5] px-2 py-0.5 rounded-md">
                    (با خدمات در محل)
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setMobileFilterOpen(true)}
                  className="lg:hidden px-3 py-1.5 rounded-xl bg-[#FAF8FB] border border-[#E5DFF0] text-xs font-bold text-[#472C70] flex items-center gap-1 cursor-pointer"
                >
                  <Filter className="w-3.5 h-3.5" />
                  <span>فیلتر</span>
                </button>
                <span className="text-[#645B75] hidden sm:inline">مرتب‌سازی بر اساس:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'rating' | 'priceAsc' | 'priceDesc' | 'reviews' | 'distance')}
                  className="bg-[#FAF8FB] border border-[#E5DFF0] rounded-xl px-3 py-1.5 text-xs font-bold text-[#472C70] focus:outline-none"
                >
                  <option value="rating">بالاترین امتیاز رضایت</option>
                  <option value="distance">نزدیک‌ترین آرایشگاه</option>
                  <option value="priceAsc">کمترین قیمت خدمات</option>
                  <option value="priceDesc">بیشترین قیمت خدمات</option>
                  <option value="reviews">بیشترین تعداد نظرات</option>
                </select>
              </div>
            </div>

            {viewMode === 'map' ? (
              <SalonMapView
                salons={filteredSalons}
                initialCity={city}
                initialDistrict={district}
                lockedGender={gender}
                cityOptions={IRAN_CITIES}
                onCityFilterChange={setCity}
                onResetParentFilters={handleResetFilters}
                onSelectSalon={onSelectSalon}
                onBookSalon={onBookSalon}
              />
            ) : filteredSalons.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredSalons.map((salon) => (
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
            ) : (
              <div className="text-center py-16 px-4 bg-white rounded-3xl border border-[#EAE4F2] space-y-4 shadow-xs">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#F3EEF9] text-[#472C70] flex items-center justify-center">
                  <Scissors className="w-7 h-7 text-[#C8A262]" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-[#241C33]">
                    هیچ آرایشگاهی با این مشخصات یافت نشد
                  </h3>
                  <p className="text-xs text-[#645B75] max-w-md mx-auto">
                    می‌توانید فیلترهای اعمال‌شده را تغییر دهید یا شهر دیگری را بررسی کنید.
                  </p>
                </div>
                <button
                  onClick={handleResetFilters}
                  className="px-4 py-2 bg-[#472C70] text-white rounded-xl text-xs font-bold hover:bg-[#5A3E8C] transition-colors cursor-pointer"
                >
                  پاکسازی فیلترها
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Filter Drawer Modal */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 bg-[#241C33]/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white w-full max-w-md max-h-[85vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl p-6 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-[#EAE4F2] pb-3">
              <h3 className="font-bold text-sm text-[#241C33]">فیلترهای پیشرفته</h3>
              <button onClick={() => setMobileFilterOpen(false)} className="p-1 rounded-lg text-[#645B75]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="font-bold text-[#241C33] block mb-1">نام سالن یا خدمت:</label>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#FAF8FB] border border-[#E5DFF0] rounded-xl px-3 py-2 text-xs"
                  placeholder="جستجو..."
                />
              </div>

              <div>
                <label className="font-bold text-[#241C33] block mb-1">شهر:</label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-[#FAF8FB] border border-[#E5DFF0] rounded-xl px-3 py-2 text-xs font-semibold"
                >
                  {IRAN_CITIES.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-bold text-[#241C33] block mb-1">محدوده قیمت:</label>
                <select
                  value={priceLevel}
                  onChange={(e) => setPriceLevel(e.target.value)}
                  className="w-full bg-[#FAF8FB] border border-[#E5DFF0] rounded-xl px-3 py-2 text-xs font-semibold"
                >
                  <option value="all">همه رده‌های قیمتی</option>
                  <option value="اقتصادی">اقتصادی</option>
                  <option value="متوسط">متوسط</option>
                  <option value="لوکس">لوکس</option>
                </select>
              </div>

              <label className="flex items-center gap-2 pt-1 font-bold text-[#6E5120]">
                <input
                  type="checkbox"
                  checked={serviceReception === 'at_home'}
                  onChange={(e) => setServiceReception(e.target.checked ? 'at_home' : 'all')}
                />
                <span>فقط خدمات در محل مشتری</span>
              </label>
            </div>

            <div className="flex items-center gap-2 pt-3 border-t border-[#EAE4F2]">
              <button
                onClick={() => setMobileFilterOpen(false)}
                className={`flex-1 py-2.5 text-white rounded-xl font-bold ${
                  isWomen ? 'bg-[#B76E79]' : 'bg-[#2E3573]'
                }`}
              >
                مشاهده نتایج ({filteredSalons.length})
              </button>
              <button
                onClick={handleResetFilters}
                className="py-2.5 px-3 bg-[#FAF8FB] border border-[#E5DFF0] text-[#4E4660] rounded-xl font-bold"
              >
                پاکسازی
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
