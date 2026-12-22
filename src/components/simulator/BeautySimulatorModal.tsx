import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Salon, PortfolioItem, ServiceItem, PublicHairstyleModel } from '../../types';
import { resolveSalonImage } from '../../assets/imageRegistry';
import {
  compressImageFileToDataUrl,
  fetchSalonSimulatorCatalog,
  generateHairstyleSimulation,
} from '../../services/simulatorApi';
import {
  getOrCreateSimulatorCustomerKey,
  getSalonQuotaStatus,
  recordSuccessfulSimulation,
  SalonQuotaStatus,
} from '../../utils/storageManager';
import {
  X,
  Upload,
  Sparkles,
  Calendar,
  ShieldCheck,
  Check,
  RefreshCw,
  Scissors,
  Download,
  AlertCircle,
  SlidersHorizontal,
  Wand2,
} from 'lucide-react';

interface BeautySimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  salon?: Salon | null;
  salons: Salon[];
  initialPortfolioItem?: PortfolioItem;
  onBookService: (salon: Salon, service?: ServiceItem) => void;
}

function matchInitialHairstyleModel(
  models: PublicHairstyleModel[],
  initialPortfolioItem?: PortfolioItem
): string {
  if (!models.length) return '';
  if (!initialPortfolioItem) return models[0].id;

  const title = `${initialPortfolioItem.title} ${initialPortfolioItem.description}`.toLowerCase();
  const matched = models.find((m) => {
    const tokens = [m.name, ...m.tags].map((t) => t.toLowerCase());
    return tokens.some((tok) => tok.length >= 2 && title.includes(tok));
  });
  return matched ? matched.id : models[0].id;
}

function findMatchedHairService(salon: Salon): ServiceItem | undefined {
  return (
    salon.services.find(
      (s) =>
        s.category.includes('مو') ||
        s.category.includes('اصلاح') ||
        s.category.includes('کوتاهی') ||
        s.name.includes('مو') ||
        s.name.includes('کوتاهی') ||
        s.name.includes('فید')
    ) || salon.services[0]
  );
}

export const BeautySimulatorModal: React.FC<BeautySimulatorModalProps> = ({
  isOpen,
  onClose,
  salon,
  salons,
  initialPortfolioItem,
  onBookService,
}) => {
  const [activeSalonId, setActiveSalonId] = useState<string>(
    salon?.id || salons[0]?.id || ''
  );
  const currentSalon = useMemo(
    () => salons.find((s) => s.id === activeSalonId) || salons[0] || null,
    [salons, activeSalonId]
  );

  // Server-loaded hairstyle catalog for currentSalon
  const [models, setModels] = useState<PublicHairstyleModel[]>([]);
  const [catalogLoading, setCatalogLoading] = useState<boolean>(false);
  const [catalogError, setCatalogError] = useState<string | null>(null);
  const [aiReady, setAiReady] = useState<boolean>(true);
  const [selectedModelId, setSelectedModelId] = useState<string>('');
  const [activeAngle, setActiveAngle] = useState<'front' | 'threeQuarter' | 'side'>('front');

  // Customer photo & AI generation states
  const [userPhoto, setUserPhoto] = useState<string | null>(null);
  const [isOptimizingPhoto, setIsOptimizingPhoto] = useState<boolean>(false);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generationError, setGenerationError] = useState<string | null>(null);
  const [resultImageUrl, setResultImageUrl] = useState<string | null>(null);
  const [resultModelName, setResultModelName] = useState<string>('');
  const [viewMode, setViewMode] = useState<'compare' | 'result'>('compare');
  const [sliderPosition, setSliderPosition] = useState<number>(50);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [customerKey] = useState<string>(() => getOrCreateSimulatorCustomerKey());
  const [quotaStatus, setQuotaStatus] = useState<SalonQuotaStatus>(() =>
    getSalonQuotaStatus(salon?.id || salons[0]?.id || '', getOrCreateSimulatorCustomerKey())
  );

  // Sync salon prop changes
  useEffect(() => {
    if (salon?.id) {
      setActiveSalonId(salon.id);
    }
  }, [salon?.id]);

  // Keep remaining quota display synced with selected salon
  useEffect(() => {
    if (currentSalon?.id) {
      setQuotaStatus(getSalonQuotaStatus(currentSalon.id, customerKey));
    }
  }, [isOpen, currentSalon?.id, customerKey]);

  // Fetch active hairstyle models linked to selected salon
  useEffect(() => {
    if (!isOpen || !currentSalon) return;

    let cancelled = false;
    setCatalogLoading(true);
    setCatalogError(null);
    setGenerationError(null);

    fetchSalonSimulatorCatalog(currentSalon.id, currentSalon.gender)
      .then((res) => {
        if (cancelled) return;
        setModels(res.models || []);
        setAiReady(Boolean(res.aiReady));
        const nextId = matchInitialHairstyleModel(res.models || [], initialPortfolioItem);
        setSelectedModelId(nextId);
        setActiveAngle('front');
      })
      .catch((err) => {
        if (cancelled) return;
        setModels([]);
        setCatalogError(
          err instanceof Error ? err.message : 'دریافت فهرست مدل‌های مو ناموفق بود.'
        );
      })
      .finally(() => {
        if (!cancelled) setCatalogLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, currentSalon?.id, currentSalon?.gender]);

  if (!isOpen || !currentSalon) return null;

  const selectedModel = models.find((m) => m.id === selectedModelId) || models[0] || null;
  const matchedService = findMatchedHairService(currentSalon);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsOptimizingPhoto(true);
    setGenerationError(null);
    setResultImageUrl(null);
    try {
      const optimized = await compressImageFileToDataUrl(file, 512, 0.9);
      setUserPhoto(optimized);
    } catch (err) {
      setGenerationError(
        err instanceof Error ? err.message : 'آماده‌سازی تصویر شما ناموفق بود.'
      );
    } finally {
      setIsOptimizingPhoto(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleResetPhoto = () => {
    setUserPhoto(null);
    setResultImageUrl(null);
    setGenerationError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleRunSimulation = async () => {
    if (!userPhoto) {
      setGenerationError('لطفاً ابتدا یک عکس پرتره واضح از چهره خود بارگذاری کنید.');
      return;
    }
    if (!selectedModel) {
      setGenerationError('لطفاً یک مدل موی فعال از فهرست این آرایشگاه انتخاب کنید.');
      return;
    }

    const latestQuota = getSalonQuotaStatus(currentSalon.id, customerKey);
    setQuotaStatus(latestQuota);
    if (!latestQuota.isAllowed) {
      setGenerationError(
        latestQuota.reason || 'سهمیه ماهانه شبیه‌سازی شما در این سالن به پایان رسیده است.'
      );
      return;
    }

    setIsGenerating(true);
    setGenerationError(null);
    setResultImageUrl(null);

    try {
      const response = await generateHairstyleSimulation({
        salonId: currentSalon.id,
        salonGender: currentSalon.gender,
        modelId: selectedModel.id,
        customerImageDataUrl: userPhoto,
      });

      if (!response.resultImageDataUrl) {
        throw new Error('تصویر خروجی معتبری از سرور دریافت نشد.');
      }

      // Deduct quota ONLY after successful AI image generation
      const updatedQuota = recordSuccessfulSimulation(currentSalon.id, customerKey);
      setQuotaStatus(updatedQuota);

      setResultImageUrl(response.resultImageDataUrl);
      setResultModelName(response.modelName || selectedModel.name);
      setViewMode('compare');
      setSliderPosition(50);
    } catch (err) {
      setResultImageUrl(null);
      setGenerationError(
        err instanceof Error
          ? err.message
          : 'شبیه‌سازی مدل مو با خطا مواجه شد. لطفاً دوباره تلاش کنید.'
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const activePreviewImageUrl = selectedModel
    ? (activeAngle === 'threeQuarter' && selectedModel.sampleImages.threeQuarter) ||
      (activeAngle === 'side' && selectedModel.sampleImages.side) ||
      selectedModel.sampleImages.front
    : '';

  return (
    <div className="fixed inset-0 z-50 bg-[#241C33]/55 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl border border-[#EAE4F2] overflow-hidden my-4 flex flex-col max-h-[94vh]">
        {/* Header */}
        <div className="bg-gradient-to-l from-[#472C70] via-[#5B357A] to-[#2E3573] text-white p-4 sm:p-5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/25 text-[#E7D8B9] flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black">شبیه‌ساز هوشمند مدل مو زیبانو</h2>
              <p className="text-xs text-white/85 mt-0.5">
                آزمایش واقعی مدل‌های موی «{currentSalon.name}» با حفظ کامل چهره و هویت شما
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
            aria-label="بستن شبیه‌ساز"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1 text-xs">
          {/* Step 1: Salon Selector Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FAF8FB] p-3.5 rounded-2xl border border-[#EAE4F2]">
            <div className="flex flex-wrap items-center gap-2.5">
              <label htmlFor="sim-salon-select" className="font-bold text-[#4E4660]">
                ۱. آرایشگاه انتخاب‌شده:
              </label>
              <select
                id="sim-salon-select"
                value={currentSalon.id}
                onChange={(e) => {
                  setActiveSalonId(e.target.value);
                  setResultImageUrl(null);
                  setGenerationError(null);
                }}
                disabled={isGenerating}
                className="bg-white border border-[#D8CCEC] rounded-xl px-3 py-1.5 text-xs font-bold text-[#472C70] focus:outline-none focus:border-[#472C70]"
              >
                {salons.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.gender === 'women' ? 'بانوان' : s.gender === 'men' ? 'آقایان' : 'مشترک'})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#645B75] tabular-nums">
              <span>
                {catalogLoading
                  ? 'در حال دریافت مدل‌های سالن...'
                  : `${models.length} مدل موی فعال قابل اجرا در این سالن`}
              </span>
              <span aria-hidden="true">·</span>
              <span
                className={
                  quotaStatus.isAllowed
                    ? 'font-bold text-[#472C70]'
                    : 'font-bold text-rose-700'
                }
              >
                سهمیه ماهانه شما: {quotaStatus.remainingForCustomer} از {quotaStatus.maxPerCustomer}
              </span>
            </div>
          </div>

          {!quotaStatus.isAllowed && (
            <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
              <span>
                {quotaStatus.reason} در صورت بروز خطای فنی در درخواست‌های قبلی هیچ سهمیه‌ای کسر نشده است.
              </span>
            </div>
          )}

          {!aiReady && !catalogLoading && (
            <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
              <span>
                سرویس هوش مصنوعی در حال حاضر در بخش «مدیریت شبیه‌ساز زیبایی» پیکربندی نشده است؛ برای تولید تصویر واقعی، مدیر باید کلید کلادفلر را ثبت کند.
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Canvas: Photo Upload + Real AI Comparison Viewport */}
            <div className="lg:col-span-7 space-y-3">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-[#F7F4FB] via-[#FBF9FD] to-[#EEF4FA] border-2 border-[#E5DFF0] shadow-inner flex items-center justify-center">
                {(isGenerating || isOptimizingPhoto) && (
                  <div className="absolute inset-0 z-30 bg-white/90 backdrop-blur-xs flex flex-col items-center justify-center text-[#472C70] gap-3 p-6 text-center">
                    <RefreshCw className="w-8 h-8 text-[#5A3E8C] animate-spin" />
                    <div className="space-y-1">
                      <span className="text-sm font-black block">
                        {isOptimizingPhoto
                          ? 'در حال آماده‌سازی تصویر شما...'
                          : `در حال اعمال مدل «${selectedModel?.name || 'مو'}» با هوش مصنوعی...`}
                      </span>
                      {isGenerating && (
                        <span className="text-[11px] text-[#645B75] block">
                          حفظ چهره اصلی و تنظیم طبیعی مدل مو (چند ثانیه زمان می‌برد)
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {!userPhoto ? (
                  <div className="text-center p-6 space-y-3.5 max-w-sm">
                    <div className="w-14 h-14 mx-auto rounded-2xl bg-[#F3EEF9] text-[#472C70] flex items-center justify-center border border-[#D8CCEC] shadow-xs">
                      <Upload className="w-7 h-7 text-[#5A3E8C]" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-bold text-sm text-[#241C33]">
                        ۲. تصویر چهره خود را بارگذاری کنید
                      </h4>
                      <p className="text-[11px] text-[#645B75] leading-relaxed">
                        یک عکس پرتره واضح با نور مناسب و چهره روبه‌رو انتخاب کنید تا صرفاً مدل مو روی تصویر شما شبیه‌سازی شود.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="px-4 py-2.5 bg-[#472C70] hover:bg-[#5A3E8C] text-white font-bold rounded-xl text-xs transition-colors shadow-xs cursor-pointer"
                    >
                      انتخاب تصویر از دستگاه
                    </button>
                  </div>
                ) : resultImageUrl ? (
                  viewMode === 'compare' ? (
                    <div className="relative w-full h-full select-none overflow-hidden bg-[#FAF8FB]">
                      {/* Layer 1 (full): AI Result */}
                      <div className="absolute inset-0">
                        <img
                          src={resultImageUrl}
                          alt={`نتیجه شبیه‌سازی ${resultModelName}`}
                          className="w-full h-full object-contain bg-[#FAF8FB]"
                        />
                        <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-lg text-[10px] font-bold text-[#472C70] shadow-xs border border-[#EAE4F2]">
                          نتیجه هوش مصنوعی: {resultModelName}
                        </div>
                      </div>

                      {/* Layer 2 (clipped): Original User Photo */}
                      <div
                        className="absolute inset-0 overflow-hidden"
                        style={{
                          clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`,
                        }}
                      >
                        <img
                          src={userPhoto}
                          alt="تصویر اصلی شما"
                          className="w-full h-full object-contain bg-[#FAF8FB]"
                        />
                        <div className="absolute top-3 right-3 bg-[#241C33]/85 backdrop-blur-xs px-2.5 py-1 rounded-lg text-[10px] font-bold text-white">
                          تصویر اصلی شما
                        </div>
                      </div>

                      {/* Divider Handle */}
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
                        aria-label="اسلایدر مقایسه قبل و بعد"
                        className="absolute inset-0 opacity-0 cursor-ew-resize z-25 w-full h-full"
                      />
                    </div>
                  ) : (
                    <div className="relative w-full h-full bg-[#FAF8FB]">
                      <img
                        src={resultImageUrl}
                        alt={`نتیجه شبیه‌سازی ${resultModelName}`}
                        className="w-full h-full object-contain"
                      />
                      <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-lg text-[10px] font-bold text-[#472C70] shadow-xs border border-[#EAE4F2]">
                        خروجی نهایی: {resultModelName}
                      </div>
                    </div>
                  )
                ) : (
                  <div className="relative w-full h-full bg-[#FAF8FB]">
                    <img
                      src={userPhoto}
                      alt="تصویر آپلودشده شما"
                      className="w-full h-full object-contain"
                    />
                    <div className="absolute top-3 right-3 bg-[#241C33]/85 px-2.5 py-1 rounded-lg text-[10px] font-bold text-white">
                      تصویر آماده پردازش
                    </div>
                    {selectedModel && (
                      <div className="absolute bottom-3 inset-x-3 bg-white/92 backdrop-blur-xs border border-[#EAE4F2] rounded-xl px-3 py-2 flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold text-[#4E4660]">
                          مدل انتخاب‌شده: <strong className="text-[#241C33]">{selectedModel.name}</strong>
                        </span>
                        <span className="text-[10px] text-[#5A3E8C] font-bold">
                          آماده ارسال به هوش مصنوعی
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Photo Controls & Result Actions */}
              <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                {userPhoto ? (
                  <div className="flex items-center gap-3 text-[11px]">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isGenerating}
                      className="text-[#472C70] hover:underline font-bold cursor-pointer disabled:opacity-50"
                    >
                      تغییر عکس من
                    </button>
                    <span className="text-[#8E84A1]">·</span>
                    <button
                      type="button"
                      onClick={handleResetPhoto}
                      disabled={isGenerating}
                      className="text-rose-600 hover:underline font-semibold cursor-pointer disabled:opacity-50"
                    >
                      حذف عکس
                    </button>
                  </div>
                ) : (
                  <span className="text-[11px] text-[#645B75]">
                    پشتیبانی از فرمت‌های JPG، PNG و WebP
                  </span>
                )}

                {resultImageUrl && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setViewMode((v) => (v === 'compare' ? 'result' : 'compare'))
                      }
                      className="px-2.5 py-1.5 rounded-lg border border-[#D8CCEC] bg-[#FAF8FB] hover:bg-[#F3EEF9] text-[#472C70] text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5" />
                      <span>{viewMode === 'compare' ? 'نمایش کامل نتیجه' : 'اسلایدر قبل و بعد'}</span>
                    </button>

                    <a
                      href={resultImageUrl}
                      download={`zibano-${selectedModel?.id || 'hairstyle'}.png`}
                      className="px-3 py-1.5 rounded-lg bg-[#472C70] hover:bg-[#5A3E8C] text-white text-[11px] font-bold flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5 text-[#E7D8B9]" />
                      <span>دانلود تصویر</span>
                    </a>
                  </div>
                )}
              </div>

              {/* Action CTA Button + Error Banner */}
              <button
                type="button"
                onClick={handleRunSimulation}
                disabled={isGenerating || isOptimizingPhoto || !userPhoto || !selectedModel}
                className="w-full py-3 px-4 rounded-2xl bg-[#472C70] hover:bg-[#5A3E8C] disabled:opacity-50 text-white text-xs sm:text-sm font-bold shadow-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Wand2 className="w-4 h-4 text-[#E7D8B9]" />
                <span>
                  {isGenerating
                    ? 'در حال تولید تصویر با هوش مصنوعی...'
                    : '۴. اجرا و مشاهده مدل مو روی عکس من'}
                </span>
              </button>

              {generationError && (
                <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-xs flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-700" />
                    <div className="space-y-1">
                      <div className="font-bold">شبیه‌سازی انجام نشد</div>
                      <p className="leading-relaxed">{generationError}</p>
                    </div>
                  </div>
                  {userPhoto && selectedModel && (
                    <button
                      type="button"
                      onClick={handleRunSimulation}
                      className="px-3 py-1.5 rounded-lg bg-white border border-rose-300 text-rose-800 font-bold text-[11px] shrink-0 cursor-pointer hover:bg-rose-100"
                    >
                      تلاش مجدد
                    </button>
                  )}
                </div>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>

            {/* Right Column: Salon-Specific Hairstyle Models + Multi-Angle Sample Preview */}
            <div className="lg:col-span-5 space-y-4">
              <div className="space-y-1">
                <span className="font-bold text-[#241C33] text-sm block">
                  ۳. انتخاب مدل مو از سالن «{currentSalon.name}»
                </span>
                <p className="text-[11px] text-[#645B75]">
                  فقط مدل‌های موی فعال همین آرایشگاه نمایش داده می‌شوند؛ تصویر نمونه هر مدل به‌عنوان مرجع به هوش مصنوعی ارسال می‌شود.
                </p>
              </div>

              {catalogError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs">
                  {catalogError}
                </div>
              )}

              {catalogLoading ? (
                <div className="space-y-2.5">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="h-16 rounded-2xl bg-[#FAF8FB] border border-[#EAE4F2] animate-pulse"
                    />
                  ))}
                </div>
              ) : models.length === 0 ? (
                <div className="p-5 rounded-2xl bg-[#FAF8FB] border border-[#EAE4F2] text-center space-y-1.5">
                  <div className="font-bold text-[#241C33] text-xs">
                    هنوز مدل مویی برای این سالن فعال نشده است
                  </div>
                  <p className="text-[11px] text-[#645B75]">
                    می‌توانید سالن دیگری را انتخاب کنید یا در پنل مدیریت شبیه‌ساز، مدل‌های مو را به این سالن متصل نمایید.
                  </p>
                </div>
              ) : (
                <>
                  <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                    {models.map((model) => {
                      const isSelected = selectedModel?.id === model.id;
                      return (
                        <button
                          key={model.id}
                          type="button"
                          onClick={() => {
                            setSelectedModelId(model.id);
                            setActiveAngle('front');
                            setGenerationError(null);
                          }}
                          className={`w-full text-right p-2.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                            isSelected
                              ? 'border-[#472C70] bg-[#F3EEF9] shadow-xs ring-1 ring-[#472C70]'
                              : 'border-[#EAE4F2] hover:bg-[#FAF8FB] bg-white'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#F4F0F8] shrink-0 border border-[#EAE4F2]">
                              <img
                                src={resolveSalonImage(model.sampleImages.front, model.gender)}
                                alt={model.name}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="min-w-0">
                              <div className="font-bold text-[#241C33] text-xs truncate">
                                {model.name}
                              </div>
                              <p className="text-[10px] text-[#645B75] line-clamp-2 mt-0.5">
                                {model.description}
                              </p>
                            </div>
                          </div>

                          <div
                            className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                              isSelected
                                ? 'border-[#472C70] bg-[#472C70] text-white'
                                : 'border-[#D8CCEC]'
                            }`}
                          >
                            {isSelected && <Check className="w-3 h-3" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Selected Model Sample Preview (multi-angle when available) */}
                  {selectedModel && (
                    <div className="p-3 rounded-2xl bg-[#FAF8FB] border border-[#EAE4F2] space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-[11px] text-[#241C33]">
                          تصویر مرجع مدل انتخابی
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => setActiveAngle('front')}
                            className={`px-2 py-0.5 rounded-md text-[10px] font-bold cursor-pointer ${
                              activeAngle === 'front'
                                ? 'bg-[#472C70] text-white'
                                : 'bg-white border border-[#EAE4F2] text-[#645B75]'
                            }`}
                          >
                            روبه‌رو
                          </button>
                          {selectedModel.sampleImages.threeQuarter && (
                            <button
                              type="button"
                              onClick={() => setActiveAngle('threeQuarter')}
                              className={`px-2 py-0.5 rounded-md text-[10px] font-bold cursor-pointer ${
                                activeAngle === 'threeQuarter'
                                  ? 'bg-[#472C70] text-white'
                                  : 'bg-white border border-[#EAE4F2] text-[#645B75]'
                              }`}
                            >
                              سه‌رخ
                            </button>
                          )}
                          {selectedModel.sampleImages.side && (
                            <button
                              type="button"
                              onClick={() => setActiveAngle('side')}
                              className={`px-2 py-0.5 rounded-md text-[10px] font-bold cursor-pointer ${
                                activeAngle === 'side'
                                  ? 'bg-[#472C70] text-white'
                                  : 'bg-white border border-[#EAE4F2] text-[#645B75]'
                              }`}
                            >
                              نیم‌رخ
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-16 h-20 rounded-xl overflow-hidden border border-[#EAE4F2] bg-white shrink-0">
                          <img
                            src={resolveSalonImage(activePreviewImageUrl, selectedModel.gender)}
                            alt={selectedModel.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="space-y-1 text-[11px] text-[#645B75]">
                          <div className="font-bold text-[#241C33]">{selectedModel.name}</div>
                          <p className="leading-relaxed">{selectedModel.description}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}

              {/* Direct Booking Link for Existing Services */}
              {matchedService && (
                <div className="p-3.5 rounded-2xl bg-[#F7F1E5]/70 border border-[#E7D8B9] space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#6D4E1D] flex items-center gap-1">
                      <Scissors className="w-3.5 h-3.5 text-[#9C7840]" />
                      خدمت مرتبط در «{currentSalon.name}»:
                    </span>
                    <strong className="text-[#241C33] font-bold tabular-nums">
                      {matchedService.priceFormatted}
                    </strong>
                  </div>
                  <div className="text-[11px] text-[#4E4660] font-semibold">
                    {matchedService.name} ({matchedService.durationMinutes} دقیقه)
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onBookService(currentSalon, matchedService);
                    }}
                    className="w-full py-2.5 px-4 bg-[#472C70] hover:bg-[#5A3E8C] text-white font-bold rounded-xl text-xs transition-colors shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#E7D8B9]" />
                    <span>رزرو آنلاین همین مدل در آرایشگاه</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Privacy Notice */}
          <div className="p-3.5 rounded-2xl bg-[#FAF8FB] border border-[#EAE4F2] text-[11px] text-[#4E4660] space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-[#241C33]">
              <ShieldCheck className="w-4 h-4 text-[#5A3E8C]" />
              <span>رعایت حریم خصوصی و پردازش اختصاصی مدل مو:</span>
            </div>
            <p className="leading-relaxed text-[#645B75]">
              تصویر ارسالی شما صرفاً برای اجرای پردازش هوشمند مدل مو به سرور ارسال می‌شود و بدون رضایت شما در هیچ آلبوم عمومی یا نمونه‌کاری ذخیره نخواهد شد. شبیه‌ساز فقط مدل مو را تغییر می‌دهد و جزئیات چهره و هویت شما را حفظ می‌کند.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
