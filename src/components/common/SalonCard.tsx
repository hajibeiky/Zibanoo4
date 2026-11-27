import React from 'react';
import { Salon } from '../../types';
import { resolveSalonImage } from '../../assets/imageRegistry';
import {
  Star,
  MapPin,
  Home,
  ArrowLeftRight,
  Calendar
} from 'lucide-react';

interface SalonCardProps {
  salon: Salon;
  onSelect: (salon: Salon) => void;
  onBook: (salon: Salon) => void;
  onToggleCompare: (salon: Salon) => void;
  isCompared: boolean;
}

export const SalonCard: React.FC<SalonCardProps> = ({
  salon,
  onSelect,
  onBook,
  onToggleCompare,
  isCompared
}) => {
  const isMen = salon.gender === 'men';
  const genderLabel = salon.gender === 'women' ? 'بانوان' : salon.gender === 'men' ? 'آقایان' : 'بانوان و آقایان';

  const cardBorderHover = isMen ? 'hover:border-[#2E3573]/35' : 'hover:border-[#B76E79]/45';
  const tagClass = isMen ? 'bg-[#EAF0F9] text-[#2E3573]' : 'bg-[#F9EBEE] text-[#7A437A]';
  const primaryBtn = isMen ? 'bg-[#2E3573] hover:bg-[#3F3A8F]' : 'bg-[#5B357A] hover:bg-[#472C70]';

  return (
    <article
      className={`group bg-white rounded-3xl border border-[#EAE4F2] ${cardBorderHover} overflow-hidden shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between`}
    >
      {/* Top Media */}
      <div>
        <div
          className="relative aspect-[16/10] overflow-hidden bg-[#F4F0F8] cursor-pointer"
          onClick={() => onSelect(salon)}
        >
          <img
            src={resolveSalonImage(salon.imageUrl, salon.gender)}
            alt={salon.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#241C33]/60 via-transparent to-black/15" />

          {/* Top Info Overlay */}
          <div className="absolute top-3 right-3 flex items-center gap-1.5">
            <span className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-white/95 text-[#241C33] backdrop-blur-xs shadow-xs">
              {genderLabel}
            </span>
            {salon.hasHomeService && (
              <span className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-[#F7F1E5] text-[#6E5120] border border-[#E5D7BC] shadow-xs flex items-center gap-1">
                <Home className="w-3 h-3 text-[#9C7840]" />
                خدمات در محل
              </span>
            )}
          </div>

          {/* Location & Rating on Bottom Edge */}
          <div className="absolute bottom-3 right-3 left-3 flex items-center justify-between text-white text-xs">
            <div className="flex items-center gap-1 drop-shadow-sm font-medium">
              <MapPin className="w-3.5 h-3.5 text-[#E7D8B9]" />
              <span>{salon.city}، {salon.district}</span>
            </div>
            <div className="flex items-center gap-1 bg-white/90 text-[#241C33] backdrop-blur-xs px-2 py-0.5 rounded-lg shadow-xs">
              <Star className="w-3.5 h-3.5 fill-[#C8A262] text-[#C8A262]" />
              <span className="font-bold tabular-nums">{salon.rating}</span>
              <span className="text-[#645B75] text-[10px]">({salon.reviewsCount})</span>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-4 space-y-3">
          <div>
            <h3
              onClick={() => onSelect(salon)}
              className="text-base sm:text-lg font-extrabold text-[#241C33] hover:text-[#472C70] cursor-pointer transition-colors line-clamp-1"
            >
              {salon.name}
            </h3>
            <p className="text-xs text-[#645B75] line-clamp-2 mt-1 leading-relaxed">
              {salon.description}
            </p>
          </div>

          {/* Clean Unboxed Metadata */}
          <div className="flex items-center flex-wrap gap-1.5 text-xs text-[#645B75] pt-1.5 border-t border-[#F2EEF8]">
            <span className={`font-bold ${isMen ? 'text-[#2E3573]' : 'text-[#5B357A]'}`}>
              رده قیمتی: {salon.priceLevel}
            </span>
            <span aria-hidden="true" className="text-[#C7BDD5]">·</span>
            <span className="tabular-nums text-[#241C33] font-semibold">{salon.priceRangeText}</span>
          </div>

          {/* Featured Services */}
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {salon.featuredServices.slice(0, 3).map((srv, idx) => (
              <span
                key={idx}
                className={`text-[11px] px-2 py-0.5 rounded-lg font-medium ${tagClass}`}
              >
                {srv}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Card Actions Footer */}
      <div className="p-4 pt-2.5 border-t border-[#F2EEF8] flex items-center gap-2">
        <button
          onClick={() => onBook(salon)}
          className={`flex-1 py-2 px-3 text-xs font-bold text-white ${primaryBtn} rounded-xl transition-colors flex items-center justify-center gap-1.5 shadow-xs cursor-pointer whitespace-nowrap`}
        >
          <Calendar className="w-3.5 h-3.5 text-[#E7D8B9]" />
          رزرو آزمایشی
        </button>

        <button
          onClick={() => onSelect(salon)}
          className="py-2 px-3 text-xs font-bold text-[#4E4660] bg-[#FAF8FB] hover:bg-[#F3EEF9] border border-[#EAE4F2] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
        >
          جزئیات
        </button>

        <button
          onClick={() => onToggleCompare(salon)}
          title={isCompared ? 'حذف از مقایسه' : 'افزودن به مقایسه'}
          className={`p-2 rounded-xl text-xs font-medium border transition-colors flex items-center justify-center cursor-pointer ${
            isCompared
              ? 'bg-[#F3EEF9] border-[#472C70] text-[#472C70] font-bold'
              : 'border-[#EAE4F2] hover:border-[#C7B7DE] text-[#645B75] hover:text-[#472C70] bg-white'
          }`}
          aria-label={isCompared ? 'حذف از مقایسه' : 'افزودن به مقایسه'}
        >
          <ArrowLeftRight className="w-4 h-4" />
        </button>
      </div>
    </article>
  );
};
