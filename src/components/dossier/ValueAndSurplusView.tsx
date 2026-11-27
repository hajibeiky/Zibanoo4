import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  Gem,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  Sparkles,
  TrendingUp,
  RotateCcw,
  Calculator
} from 'lucide-react';
import {
  VALUE_CORE_PROPOSITION,
  VALUE_DIMENSIONS,
  PDF_SURPLUS_BASELINE,
  SUPPLIER_VALUE_ADDED_MODEL
} from './phase2Data';

const toPersianDigits = (val: number | string) =>
  String(val).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);

export const ValueAndSurplusView: React.FC = () => {
  const [selectedDimId, setSelectedDimId] = useState<'use' | 'exchange' | 'strategic'>('use');
  const [showDimDeepNote, setShowDimDeepNote] = useState<boolean>(false);

  // Interactive Surplus Calculator — defaults strictly match PDF Page 2 sample (200 - 50 = 150)
  const [totalValue, setTotalValue] = useState<number>(PDF_SURPLUS_BASELINE.totalMonetaryValueThousand);
  const [zibanoCost, setZibanoCost] = useState<number>(PDF_SURPLUS_BASELINE.experienceCostThousand);

  // Optional collapsible Supplier Value Added simulation (explicitly labeled as hypothetical)
  const [showSupplierSim, setShowSupplierSim] = useState<boolean>(false);
  const [emptySlotsFilled, setEmptySlotsFilled] = useState<number>(12);
  const [avgTicketThousand, setAvgTicketThousand] = useState<number>(350);

  const shouldReduceMotion = useReducedMotion();

  const activeDim =
    VALUE_DIMENSIONS.find((d) => d.id === selectedDimId) || VALUE_DIMENSIONS[0];

  const surplus = Math.max(0, totalValue - zibanoCost);
  const isPdfSample =
    totalValue === PDF_SURPLUS_BASELINE.totalMonetaryValueThousand &&
    zibanoCost === PDF_SURPLUS_BASELINE.experienceCostThousand;

  const surplusRatio = totalValue > 0 ? Math.round((surplus / totalValue) * 100) : 0;
  const costRatio = totalValue > 0 ? Math.min(100, Math.round((zibanoCost / totalValue) * 100)) : 0;

  const extraMonthlyRevenueMillion = ((emptySlotsFilled * avgTicketThousand) / 1000).toFixed(1);

  const handleResetBaseline = () => {
    setTotalValue(PDF_SURPLUS_BASELINE.totalMonetaryValueThousand);
    setZibanoCost(PDF_SURPLUS_BASELINE.experienceCostThousand);
  };

  return (
    <div className="space-y-6">
      {/* 1. Core Value Proposition Strip */}
      <div className="rounded-2xl border border-[#EAE4F2] bg-gradient-to-l from-[#F3EEF9] via-[#FAF8FB] to-[#EAF1F9] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="text-xs font-bold text-[#9C7840] inline-flex items-center gap-1.5">
            <Gem className="w-3.5 h-3.5" />
            <span>ایده اصلی ارزش</span>
          </div>
          <h3 className="text-base font-extrabold text-[#241C33]">
            {VALUE_CORE_PROPOSITION.headline}
          </h3>
          <p className="text-xs sm:text-sm text-[#4E4660] leading-relaxed max-w-3xl">
            {VALUE_CORE_PROPOSITION.summary}
          </p>
        </div>

        <div className="shrink-0 rounded-2xl bg-white border border-[#EAE4F2] px-4 py-3 text-center min-w-[160px]">
          <div className="text-[11px] text-[#645B75] font-medium">حذف اصطکاک سنتی</div>
          <div className="text-base font-black text-[#472C70] tabular-nums mt-0.5">
            تماس با ۵ سالن ← ۱ کلیک
          </div>
        </div>
      </div>

      {/* 2. Three Value Dimensions (Compact Interactive Tabs + Details on Demand) */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h4 className="text-sm font-extrabold text-[#241C33]">
            ابعاد سه‌گانه ارزش زیبانو
          </h4>

          <div
            role="tablist"
            aria-label="ابعاد سه‌گانه ارزش"
            className="inline-flex items-center p-1 rounded-xl bg-[#F3EEF9] border border-[#D8CCEC]"
          >
            {VALUE_DIMENSIONS.map((dim) => {
              const active = dim.id === selectedDimId;
              return (
                <button
                  key={dim.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedDimId(dim.id);
                    setShowDimDeepNote(false);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#472C70] text-white shadow-sm'
                      : 'text-[#645B75] hover:text-[#472C70]'
                  }`}
                >
                  {dim.title}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeDim.id}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="rounded-2xl border border-[#EAE4F2] bg-[#FAF8FB] p-5 space-y-4"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#EAE4F2]">
              <div className="space-y-0.5">
                <div className="text-xs font-bold text-[#9C7840]">
                  {activeDim.title} · {activeDim.englishLabel}
                </div>
                <p className="text-xs sm:text-sm font-semibold text-[#241C33]">
                  {activeDim.coreIdea}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {activeDim.highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-white border border-[#EAE4F2] p-4 space-y-1.5"
                >
                  <div className="text-xs font-extrabold text-[#472C70]">{item.label}</div>
                  <p className="text-xs text-[#4E4660] leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>

            {/* Expandable Deeper Analytical Note */}
            <div className="pt-1">
              <button
                type="button"
                onClick={() => setShowDimDeepNote((prev) => !prev)}
                aria-expanded={showDimDeepNote}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5A3E8C] hover:text-[#472C70] cursor-pointer"
              >
                <span>جمع‌بندی تحلیلی این بُعد</span>
                {showDimDeepNote ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </button>

              <AnimatePresence initial={false}>
                {showDimDeepNote && (
                  <motion.div
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                    transition={{ duration: 0.18 }}
                    className="overflow-hidden"
                  >
                    <p className="mt-2 text-xs sm:text-sm text-[#4E4660] leading-relaxed bg-white rounded-xl p-3.5 border border-[#EAE4F2]">
                      {activeDim.deepNote}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 3. Interactive Consumer Surplus Calculator + Visual Breakdown */}
      <div className="rounded-2xl border border-[#EAE4F2] bg-white p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#EAE4F2]">
          <div className="space-y-1">
            <div className="text-xs font-bold text-[#9C7840] inline-flex items-center gap-1.5">
              <Calculator className="w-3.5 h-3.5" />
              <span>
                ماشین‌حساب مازاد مصرف‌کننده (Consumer Surplus) ·{' '}
                {isPdfSample ? 'اعداد نمونه سند فاز دوم' : 'سناریوی فرضی تعاملی'}
              </span>
            </div>
            <h4 className="text-sm sm:text-base font-extrabold text-[#241C33]">
              چه مقدار بیش از هزینه زمانی و مالی خود از زیبانو بهره می‌برم؟
            </h4>
          </div>

          {!isPdfSample && (
            <button
              type="button"
              onClick={handleResetBaseline}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-[#D8CCEC] bg-[#FAF8FB] text-[#472C70] hover:bg-[#F3EEF9] cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>بازگشت به مثال ۲۰۰ تومانی PDF</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Controls */}
          <div className="lg:col-span-6 space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="total-value-range" className="font-bold text-[#241C33]">
                  سقف ارزش ذهنی مشتری (Total Monetary Value)
                </label>
                <span className="font-extrabold text-[#472C70] tabular-nums">
                  {toPersianDigits(totalValue)} هزار تومان
                </span>
              </div>
              <input
                id="total-value-range"
                type="range"
                min={100}
                max={400}
                step={10}
                value={totalValue}
                onChange={(e) => {
                  const next = Number(e.target.value);
                  setTotalValue(next);
                  if (zibanoCost > next) setZibanoCost(next);
                }}
                className="w-full accent-[#472C70] cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="zibano-cost-range" className="font-bold text-[#241C33]">
                  هزینه زمانی و راحتی استفاده از زیبانو
                </label>
                <span className="font-extrabold text-[#9E4456] tabular-nums">
                  {zibanoCost === 0 ? 'رایگان (۰)' : `${toPersianDigits(zibanoCost)} هزار تومان`}
                </span>
              </div>
              <input
                id="zibano-cost-range"
                type="range"
                min={0}
                max={Math.min(200, totalValue)}
                step={10}
                value={zibanoCost}
                onChange={(e) => setZibanoCost(Number(e.target.value))}
                className="w-full accent-[#B76E79] cursor-pointer"
              />
            </div>

            <p className="text-[11px] text-[#645B75] leading-relaxed">
              {isPdfSample
                ? PDF_SURPLUS_BASELINE.note
                : 'تغییر اسلایدرها یک سناریوی فرضی تعاملی است؛ برای مشاهده دقیق مثال سند فاز دوم، دکمه بازگشت به مثال PDF را بزنید.'}
            </p>
          </div>

          {/* Visual Stacked Value Meter */}
          <div className="lg:col-span-6 rounded-2xl border border-[#EAE4F2] bg-[#FAF8FB] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#645B75]">مازاد خالص دریافتی مشتری</span>
              <span className="text-xl font-black text-[#472C70] tabular-nums">
                {toPersianDigits(surplus)} هزار تومان
              </span>
            </div>

            {/* Proportional Bar */}
            <div className="h-9 rounded-xl bg-white border border-[#EAE4F2] overflow-hidden flex">
              <motion.div
                className="h-full bg-gradient-to-l from-[#472C70] to-[#5A3E8C] flex items-center justify-center text-[11px] font-bold text-white tabular-nums overflow-hidden whitespace-nowrap px-2"
                animate={{ width: `${surplusRatio}%` }}
                transition={shouldReduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 220, damping: 26 }}
              >
                {surplusRatio >= 18 && `مازاد: ${toPersianDigits(surplusRatio)}٪`}
              </motion.div>
              <motion.div
                className="h-full bg-[#F9EBEE] text-[#9E4456] flex items-center justify-center text-[11px] font-bold tabular-nums overflow-hidden whitespace-nowrap px-2"
                animate={{ width: `${costRatio}%` }}
                transition={shouldReduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 220, damping: 26 }}
              >
                {costRatio >= 18 && `هزینه: ${toPersianDigits(costRatio)}٪`}
              </motion.div>
            </div>

            <div className="flex items-center justify-between text-[11px] text-[#4E4660] tabular-nums pt-1">
              <span>سقف ارزش ذهنی: {toPersianDigits(totalValue)} هزار تومان</span>
              <span>−</span>
              <span>هزینه تجربه: {toPersianDigits(zibanoCost)} هزار تومان</span>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Supplier Value Added (Compact Summary + Expandable Hypothetical Slot Simulator) */}
      <div className="rounded-2xl border border-[#EAE4F2] bg-[#FAF8FB] p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="text-xs font-bold text-[#2E3573] inline-flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4" />
              <span>ارزش افزوده از دید عرضه‌کننده (آرایشگر)</span>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-[#241C33]">
              {SUPPLIER_VALUE_ADDED_MODEL.formulaSummary}
            </p>
            <p className="text-xs text-[#4E4660] leading-relaxed">
              {SUPPLIER_VALUE_ADDED_MODEL.mechanism}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowSupplierSim((prev) => !prev)}
            aria-expanded={showSupplierSim}
            className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-[#D8CCEC] bg-white text-[#472C70] hover:bg-[#F3EEF9] cursor-pointer whitespace-nowrap"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>{showSupplierSim ? 'بستن شبیه‌ساز سالن' : 'شبیه‌ساز ظرفیت خالی (فرضی)'}</span>
          </button>
        </div>

        <AnimatePresence initial={false}>
          {showSupplierSim && (
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="pt-4 mt-2 border-t border-[#EAE4F2] grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                <div className="md:col-span-7 space-y-3">
                  <div className="text-[11px] font-bold text-[#9C7840] inline-flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>مثال عددی فرضی (برای نمایش اثر تکمیل نوبت‌های خالی روی هزینه ثابت سالن)</span>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="text-[#4E4660]">نوبت‌های خالی تکمیل‌شده در ماه:</span>
                      <span className="font-bold text-[#2E3573] tabular-nums">
                        {toPersianDigits(emptySlotsFilled)} نوبت
                      </span>
                    </div>
                    <input
                      type="range"
                      min={4}
                      max={40}
                      step={2}
                      value={emptySlotsFilled}
                      onChange={(e) => setEmptySlotsFilled(Number(e.target.value))}
                      className="w-full accent-[#2E3573] cursor-pointer"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="text-[#4E4660]">میانگین مبلغ هر خدمت (فرضی):</span>
                      <span className="font-bold text-[#2E3573] tabular-nums">
                        {toPersianDigits(avgTicketThousand)} هزار تومان
                      </span>
                    </div>
                    <input
                      type="range"
                      min={150}
                      max={900}
                      step={50}
                      value={avgTicketThousand}
                      onChange={(e) => setAvgTicketThousand(Number(e.target.value))}
                      className="w-full accent-[#2E3573] cursor-pointer"
                    />
                  </div>
                </div>

                <div className="md:col-span-5 rounded-xl bg-gradient-to-l from-[#472C70] to-[#2E3573] text-white p-4 space-y-1.5">
                  <div className="text-[11px] text-[#E7D8B9] font-semibold">
                    درآمد اضافی بدون تغییر اجاره و هزینه ثابت
                  </div>
                  <div className="text-xl font-black tabular-nums">
                    +{toPersianDigits(extraMonthlyRevenueMillion)} میلیون تومان / ماه
                  </div>
                  <p className="text-[11px] text-[#F3EEF9]/85 leading-relaxed">
                    هزینه‌های ثابت سالن بین نوبت‌های بیشتری سرشکن شده و ارزش افزوده واقعی افزایش می‌یابد.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
