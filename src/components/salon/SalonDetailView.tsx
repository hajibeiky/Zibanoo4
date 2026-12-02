import React, { useState } from 'react';
import { Salon, ServiceItem, PortfolioItem } from '../../types';
import { resolveSalonImage } from '../../assets/imageRegistry';
import {
  Star,
  MapPin,
  Phone,
  Clock,
  Home,
  ArrowLeftRight,
  Calendar,
  ArrowRight,
  Sparkles,
  Award,
  Plus,
  UserCheck
} from 'lucide-react';

interface SalonDetailViewProps {
  salon: Salon;
  onBack: () => void;
  onBook: (salon: Salon, preselectedService?: ServiceItem) => void;
  onToggleCompare: (salon: Salon) => void;
  isCompared: boolean;
  onOpenSimulator?: (portfolioItem?: PortfolioItem) => void;
}

export const SalonDetailView: React.FC<SalonDetailViewProps> = ({
  salon,
  onBack,
  onBook,
  onToggleCompare,
  isCompared,
  onOpenSimulator
}) => {
  const [activeTab, setActiveTab] = useState<'services' | 'portfolio' | 'home-service' | 'reviews'>('services');
  const [selectedGalleryIdx, setSelectedGalleryIdx] = useState(0);

  const isMen = salon.gender === 'men';
  const gallery = salon.galleryImages.length > 0 ? salon.galleryImages : [salon.imageUrl];
  const genderLabel = salon.gender === 'women' ? 'سالن زیبایی بانوان' : salon.gender === 'men' ? 'پیرایش و گرومینگ آقایان' : 'خدمات بانوان و آقایان';

  const primaryBg = isMen ? 'bg-[#2E3573] hover:bg-[#3F3A8F]' : 'bg-[#5B357A] hover:bg-[#472C70]';
  const accentText = isMen ? 'text-[#2E3573]' : 'text-[#7A437A]';
  const activeTabClass = isMen ? 'border-[#2E3573] text-[#2E3573]' : 'border-[#B76E79] text-[#5B357A]';
  const softTint = isMen ? 'bg-[#EAF0F9] text-[#2E3573]' : 'bg-[#F9EBEE] text-[#7A437A]';

  return (
    <div className={`min-h-screen pb-24 lg:pb-12 ${isMen ? 'bg-[#F7F9FC]' : 'bg-[#FFF9FA]'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Back button & Compare */}
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-bold text-[#472C70] hover:bg-[#F3EEF9] bg-white border border-[#EAE4F2] px-3.5 py-2 rounded-xl transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
            <span>بازگشت به فهرست آرایشگاه‌ها</span>
          </button>

          <button
            onClick={() => onToggleCompare(salon)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors flex items-center gap-1.5 cursor-pointer ${
              isCompared
                ? 'bg-[#F3EEF9] border-[#472C70] text-[#472C70] font-bold'
                : 'border-[#EAE4F2] hover:border-[#C7B7DE] text-[#4E4660] bg-white'
            }`}
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            <span>{isCompared ? 'در لیست مقایسه' : 'افزودن به مقایسه'}</span>
          </button>
        </div>

        {/* Main Hero Sheet */}
        <div className="bg-white rounded-3xl border border-[#EAE4F2] overflow-hidden shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 sm:p-8">
            {/* Gallery side */}
            <div className="lg:col-span-6 space-y-3">
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#F4F0F8]">
                <img
                  src={resolveSalonImage(gallery[selectedGalleryIdx] || salon.imageUrl, salon.gender)}
                  alt={salon.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-xs text-xs font-bold px-3 py-1 rounded-xl text-[#241C33] shadow-xs">
                  {genderLabel}
                </div>
              </div>

              {gallery.length > 1 && (
                <div className="flex gap-2">
                  {gallery.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedGalleryIdx(idx)}
                      className={`relative w-20 aspect-[16/10] rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                        selectedGalleryIdx === idx
                          ? isMen
                            ? 'border-[#2E3573]'
                            : 'border-[#B76E79]'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={resolveSalonImage(img, salon.gender)} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Salon Info Summary */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6 text-right">
              <div className="space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="text-xs font-semibold text-[#6E5120] bg-[#F7F1E5] px-3 py-1 rounded-lg border border-[#E5D7BC]">
                    رده قیمتی: {salon.priceLevel} ({salon.priceRangeText})
                  </span>
                  <div className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold ${softTint}`}>
                    <Star className="w-3.5 h-3.5 fill-[#C8A262] text-[#C8A262]" />
                    <span className="tabular-nums">{salon.rating}</span>
                    <span className="opacity-70 font-normal">({salon.reviewsCount} نظر نمونه)</span>
                  </div>
                </div>

                <div>
                  <h1 className="text-2xl sm:text-3xl font-black text-[#241C33] tracking-tight">
                    {salon.name}
                  </h1>
                  {salon.slogan && (
                    <span className={`text-xs font-bold block mt-1 ${accentText}`}>
                      «{salon.slogan}»
                    </span>
                  )}
                  <p className="text-xs sm:text-sm text-[#564D68] mt-2 leading-relaxed">
                    {salon.description}
                  </p>
                </div>

                {/* 3-Item Visual Highlight Strip (inspired by Women's & Men's reference cards) */}
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="p-3 rounded-2xl bg-[#FAF8FB] border border-[#EAE4F2] text-center space-y-1">
                    <Clock className={`w-4 h-4 mx-auto ${accentText}`} />
                    <span className="block text-[11px] font-bold text-[#241C33] tabular-nums">
                      ~{salon.services[0]?.durationMinutes || 45} دقیقه
                    </span>
                    <span className="block text-[10px] text-[#645B75]">میانگین زمان</span>
                  </div>
                  <div className="p-3 rounded-2xl bg-[#FAF8FB] border border-[#EAE4F2] text-center space-y-1">
                    <UserCheck className={`w-4 h-4 mx-auto ${accentText}`} />
                    <span className="block text-[11px] font-bold text-[#241C33] truncate">
                      {salon.ownerName}
                    </span>
                    <span className="block text-[10px] text-[#645B75]">تیم متخصص</span>
                  </div>
                  <div className="p-3 rounded-2xl bg-[#FAF8FB] border border-[#EAE4F2] text-center space-y-1">
                    <Award className="w-4 h-4 mx-auto text-[#C8A262]" />
                    <span className="block text-[11px] font-bold text-[#241C33]">
                      {salon.hasHomeService ? 'حضوری + محل' : 'مراجعه حضوری'}
                    </span>
                    <span className="block text-[10px] text-[#645B75]">کیفیت تضمین‌شده</span>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-[#4E4660] pt-1">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#C8A262] shrink-0" />
                    <span>{salon.address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className={`w-4 h-4 shrink-0 ${accentText}`} />
                    <span>{salon.workingHours}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#5A3E8C] shrink-0" />
                    <span className="tabular-nums dir-ltr text-right">{salon.phone}</span>
                  </div>
                </div>

                {salon.hasHomeService && (
                  <div className="p-3 rounded-2xl bg-[#F7F1E5]/80 border border-[#E5D7BC] text-xs text-[#6E5120] flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold flex items-center gap-1.5">
                      <Home className="w-4 h-4 text-[#9C7840]" />
                      ارائه خدمات در منزل مشتری فعال است
                    </span>
                    <span className="text-[11px] bg-white px-2.5 py-0.5 rounded-lg font-bold text-[#6E5120]">
                      هزینه ایاب‌وذهاب: {salon.homeServiceFee.toLocaleString('fa-IR')} تومان
                    </span>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-[#F2EEF8] flex items-center gap-3">
                <button
                  onClick={() => onBook(salon)}
                  className={`flex-1 py-3 px-4 ${primaryBg} text-white rounded-2xl text-sm font-bold shadow-sm transition-colors flex items-center justify-center gap-2 cursor-pointer`}
                >
                  <Calendar className="w-4 h-4 text-[#E7D8B9]" />
                  <span>درخواست رزرو آنلاین نوبت</span>
                </button>
              </div>
            </div>
          </div>

          {/* Clean Underline Tab Navigation */}
          <div className="border-t border-[#EAE4F2] px-6 bg-[#FAF8FB] flex items-center gap-3 overflow-x-auto">
            <button
              onClick={() => setActiveTab('services')}
              className={`py-3.5 px-3 text-xs font-bold border-b-2 transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'services' ? activeTabClass : 'border-transparent text-[#645B75] hover:text-[#241C33]'
              }`}
            >
              لیست خدمات و شفافیت قیمت ({salon.services.length})
            </button>

            <button
              onClick={() => setActiveTab('portfolio')}
              className={`py-3.5 px-3 text-xs font-bold border-b-2 transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'portfolio' ? activeTabClass : 'border-transparent text-[#645B75] hover:text-[#241C33]'
              }`}
            >
              نمونه‌کارهای دسته‌بندی‌شده ({salon.portfolio.length})
            </button>

            <button
              onClick={() => setActiveTab('home-service')}
              className={`py-3.5 px-3 text-xs font-bold border-b-2 transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'home-service' ? activeTabClass : 'border-transparent text-[#645B75] hover:text-[#241C33]'
              }`}
            >
              خدمات در محل (منزل)
            </button>

            <button
              onClick={() => setActiveTab('reviews')}
              className={`py-3.5 px-3 text-xs font-bold border-b-2 transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'reviews' ? activeTabClass : 'border-transparent text-[#645B75] hover:text-[#241C33]'
              }`}
            >
              نظرات و ارزیابی آزمایشی ({salon.reviews.length})
            </button>
          </div>
        </div>

        {/* Tab Contents */}
        <div className="space-y-6">
          {activeTab === 'services' && (
            <div className="bg-white rounded-3xl border border-[#EAE4F2] p-6 space-y-4 shadow-xs">
              <div className="border-b border-[#F2EEF8] pb-3">
                <h3 className="font-bold text-base text-[#241C33]">تعرفه شفاف خدمات سالن</h3>
                <p className="text-xs text-[#645B75]">قیمت‌های ثبت‌شده در زیبانو قطعی بوده و نیاز به استعلام تلفنی ندارند.</p>
              </div>

              <div className="divide-y divide-[#F2EEF8]">
                {salon.services.map((srv) => (
                  <div key={srv.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-sm text-[#241C33]">{srv.name}</span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-md font-semibold ${softTint}`}>
                          {srv.category}
                        </span>
                        {srv.homeServiceAvailable && (
                          <span className="text-[10px] px-2 py-0.5 rounded-md bg-[#F7F1E5] text-[#6E5120] font-semibold flex items-center gap-1">
                            <Home className="w-2.5 h-2.5" />
                            امکان ارائه در منزل
                          </span>
                        )}
                      </div>
                      {srv.description && (
                        <p className="text-xs text-[#645B75]">{srv.description}</p>
                      )}
                      <span className="text-[11px] text-[#8E84A1] block tabular-nums">
                        مدت تقریبی: {srv.durationMinutes} دقیقه
                      </span>
                    </div>

                    <div className="flex items-center gap-3 self-end sm:self-center">
                      <span className="text-sm font-black text-[#241C33] tabular-nums">
                        {srv.priceFormatted}
                      </span>
                      <button
                        onClick={() => onBook(salon, srv)}
                        className={`py-2 px-3.5 ${primaryBg} text-white text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer`}
                      >
                        <Plus className="w-3.5 h-3.5 text-[#E7D8B9]" />
                        <span>رزرو این خدمت</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'portfolio' && (
            <div className="bg-white rounded-3xl border border-[#EAE4F2] p-6 space-y-6 shadow-xs">
              <div>
                <h3 className="font-bold text-base text-[#241C33]">نمونه‌کارهای دسته‌بندی‌شده</h3>
                <p className="text-xs text-[#645B75]">
                  مشاهده نمونه‌کارها به تفکیک خدمت تخصصی سالن جهت کاهش ریسک انتخاب
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {salon.portfolio.map((item) => (
                  <div key={item.id} className="rounded-2xl border border-[#EAE4F2] overflow-hidden bg-[#FAF8FB] flex flex-col">
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#F3EEF9]">
                      <img
                        src={resolveSalonImage(item.imageUrl, salon.gender)}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                      {item.isSample !== false && (
                        <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-lg bg-[#241C33]/75 backdrop-blur-xs text-white text-[10px] font-semibold border border-white/15">
                          نمونه‌کار نمایشی
                        </span>
                      )}
                    </div>
                    <div className="p-4 space-y-2 flex-1 flex flex-col justify-between bg-white">
                      <div className="space-y-1">
                        <span className={`text-[11px] font-bold ${accentText}`}>
                          {item.category}
                        </span>
                        <h4 className="font-bold text-sm text-[#241C33]">{item.title}</h4>
                        <p className="text-xs text-[#645B75] leading-relaxed">{item.description}</p>
                      </div>

                      {onOpenSimulator && (
                        <button
                          onClick={() => onOpenSimulator(item)}
                          className="mt-3 w-full py-2 px-3 rounded-xl bg-[#F3EEF9] hover:bg-[#EAE1F5] text-[#472C70] text-xs font-bold transition-colors flex items-center justify-center gap-1.5 border border-[#D8CCEC] cursor-pointer"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-[#C8A262]" />
                          <span>تست این مدل در شبیه‌ساز چهره</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'home-service' && (
            <div className="bg-white rounded-3xl border border-[#EAE4F2] p-6 space-y-6 shadow-xs">
              <div className="space-y-1">
                <h3 className="font-bold text-base text-[#241C33]">قوانین و شرایط دریافت خدمت در محل</h3>
                <p className="text-xs text-[#645B75]">ویژه سالمندان، مادران باردار، مصدومان و مشتریان پرمشغله</p>
              </div>

              {salon.hasHomeService ? (
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-[#F7F1E5]/70 border border-[#E5D7BC] text-xs text-[#6E5120] space-y-2">
                    <div className="font-bold text-sm flex items-center gap-1.5">
                      <Home className="w-4 h-4 text-[#9C7840]" />
                      <span>آرایشگاه «{salon.name}» امکان اعزام آرایشگر به محل شما را دارد.</span>
                    </div>
                    <p className="leading-relaxed">
                      تمامی ابزارها پیش از اعزام استریل شده و پک بهداشتی یکبارمصرف استفاده می‌شود. هزینه ایاب‌وذهاب در محدوده شهر مبلغ ثابت {salon.homeServiceFee.toLocaleString('fa-IR')} تومان است که به مبلغ خدمت افزوده می‌شود.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="p-3.5 rounded-2xl border border-[#EAE4F2] bg-[#FAF8FB] space-y-1">
                      <span className="font-bold text-[#241C33]">خدمات قابل ارائه در منزل:</span>
                      <ul className="list-disc list-inside text-[#564D68] space-y-1 pt-1">
                        {salon.services.filter(s => s.homeServiceAvailable).map(s => (
                          <li key={s.id}>{s.name} ({s.priceFormatted})</li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-3.5 rounded-2xl border border-[#EAE4F2] bg-[#FAF8FB] space-y-2">
                      <span className="font-bold text-[#241C33]">نکات بهداشتی و ایمنی:</span>
                      <p className="text-[#564D68] leading-relaxed">
                        لطفاً فضای مناسب با نور کافی و پریز برق در نظر بگیرید. آرایشگر همراه با زیرانداز یکبارمصرف و روپوش بهداشتی مراجعه خواهد کرد.
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => onBook(salon)}
                    className={`py-2.5 px-5 ${primaryBg} text-white font-bold rounded-xl text-xs transition-colors flex items-center gap-1.5 cursor-pointer`}
                  >
                    <Home className="w-4 h-4 text-[#E7D8B9]" />
                    درخواست رزرو اینترنتی خدمت در منزل
                  </button>
                </div>
              ) : (
                <div className="p-6 text-center text-xs text-[#645B75] bg-[#FAF8FB] rounded-2xl">
                  این آرایشگاه در حال حاضر خدمات اعزام به منزل ارائه نمی‌دهد و کلیه خدمات به صورت مراجعه حضوری به سالن انجام می‌شود.
                </div>
              )}
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="bg-white rounded-3xl border border-[#EAE4F2] p-6 space-y-6 shadow-xs">
              <div className="flex items-center justify-between border-b border-[#F2EEF8] pb-3">
                <div>
                  <h3 className="font-bold text-base text-[#241C33]">نظرات و تجربیات آزمایشی کاربران</h3>
                  <p className="text-xs text-[#645B75]">نظرات نمونه جهت اعتبارسنجی فرآیند بازخورد در فاز دانشگاهی</p>
                </div>
                <div className="flex items-center gap-1 text-xs font-bold text-[#472C70]">
                  <Star className="w-4 h-4 fill-[#C8A262] text-[#C8A262]" />
                  <span className="tabular-nums">{salon.rating} از ۵</span>
                </div>
              </div>

              <div className="space-y-4">
                {salon.reviews.map((rev) => (
                  <div key={rev.id} className="p-4 rounded-2xl border border-[#EAE4F2] bg-[#FAF8FB] space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-[#241C33]">{rev.userName}</span>
                        <span className="text-[11px] text-[#645B75]">· {rev.serviceName}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-[#C8A262] text-[#C8A262]" />
                        <span className="font-bold tabular-nums text-[#241C33]">{rev.rating}</span>
                      </div>
                    </div>
                    <p className="text-xs text-[#564D68] leading-relaxed">{rev.comment}</p>
                    <span className="text-[10px] text-[#8E84A1] block tabular-nums">{rev.date}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
