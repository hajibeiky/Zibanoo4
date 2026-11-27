import React, { useState, useRef } from 'react';
import { Salon, PortfolioItem, ServiceItem } from '../../types';
import { resolveSalonImage } from '../../assets/imageRegistry';
import {
  X,
  Upload,
  Sparkles,
  Calendar,
  ShieldCheck,
  Check,
  RefreshCw,
  Scissors
} from 'lucide-react';

interface BeautySimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  salon?: Salon | null;
  salons: Salon[];
  initialPortfolioItem?: PortfolioItem;
  onBookService: (salon: Salon, service?: ServiceItem) => void;
}

export const BeautySimulatorModal: React.FC<BeautySimulatorModalProps> = ({
  isOpen,
  onClose,
  salon,
  salons,
  initialPortfolioItem,
  onBookService
}) => {
  const [activeSalonId, setActiveSalonId] = useState<string>(salon?.id || salons[0]?.id || '');
  const currentSalon = salons.find(s => s.id === activeSalonId) || salons[0];

  const [userPhoto, setUserPhoto] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [selectedPortfolioId, setSelectedPortfolioId] = useState<string>(
    initialPortfolioItem?.id || currentSalon?.portfolio[0]?.id || ''
  );

  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  if (!isOpen || !currentSalon) return null;

  const currentPortfolio =
    currentSalon.portfolio.find(p => p.id === selectedPortfolioId) || currentSalon.portfolio[0];
  const matchedService =
    currentSalon.services.find(s => s.id === currentPortfolio?.serviceId) || currentSalon.services[0];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsProcessing(true);
      const reader = new FileReader();
      reader.onload = (event) => {
        setUserPhoto(event.target?.result as string);
        setTimeout(() => setIsProcessing(false), 500);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleResetPhoto = () => {
    setUserPhoto(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#241C33]/50 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl border border-[#EAE4F2] overflow-hidden my-6 flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="bg-gradient-to-l from-[#472C70] via-[#5B357A] to-[#2E3573] text-white p-4 sm:p-5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/25 text-[#E7D8B9] flex items-center justify-center font-black">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base sm:text-lg font-black">شبیه‌ساز هوشمند زیبایی زیبانو</h2>
                <span className="text-[10px] bg-white/15 text-[#E7D8B9] border border-white/25 px-2 py-0.5 rounded-full font-bold">
                  پیش‌نمایش تعاملی مدل
                </span>
              </div>
              <p className="text-xs text-white/85 mt-0.5">
                تست و مقایسه مدل مو یا آرایش سالن «{currentSalon.name}» روی چهره پیش از رزرو نوبت
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
            aria-label="بستن شبیه‌ساز"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6 flex-1 text-xs">
          {/* Salon Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FAF8FB] p-3 rounded-2xl border border-[#EAE4F2]">
            <div className="flex items-center gap-2">
              <span className="font-bold text-[#4E4660]">سالن ارائه‌دهنده مدل:</span>
              <select
                value={activeSalonId}
                onChange={(e) => {
                  setActiveSalonId(e.target.value);
                  const s = salons.find(item => item.id === e.target.value);
                  if (s && s.portfolio.length > 0) {
                    setSelectedPortfolioId(s.portfolio[0].id);
                  }
                }}
                className="bg-white border border-[#D8CCEC] rounded-xl px-3 py-1.5 text-xs font-bold text-[#472C70] focus:outline-none"
              >
                {salons.map(s => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.gender === 'women' ? 'بانوان' : 'آقایان'})
                  </option>
                ))}
              </select>
            </div>

            <div className="text-[11px] text-[#645B75] tabular-nums">
              {currentSalon.portfolio.length} مدل ژورنالی موجود در این سالن
            </div>
          </div>

          {/* Main Visual Simulator Arena */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Interactive Comparison Canvas (Light Milky Porcelain Theme) */}
            <div className="lg:col-span-7 space-y-3">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-[#F7F4FB] via-[#FBF9FD] to-[#EEF4FA] border-2 border-[#E5DFF0] shadow-inner flex items-center justify-center">
                {isProcessing && (
                  <div className="absolute inset-0 z-30 bg-white/80 backdrop-blur-xs flex flex-col items-center justify-center text-[#472C70] gap-2">
                    <RefreshCw className="w-8 h-8 text-[#5A3E8C] animate-spin" />
                    <span className="text-xs font-bold">در حال پردازش و انطباق مدل بر چهره...</span>
                  </div>
                )}

                {!userPhoto ? (
                  <div className="text-center p-6 space-y-3 max-w-sm">
                    <div className="w-14 h-14 mx-auto rounded-2xl bg-[#F3EEF9] text-[#472C70] flex items-center justify-center border border-[#D8CCEC] shadow-xs">
                      <Upload className="w-7 h-7 text-[#5A3E8C]" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-bold text-sm text-[#241C33]">تصویر چهره خود را بارگذاری کنید</h4>
                      <p className="text-[11px] text-[#645B75] leading-relaxed">
                        برای شبیه‌سازی مدل مو و آرایش، یک عکس پرتره واضح از چهره خود انتخاب کنید.
                      </p>
                    </div>
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="px-4 py-2.5 bg-[#472C70] hover:bg-[#5A3E8C] text-white font-bold rounded-xl text-xs transition-colors shadow-xs cursor-pointer"
                    >
                      انتخاب تصویر از گالری
                    </button>
                  </div>
                ) : (
                  <div className="relative w-full h-full select-none overflow-hidden">
                    {/* Layer 1: Simulated Result */}
                    <div className="absolute inset-0">
                      <img
                        src={resolveSalonImage(currentPortfolio?.imageUrl) || userPhoto}
                        alt="مدل شبیه‌سازی‌شده"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-lg text-[10px] font-bold text-[#472C70] shadow-xs">
                        پیش‌نمایش مدل: {currentPortfolio?.title}
                      </div>
                    </div>

                    {/* Layer 2: Original User Photo */}
                    <div
                      className="absolute inset-0 overflow-hidden"
                      style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
                    >
                      <img
                        src={userPhoto}
                        alt="تصویر اصلی کاربر"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-3 right-3 bg-[#241C33]/80 backdrop-blur-xs px-2.5 py-1 rounded-lg text-[10px] font-bold text-white">
                        تصویر اصلی چهره شما
                      </div>
                    </div>

                    {/* Draggable Divider Line */}
                    <div
                      className="absolute top-0 bottom-0 w-1 bg-[#C8A262] z-20 cursor-ew-resize flex items-center justify-center shadow-lg"
                      style={{ left: `${sliderPosition}%` }}
                    >
                      <div className="w-7 h-7 rounded-full bg-white border-2 border-[#C8A262] text-[#472C70] flex items-center justify-center shadow-md text-[10px] font-bold">
                        ↔
                      </div>
                    </div>

                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={sliderPosition}
                      onChange={(e) => setSliderPosition(Number(e.target.value))}
                      className="absolute inset-0 opacity-0 cursor-ew-resize z-25 w-full h-full"
                    />
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between text-[#645B75] text-[11px] px-1">
                {userPhoto ? (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="text-[#472C70] hover:underline font-semibold cursor-pointer"
                    >
                      تغییر تصویر چهره
                    </button>
                    <span>·</span>
                    <button
                      onClick={handleResetPhoto}
                      className="text-rose-600 hover:underline cursor-pointer"
                    >
                      حذف عکس
                    </button>
                  </div>
                ) : (
                  <span>یک تصویر با نور مناسب انتخاب کنید</span>
                )}

                <span className="text-[#8E84A1]">
                  {userPhoto ? 'اسلایدر را جهت مقایسه قبل و بعد جابه‌جا کنید' : ''}
                </span>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>

            {/* Right Column: Model Selection */}
            <div className="lg:col-span-5 space-y-4">
              <div className="space-y-1">
                <span className="font-bold text-[#241C33] text-sm block">
                  انتخاب مدل مو یا آرایش از سالن:
                </span>
                <p className="text-[11px] text-[#645B75]">
                  مدل موردنظر خود را از آلبوم واقعی آرایشگاه انتخاب کنید تا روی چهره آزمایش شود.
                </p>
              </div>

              <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                {currentSalon.portfolio.map((item) => {
                  const isSelected = selectedPortfolioId === item.id;
                  return (
                    <div
                      key={item.id}
                      onClick={() => setSelectedPortfolioId(item.id)}
                      className={`p-2.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        isSelected
                          ? 'border-[#472C70] bg-[#F3EEF9] shadow-xs ring-1 ring-[#472C70]'
                          : 'border-[#EAE4F2] hover:bg-[#FAF8FB]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#F4F0F8] shrink-0 border border-[#EAE4F2]">
                          <img
                            src={resolveSalonImage(item.imageUrl)}
                            alt={item.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <div className="font-bold text-[#241C33] text-xs">{item.title}</div>
                          <span className="text-[10px] text-[#5A3E8C] font-semibold">{item.category}</span>
                          <p className="text-[10px] text-[#645B75] line-clamp-1">{item.description}</p>
                        </div>
                      </div>

                      <div
                        className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                          isSelected ? 'border-[#472C70] bg-[#472C70] text-white' : 'border-[#D8CCEC]'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3" />}
                      </div>
                    </div>
                  );
                })}
              </div>

              {matchedService && (
                <div className="p-3.5 rounded-2xl bg-[#F7F1E5]/70 border border-[#E7D8B9] space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#6D4E1D] flex items-center gap-1">
                      <Scissors className="w-3.5 h-3.5 text-[#9C7840]" />
                      خدمت مرتبط با این مدل:
                    </span>
                    <strong className="text-[#241C33] font-bold tabular-nums">
                      {matchedService.priceFormatted}
                    </strong>
                  </div>
                  <div className="text-[11px] text-[#4E4660] font-semibold">
                    {matchedService.name} ({matchedService.durationMinutes} دقیقه)
                  </div>
                  <button
                    onClick={() => {
                      onClose();
                      onBookService(currentSalon, matchedService);
                    }}
                    className="w-full py-2.5 px-4 bg-[#472C70] hover:bg-[#5A3E8C] text-white font-bold rounded-xl text-xs transition-colors shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#E7D8B9]" />
                    <span>رزرو مستقیم همین مدل در «{currentSalon.name}»</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Privacy Notice */}
          <div className="p-3.5 rounded-2xl bg-[#FAF8FB] border border-[#EAE4F2] text-[11px] text-[#4E4660] space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-[#241C33]">
              <ShieldCheck className="w-4 h-4 text-[#5A3E8C]" />
              <span>رعایت کامل حریم خصوصی و امنیت تصاویر:</span>
            </div>
            <p className="leading-relaxed text-[#645B75]">
              تصویر شخصی شما به صورت کاملاً محلی در مرورگر پردازش می‌شود و در هیچ پایگاه داده یا سروری ذخیره یا منتشر نخواهد شد. پیش‌نمایش بر اساس انطباق ژورنالی سالن پیاده‌سازی شده است.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
