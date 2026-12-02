import React, { useState, useMemo } from 'react';
import { Salon } from '../../types';
import { SalonCard } from '../common/SalonCard';
import { SalonMapView } from '../common/SalonMapView';
import { IRAN_CITIES, SERVICE_CATEGORIES } from '../../data/mockData';
import {
  Search,
  Filter,
  Scissors,
  Home,
  X,
  SlidersHorizontal,
  RotateCcw,
  Map as MapIcon,
  Grid
} from 'lucide-react';

interface SearchViewProps {
  salons: Salon[];
  lockedGender?: 'women' | 'men';
  initialFilters?: {
    city?: string;
    gender?: 'all' | 'women' | 'men';
    category?: string;
    homeServiceOnly?: boolean;
  };
  onSelectSalon: (salon: Salon) => void;
  onBookSalon: (salon: Salon) => void;
  onToggleCompare: (salon: Salon) => void;
  comparedSalonIds: string[];
}

export const SearchView: React.FC<SearchViewProps> = ({
  salons,
  lockedGender,
  initialFilters,
  onSelectSalon,
  onBookSalon,
  onToggleCompare,
  comparedSalonIds
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [city, setCity] = useState(initialFilters?.city || 'همه شهرها');
  const [gender, setGender] = useState<'all' | 'women' | 'men'>(
    lockedGender || initialFilters?.gender || 'all'
  );
  const [category, setCategory] = useState(initialFilters?.category || 'همه خدمات');
  const [priceLevel, setPriceLevel] = useState<string>('all');
  const [homeServiceOnly, setHomeServiceOnly] = useState<boolean>(initialFilters?.homeServiceOnly || false);
  const [sortBy, setSortBy] = useState<'rating' | 'priceAsc' | 'priceDesc' | 'reviews'>('rating');
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const effectiveGender: 'all' | 'women' | 'men' = lockedGender || gender;

  const handleResetFilters = () => {
    setSearchQuery('');
    setCity('همه شهرها');
    setGender(lockedGender || 'all');
    setCategory('همه خدمات');
    setPriceLevel('all');
    setHomeServiceOnly(false);
    setSortBy('rating');
  };

  const filteredSalons = useMemo(() => {
    return salons
      .filter((salon) => {
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const matchName = salon.name.toLowerCase().includes(q);
          const matchDistrict = salon.district.toLowerCase().includes(q);
          const matchService = salon.services.some(s => s.name.toLowerCase().includes(q));
          if (!matchName && !matchDistrict && !matchService) return false;
        }

        if (city !== 'همه شهرها' && salon.city !== city) {
          return false;
        }

        if (effectiveGender !== 'all' && salon.gender !== effectiveGender && salon.gender !== 'both') {
          return false;
        }

        if (category !== 'همه خدمات') {
          const hasCategory = salon.services.some(s => s.category === category);
          const hasFeatured = salon.featuredServices.some(f => f.includes(category));
          if (!hasCategory && !hasFeatured) return false;
        }

        if (priceLevel !== 'all' && salon.priceLevel !== priceLevel) {
          return false;
        }

        if (homeServiceOnly && !salon.hasHomeService) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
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
  }, [salons, searchQuery, city, effectiveGender, category, priceLevel, homeServiceOnly, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 lg:pb-12 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EAE4F2] pb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#241C33] tracking-tight">
            جستجو و فیلتر آرایشگاه‌ها
          </h1>
          <p className="text-xs sm:text-sm text-[#645B75] mt-1">
            پیدا کردن بهترین مراکز زیبایی و پیرایش در شهرهای مختلف ایران با امکان مقایسه و رزرو
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-1 p-1 bg-white border border-[#E5DFF0] rounded-xl shadow-xs">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-[#472C70] text-white'
                  : 'text-[#645B75] hover:text-[#241C33]'
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              <span>کارت‌ها</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('map')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer ${
                viewMode === 'map'
                  ? 'bg-[#472C70] text-white'
                  : 'text-[#645B75] hover:text-[#241C33]'
              }`}
            >
              <MapIcon className="w-3.5 h-3.5" />
              <span>نقشه</span>
            </button>
          </div>

          <button
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden px-3 py-2 rounded-xl bg-white border border-[#E5DFF0] text-xs font-semibold text-[#472C70] flex items-center gap-1.5 shadow-xs cursor-pointer"
          >
            <Filter className="w-4 h-4 text-[#C8A262]" />
            <span>فیلترها</span>
          </button>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-[#645B75] hidden sm:inline">مرتب‌سازی:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'rating' | 'priceAsc' | 'priceDesc' | 'reviews')}
              className="bg-white border border-[#E5DFF0] rounded-xl px-3 py-2 text-xs font-semibold text-[#241C33] shadow-xs focus:outline-none"
            >
              <option value="rating">بالاترین امتیاز</option>
              <option value="reviews">بیشترین نظر</option>
              <option value="priceAsc">کمترین قیمت</option>
              <option value="priceDesc">بیشترین قیمت</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Desktop Filter Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 bg-white p-5 rounded-3xl border border-[#EAE4F2] shadow-xs space-y-6 sticky top-24">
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

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#241C33]">نام آرایشگاه یا خدمت</label>
            <div className="relative">
              <input
                type="text"
                placeholder="مثلاً: ماهور، بالیاژ، فید..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#FAF8FB] border border-[#E5DFF0] rounded-xl px-3 py-2 pl-8 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#5A3E8C]/20 focus:border-[#5A3E8C]"
              />
              <Search className="w-3.5 h-3.5 text-[#8E84A1] absolute left-2.5 top-2.5" />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#241C33]">شهر</label>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full bg-[#FAF8FB] border border-[#E5DFF0] rounded-xl px-3 py-2 text-xs font-medium focus:outline-none"
            >
              {IRAN_CITIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#241C33]">جنسیت خدمات</label>
            {lockedGender ? (
              <div
                className={`px-3 py-2 rounded-xl text-xs font-bold border ${
                  lockedGender === 'women'
                    ? 'bg-[#F9EBEE] text-[#7A437A] border-[#F0D5DB]'
                    : 'bg-[#EAF0F9] text-[#2E3573] border-[#D3E0F2]'
                }`}
              >
                {lockedGender === 'women' ? 'فقط سالن‌های بانوان' : 'فقط سالن‌های آقایان'}
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-1 p-1 bg-[#F4F0F8] rounded-xl">
                <button
                  type="button"
                  onClick={() => setGender('all')}
                  className={`py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                    gender === 'all' ? 'bg-white text-[#241C33] shadow-xs font-bold' : 'text-[#645B75]'
                  }`}
                >
                  همه
                </button>
                <button
                  type="button"
                  onClick={() => setGender('women')}
                  className={`py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                    gender === 'women' ? 'bg-[#F9EBEE] text-[#7A437A] shadow-xs font-bold' : 'text-[#645B75]'
                  }`}
                >
                  بانوان
                </button>
                <button
                  type="button"
                  onClick={() => setGender('men')}
                  className={`py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                    gender === 'men' ? 'bg-[#EAF0F9] text-[#2E3573] shadow-xs font-bold' : 'text-[#645B75]'
                  }`}
                >
                  آقایان
                </button>
              </div>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#241C33]">نوع خدمت تخصصی</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-[#FAF8FB] border border-[#E5DFF0] rounded-xl px-3 py-2 text-xs font-medium focus:outline-none"
            >
              {SERVICE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#241C33]">رده قیمتی</label>
            <select
              value={priceLevel}
              onChange={(e) => setPriceLevel(e.target.value)}
              className="w-full bg-[#FAF8FB] border border-[#E5DFF0] rounded-xl px-3 py-2 text-xs font-medium focus:outline-none"
            >
              <option value="all">همه رده‌های قیمتی</option>
              <option value="اقتصادی">اقتصادی (مناسب و به‌صرفه)</option>
              <option value="متوسط">متوسط (تعرفه استاندارد)</option>
              <option value="لوکس">لوکس (VIP و برند)</option>
            </select>
          </div>

          <div className="pt-2 border-t border-[#F2EEF8]">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={homeServiceOnly}
                onChange={(e) => setHomeServiceOnly(e.target.checked)}
                className="w-4 h-4 rounded border-[#C7BDD5]"
              />
              <span className="text-xs font-bold text-[#241C33] flex items-center gap-1">
                <Home className="w-3.5 h-3.5 text-[#9C7840]" />
                فقط دارای خدمات در محل
              </span>
            </label>
          </div>
        </aside>

        {/* Results */}
        <main className="lg:col-span-9 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#645B75] bg-white p-3.5 rounded-2xl border border-[#EAE4F2]">
            <div>
              <span>نمایش </span>
              <strong className="text-[#241C33] tabular-nums">{filteredSalons.length}</strong>
              <span> آرایشگاه یافت‌شده</span>
              {city !== 'همه شهرها' && <span className="text-[#472C70] font-semibold"> در شهر {city}</span>}
              {effectiveGender !== 'all' && <span className="text-[#472C70] font-semibold"> ({effectiveGender === 'women' ? 'بانوان' : 'آقایان'})</span>}
              {homeServiceOnly && <span className="text-[#6E5120] font-semibold"> (با خدمات در محل)</span>}
            </div>

            {(city !== 'همه شهرها' || (!lockedGender && gender !== 'all') || category !== 'همه خدمات' || priceLevel !== 'all' || homeServiceOnly || searchQuery) && (
              <button
                onClick={handleResetFilters}
                className="text-[11px] text-[#472C70] font-bold hover:underline cursor-pointer"
              >
                حذف همه فیلترها
              </button>
            )}
          </div>

          {viewMode === 'map' ? (
            <SalonMapView
              salons={filteredSalons}
              initialCity={city}
              initialGender={effectiveGender}
              lockedGender={lockedGender}
              cityOptions={IRAN_CITIES}
              onCityFilterChange={setCity}
              onGenderFilterChange={lockedGender ? undefined : setGender}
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
            <div className="text-center py-16 px-4 bg-white rounded-3xl border border-[#EAE4F2] space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#F3EEF9] text-[#472C70] flex items-center justify-center">
                <Scissors className="w-7 h-7 text-[#C8A262]" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-[#241C33]">
                  هیچ آرایشگاهی با این مشخصات یافت نشد
                </h3>
                <p className="text-xs text-[#645B75] max-w-md mx-auto">
                  پیشنهاد می‌کنیم فیلترهای اعمال‌شده (شهر، نوع خدمت یا قیمت) را تغییر دهید یا واژه جستجو را ساده‌تر کنید.
                </p>
              </div>
              <button
                onClick={handleResetFilters}
                className="px-4 py-2 bg-[#472C70] text-white rounded-xl text-xs font-semibold hover:bg-[#5A3E8C] transition-colors cursor-pointer"
              >
                بازنشانی تمام فیلترها
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Mobile Filters Modal */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 bg-[#241C33]/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white w-full max-w-md max-h-[85vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-[#EAE4F2] pb-3">
              <h3 className="font-bold text-sm text-[#241C33]">فیلترهای جستجو</h3>
              <button onClick={() => setMobileFilterOpen(false)} className="p-1 rounded-lg text-[#645B75]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-[#241C33] mb-1">نام آرایشگاه یا خدمت</label>
                <input
                  type="text"
                  placeholder="جستجو..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#FAF8FB] border border-[#E5DFF0] rounded-xl px-3 py-2 text-xs"
                />
              </div>

              <div>
                <label className="block font-bold text-[#241C33] mb-1">شهر</label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-[#FAF8FB] border border-[#E5DFF0] rounded-xl px-3 py-2 text-xs"
                >
                  {IRAN_CITIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-[#241C33] mb-1">جنسیت</label>
                {lockedGender ? (
                  <div
                    className={`px-3 py-2 rounded-xl text-xs font-bold border ${
                      lockedGender === 'women'
                        ? 'bg-[#F9EBEE] text-[#7A437A] border-[#F0D5DB]'
                        : 'bg-[#EAF0F9] text-[#2E3573] border-[#D3E0F2]'
                    }`}
                  >
                    {lockedGender === 'women' ? 'فقط سالن‌های بانوان' : 'فقط سالن‌های آقایان'}
                  </div>
                ) : (
                  <div className="grid grid-cols-3 gap-1 p-1 bg-[#F4F0F8] rounded-xl">
                    <button
                      onClick={() => setGender('all')}
                      className={`py-1.5 rounded-lg ${gender === 'all' ? 'bg-white font-bold' : ''}`}
                    >
                      همه
                    </button>
                    <button
                      onClick={() => setGender('women')}
                      className={`py-1.5 rounded-lg ${gender === 'women' ? 'bg-[#F9EBEE] font-bold text-[#7A437A]' : ''}`}
                    >
                      بانوان
                    </button>
                    <button
                      onClick={() => setGender('men')}
                      className={`py-1.5 rounded-lg ${gender === 'men' ? 'bg-[#EAF0F9] font-bold text-[#2E3573]' : ''}`}
                    >
                      آقایان
                    </button>
                  </div>
                )}
              </div>

              <div>
                <label className="block font-bold text-[#241C33] mb-1">دسته خدمت</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-[#FAF8FB] border border-[#E5DFF0] rounded-xl px-3 py-2 text-xs"
                >
                  {SERVICE_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="flex items-center gap-2 cursor-pointer pt-2">
                  <input
                    type="checkbox"
                    checked={homeServiceOnly}
                    onChange={(e) => setHomeServiceOnly(e.target.checked)}
                    className="w-4 h-4 rounded"
                  />
                  <span className="font-bold text-[#241C33]">فقط دارای خدمات در محل</span>
                </label>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2 border-t border-[#EAE4F2]">
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="flex-1 py-2.5 bg-[#472C70] text-white rounded-xl text-xs font-bold"
              >
                مشاهده نتایج ({filteredSalons.length})
              </button>
              <button
                onClick={handleResetFilters}
                className="py-2.5 px-3 bg-[#FAF8FB] border border-[#E5DFF0] text-[#4E4660] rounded-xl text-xs font-medium"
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
