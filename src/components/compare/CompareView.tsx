import React, { useState } from 'react';
import { Salon } from '../../types';
import { resolveSalonImage } from '../../assets/imageRegistry';
import {
  ArrowLeftRight,
  Trash2,
  Plus,
  Check,
  X,
  Star,
  MapPin,
  Calendar,
  Car,
  Footprints,
  Clock,
  ZoomIn
} from 'lucide-react';
import { calculateDistanceKm, estimateTravelTimes, DEFAULT_USER_LOCATION } from '../../data/mockData';

interface CompareViewProps {
  comparedSalons: Salon[];
  onRemoveSalon: (salonId: string) => void;
  onClearAll: () => void;
  onBook: (salon: Salon) => void;
  onGoToSearch: () => void;
  onViewSalon: (salon: Salon) => void;
}

export const CompareView: React.FC<CompareViewProps> = ({
  comparedSalons,
  onRemoveSalon,
  onClearAll,
  onBook,
  onGoToSearch,
  onViewSalon
}) => {
  const [enlargedImage, setEnlargedImage] = useState<{ url: string; title: string; salonName: string; gender: Salon['gender'] } | null>(null);

  if (comparedSalons.length < 2) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-[#F3EEF9] border border-[#D8CCEC] text-[#472C70] flex items-center justify-center shadow-xs">
          <ArrowLeftRight className="w-10 h-10 text-[#C8A262]" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black text-[#241C33]">
            چند آرایشگاه، یک انتخاب هوشمندانه
          </h2>
          <p className="text-xs sm:text-sm text-[#645B75] max-w-lg mx-auto leading-relaxed">
            آرایشگاه‌های موردنظرت را کنار هم قرار بده و قیمت خدمات، نمونه‌کارها، امکانات و فاصله آن‌ها را بررسی کن تا انتخاب مناسب‌تری داشته باشی.
          </p>
        </div>

        {comparedSalons.length === 1 ? (
          <div className="p-4 max-w-sm mx-auto bg-white rounded-2xl border border-[#EAE4F2] text-xs flex items-center justify-between shadow-xs">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#C8A262]" />
              <span className="font-bold text-[#241C33]">{comparedSalons[0].name}</span>
            </div>
            <button
              onClick={() => onRemoveSalon(comparedSalons[0].id)}
              className="text-rose-600 hover:underline font-semibold cursor-pointer"
            >
              حذف
            </button>
          </div>
        ) : (
          <div className="p-4 max-w-md mx-auto bg-[#F7F1E5] rounded-2xl border border-[#E5D7BC] text-xs text-[#6E5120] text-right leading-relaxed">
            <strong>راهنمای مقایسه:</strong> برای شروع مقایسه، وارد صفحه جستجو یا آرایشگاه‌ها شوید و روی آیکون <strong>مقایسه (⇆)</strong> روی کارت حداقل ۲ سالن کلیک نمایید.
          </div>
        )}

        <div>
          <button
            onClick={onGoToSearch}
            className="px-6 py-3 bg-[#472C70] hover:bg-[#5A3E8C] text-white text-xs sm:text-sm font-bold rounded-xl transition-all shadow-sm inline-flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4 text-[#E7D8B9]" />
            <span>شروع مقایسه آرایشگاه‌ها</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 lg:pb-12 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EAE4F2] pb-5">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6E5120] bg-[#F7F1E5] px-2.5 py-1 rounded-md border border-[#E5D7BC] mb-1">
            <ArrowLeftRight className="w-3.5 h-3.5" />
            <span>چند آرایشگاه، یک انتخاب هوشمندانه ({comparedSalons.length} سالن)</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#241C33] tracking-tight">
            جدول مقایسه تطبیقی آرایشگاه‌ها
          </h1>
          <p className="text-xs sm:text-sm text-[#645B75] mt-1">
            آرایشگاه‌های موردنظرت را کنار هم قرار بده و قیمت خدمات، نمونه‌کارها، امکانات و فاصله آن‌ها را بررسی کن تا انتخاب مناسب‌تری داشته باشی.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {comparedSalons.length < 3 && (
            <button
              onClick={onGoToSearch}
              className="px-3.5 py-2 rounded-xl bg-white border border-[#EAE4F2] text-xs font-semibold text-[#472C70] hover:border-[#5A3E8C] flex items-center gap-1.5 shadow-xs cursor-pointer"
            >
              <Plus className="w-4 h-4 text-[#C8A262]" />
              <span>جایگزینی یا افزودن آرایشگاه سوم</span>
            </button>
          )}
          <button
            onClick={onClearAll}
            className="px-3.5 py-2 rounded-xl bg-rose-50 text-rose-700 hover:bg-rose-100 text-xs font-medium transition-colors flex items-center gap-1 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>پاک کردن لیست</span>
          </button>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="overflow-x-auto bg-white rounded-3xl border border-[#EAE4F2] shadow-sm">
        <table className="w-full text-right text-xs">
          <thead>
            <tr className="border-b border-[#EAE4F2] bg-[#FAF8FB]">
              <th className="p-4 sm:p-5 font-extrabold text-[#645B75] w-48 text-right">معیار مقایسه</th>
              {comparedSalons.map((salon) => (
                <th key={salon.id} className="p-4 sm:p-5 min-w-[260px] text-right font-normal">
                  <div className="space-y-3">
                    <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#F3EEF9] border border-[#EAE4F2]">
                      <img
                        src={resolveSalonImage(salon.imageUrl, salon.gender)}
                        alt={salon.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <button
                        onClick={() => onRemoveSalon(salon.id)}
                        className="absolute top-2 left-2 p-1.5 rounded-xl bg-white/90 hover:bg-white text-[#241C33] shadow-xs transition-colors cursor-pointer"
                        title="حذف از مقایسه"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div>
                      <h3
                        onClick={() => onViewSalon(salon)}
                        className="font-black text-base text-[#241C33] hover:text-[#472C70] cursor-pointer"
                      >
                        {salon.name}
                      </h3>
                      <div className="flex items-center gap-1 text-[11px] text-[#645B75] mt-0.5">
                        <MapPin className="w-3 h-3 text-[#C8A262]" />
                        <span>{salon.city}، {salon.district}</span>
                      </div>
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-[#F2EEF8]">
            <tr>
              <td className="p-4 sm:p-5 font-bold text-[#241C33] bg-[#FAF8FB]/60">نام آرایشگر / مسئول</td>
              {comparedSalons.map((s) => (
                <td key={s.id} className="p-4 sm:p-5">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full overflow-hidden bg-[#F3EEF9] border border-[#EAE4F2]">
                      <img src={resolveSalonImage(s.ownerAvatar || s.imageUrl, s.gender)} alt="" className="w-full h-full object-cover" />
                    </div>
                    <span className="font-bold text-[#241C33]">{s.ownerName}</span>
                  </div>
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 sm:p-5 font-bold text-[#241C33] bg-[#FAF8FB]/60">قیمت خدمت و رده تعرفه</td>
              {comparedSalons.map((s) => (
                <td key={s.id} className="p-4 sm:p-5 space-y-1">
                  <div className="font-bold text-sm text-[#472C70]">{s.priceLevel}</div>
                  <div className="text-[#564D68] font-semibold tabular-nums">{s.priceRangeText}</div>
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 sm:p-5 font-bold text-[#241C33] bg-[#FAF8FB]/60">مدت زمان انجام خدمت</td>
              {comparedSalons.map((s) => (
                <td key={s.id} className="p-4 sm:p-5">
                  <span className="tabular-nums font-semibold text-[#4E4660]">
                    میانگین {s.services[0]?.durationMinutes || 45} دقیقه
                  </span>
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 sm:p-5 font-bold text-[#241C33] bg-[#FAF8FB]/60">امتیاز و نظرات</td>
              {comparedSalons.map((s) => (
                <td key={s.id} className="p-4 sm:p-5">
                  <div className="flex items-center gap-1.5 font-bold text-[#241C33]">
                    <Star className="w-4 h-4 fill-[#C8A262] text-[#C8A262]" />
                    <span className="tabular-nums">{s.rating} از ۵</span>
                    <span className="text-[#645B75] font-normal">({s.reviewsCount} نظر نمونه)</span>
                  </div>
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 sm:p-5 font-bold text-[#241C33] bg-[#FAF8FB]/60">
                نمونه‌کارها (کلیک جهت بزرگنمایی)
              </td>
              {comparedSalons.map((s) => (
                <td key={s.id} className="p-4 sm:p-5">
                  <div className="flex gap-2">
                    {s.portfolio.slice(0, 2).map((port) => (
                      <div
                        key={port.id}
                        onClick={() => setEnlargedImage({ url: port.imageUrl, title: port.title, salonName: s.name, gender: s.gender })}
                        className="group relative w-20 aspect-square rounded-xl overflow-hidden bg-[#F3EEF9] border border-[#EAE4F2] cursor-pointer hover:border-[#5A3E8C] transition-all shadow-xs"
                      >
                        <img src={resolveSalonImage(port.imageUrl, s.gender)} alt={port.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                        <div className="absolute inset-0 bg-[#241C33]/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity">
                          <ZoomIn className="w-4 h-4 text-[#E7D8B9]" />
                        </div>
                      </div>
                    ))}
                  </div>
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 sm:p-5 font-bold text-[#241C33] bg-[#FAF8FB]/60">خدمات حضوری یا در محل</td>
              {comparedSalons.map((s) => (
                <td key={s.id} className="p-4 sm:p-5">
                  {s.hasHomeService ? (
                    <div className="space-y-1">
                      <span className="inline-flex items-center gap-1 text-[#2E3573] font-bold bg-[#EAF0F9] px-2 py-0.5 rounded-md">
                        <Check className="w-3.5 h-3.5" />
                        پشتیبانی از اعزام به محل
                      </span>
                      <div className="text-[11px] text-[#645B75] tabular-nums">
                        هزینه ایاب‌وذهاب: {s.homeServiceFee.toLocaleString('fa-IR')} تومان
                      </div>
                    </div>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[#8E84A1] font-medium">
                      <X className="w-3.5 h-3.5" />
                      فقط مراجعه حضوری به سالن
                    </span>
                  )}
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 sm:p-5 font-bold text-[#241C33] bg-[#FAF8FB]/60">ساعت کاری و نوبت‌های خالی</td>
              {comparedSalons.map((s) => (
                <td key={s.id} className="p-4 sm:p-5 space-y-1">
                  <div className="flex items-center gap-1 text-[#4E4660] font-medium">
                    <Clock className="w-3.5 h-3.5 text-[#472C70]" />
                    <span>{s.workingHours}</span>
                  </div>
                  <span className="text-[10px] bg-[#F3EEF9] text-[#472C70] font-bold px-2 py-0.5 rounded inline-block">
                    دارای سانس‌های آزاد فردا
                  </span>
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 sm:p-5 font-bold text-[#241C33] bg-[#FAF8FB]/60">فاصله و زمان رسیدن تقریبی</td>
              {comparedSalons.map((s) => {
                const dist = calculateDistanceKm(DEFAULT_USER_LOCATION.lat, DEFAULT_USER_LOCATION.lng, s.latitude, s.longitude);
                const times = estimateTravelTimes(dist);

                return (
                  <td key={s.id} className="p-4 sm:p-5 space-y-1.5">
                    <div className="flex items-center gap-1 font-bold text-[#241C33]">
                      <MapPin className="w-3.5 h-3.5 text-[#C8A262]" />
                      <span className="tabular-nums">{dist} کیلومتر فاصله</span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-[#645B75]">
                      <span className="flex items-center gap-1">
                        <Car className="w-3 h-3 text-[#472C70]" />
                        <span className="tabular-nums">{times.carMinutes} دقیقه خودرو</span>
                      </span>
                      <span>·</span>
                      <span className="flex items-center gap-1">
                        <Footprints className="w-3 h-3 text-[#2E3573]" />
                        <span className="tabular-nums">{times.walkMinutes} دقیقه پیاده</span>
                      </span>
                    </div>
                  </td>
                );
              })}
            </tr>

            <tr className="bg-[#FAF8FB]">
              <td className="p-4 sm:p-5 font-bold text-[#241C33]">اقدام نهایی</td>
              {comparedSalons.map((s) => (
                <td key={s.id} className="p-4 sm:p-5 space-y-2">
                  <button
                    onClick={() => onBook(s)}
                    className="w-full py-2.5 px-3 bg-[#472C70] hover:bg-[#5A3E8C] text-white font-bold rounded-xl text-xs transition-colors shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#E7D8B9]" />
                    <span>رزرو آنلاین نوبت</span>
                  </button>
                  <button
                    onClick={() => onViewSalon(s)}
                    className="w-full py-2 px-3 bg-white border border-[#EAE4F2] hover:bg-[#F3EEF9] text-[#472C70] font-semibold rounded-xl text-xs transition-colors cursor-pointer"
                  >
                    مشاهده صفحه کامل
                  </button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Lightbox Modal */}
      {enlargedImage && (
        <div className="fixed inset-0 z-50 bg-[#241C33]/70 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white text-[#241C33] rounded-3xl overflow-hidden max-w-2xl w-full border border-[#EAE4F2] p-5 space-y-3 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-bold text-sm text-[#241C33]">{enlargedImage.title}</h4>
                <span className="text-xs text-[#5A3E8C] font-semibold">{enlargedImage.salonName}</span>
              </div>
              <button
                onClick={() => setEnlargedImage(null)}
                className="p-1.5 rounded-xl bg-[#FAF8FB] hover:bg-[#F3EEF9] text-[#4E4660] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#F4F0F8] flex items-center justify-center">
              <img
                src={resolveSalonImage(enlargedImage.url, enlargedImage.gender)}
                alt={enlargedImage.title}
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
