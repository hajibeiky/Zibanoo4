import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Clock, TrendingDown, Info, ArrowDownLeft } from 'lucide-react';
import { TIME_COST_STEPS } from './dossierData';

type ChartMode = 'steps' | 'states' | 'friction';
type StateFocus = 'traditional' | 'zibano';

const TRADITIONAL_TOTAL = TIME_COST_STEPS.reduce((acc, s) => acc + s.traditionalMinutes, 0); // 120 min
const ZIBANO_TOTAL = TIME_COST_STEPS.reduce((acc, s) => acc + s.zibanoMinutes, 0); // 9 min
const REDUCTION_PCT = 92; // Preserved directly from original dossier text ("حدود ۹۲٪")

const toPersianDigits = (val: number | string) =>
  String(val).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);

export const TimeCostComparisonChart: React.FC = () => {
  const [mode, setMode] = useState<ChartMode>('steps');
  const [selectedStepId, setSelectedStepId] = useState<string>(TIME_COST_STEPS[0].id);
  const [stateFocus, setStateFocus] = useState<StateFocus>('zibano');
  const shouldReduceMotion = useReducedMotion();

  const activeStep =
    TIME_COST_STEPS.find((s) => s.id === selectedStepId) || TIME_COST_STEPS[0];

  const maxStepMinutes = Math.max(
    ...TIME_COST_STEPS.map((s) => s.traditionalMinutes)
  );

  return (
    <div className="space-y-6">
      {/* Mode Switcher + Legend */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#EAE4F2]">
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-sm bg-[#B76E79] inline-block" />
            <span className="text-[#4E4660] font-medium">روش فعلی (سنتی)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-sm bg-[#472C70] inline-block" />
            <span className="text-[#4E4660] font-medium">پلتفرم زیبانو</span>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="حالت نمایش نمودار زمان و هزینه"
          className="inline-flex items-center p-1 rounded-xl bg-[#F3EEF9] border border-[#D8CCEC] self-start sm:self-auto"
        >
          {(
            [
              { id: 'steps', label: 'تفکیک مراحل' },
              { id: 'states', label: 'مقایسه دو وضعیت' },
              { id: 'friction', label: 'کاهش تماس و تردد' }
            ] as const
          ).map((item) => {
            const active = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMode(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#472C70] text-white shadow-sm'
                    : 'text-[#645B75] hover:text-[#472C70]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mode 1: Step-by-step Interactive Comparison */}
      {mode === 'steps' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7 rounded-2xl border border-[#EAE4F2] bg-[#FAF8FB] p-4 sm:p-5 space-y-3.5">
            {TIME_COST_STEPS.map((step) => {
              const tradScale = step.traditionalMinutes / maxStepMinutes;
              const zibScale =
                step.zibanoMinutes === 0
                  ? 0.02
                  : Math.max(0.05, step.zibanoMinutes / maxStepMinutes);
              const isSelected = step.id === selectedStepId;

              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setSelectedStepId(step.id)}
                  className={`w-full text-right rounded-xl p-3.5 border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-white border-[#5A3E8C]/45 shadow-sm'
                      : 'bg-white/80 border-[#EAE4F2] hover:border-[#D8CCEC]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="text-xs sm:text-sm font-bold text-[#241C33]">
                      {step.stage}
                    </span>
                    <span className="text-[11px] font-semibold text-[#2E3573] tabular-nums">
                      صرفه‌جویی {toPersianDigits(step.traditionalMinutes - step.zibanoMinutes)} دقیقه
                    </span>
                  </div>

                  {/* Traditional Bar (GPU-composited scaleX) */}
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2.5">
                      <span className="w-12 text-[11px] text-[#9E4456] font-medium shrink-0">
                        سنتی
                      </span>
                      <div className="flex-1 h-3 rounded-full bg-[#F9EBEE] overflow-hidden">
                        <motion.div
                          className="h-full w-full rounded-full bg-[#B76E79]"
                          style={{ transformOrigin: 'right center' }}
                          initial={shouldReduceMotion ? { scaleX: tradScale } : { scaleX: 0 }}
                          animate={{ scaleX: tradScale }}
                          transition={
                            shouldReduceMotion
                              ? { duration: 0 }
                              : { duration: 0.4, ease: 'easeOut' }
                          }
                        />
                      </div>
                      <span className="w-16 text-left text-[11px] font-bold text-[#9E4456] tabular-nums shrink-0">
                        {toPersianDigits(step.traditionalMinutes)} دقیقه
                      </span>
                    </div>

                    {/* Zibano Bar (GPU-composited scaleX) */}
                    <div className="flex items-center gap-2.5">
                      <span className="w-12 text-[11px] text-[#472C70] font-medium shrink-0">
                        زیبانو
                      </span>
                      <div className="flex-1 h-3 rounded-full bg-[#F3EEF9] overflow-hidden">
                        <motion.div
                          className="h-full w-full rounded-full bg-[#472C70]"
                          style={{ transformOrigin: 'right center' }}
                          initial={shouldReduceMotion ? { scaleX: zibScale } : { scaleX: 0 }}
                          animate={{ scaleX: zibScale }}
                          transition={
                            shouldReduceMotion
                              ? { duration: 0 }
                              : { duration: 0.4, ease: 'easeOut', delay: 0.06 }
                          }
                        />
                      </div>
                      <span className="w-16 text-left text-[11px] font-bold text-[#472C70] tabular-nums shrink-0">
                        {toPersianDigits(step.zibanoMinutes)} دقیقه
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Synchronized Step Explanation */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep.id}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="lg:col-span-5 rounded-2xl border border-[#EAE4F2] bg-white p-5 space-y-4"
            >
              <div className="pb-3 border-b border-[#EAE4F2]">
                <div className="text-[11px] font-semibold text-[#9C7840]">
                  جزئیات مرحله انتخاب‌شده
                </div>
                <h4 className="text-base font-extrabold text-[#241C33] mt-0.5">
                  {activeStep.stage}
                </h4>
              </div>

              <div className="divide-y divide-[#EAE4F2] text-xs leading-relaxed">
                <div className="pb-3.5 space-y-1">
                  <div className="font-bold text-[#9E4456]">
                    در الگوی سنتی ({toPersianDigits(activeStep.traditionalMinutes)} دقیقه)
                  </div>
                  <p className="text-[#645B75]">{activeStep.traditionalLabel}</p>
                </div>

                <div className="pt-3.5 space-y-1">
                  <div className="font-bold text-[#472C70]">
                    در پلتفرم زیبانو ({toPersianDigits(activeStep.zibanoMinutes)} دقیقه)
                  </div>
                  <p className="text-[#4E4660]">{activeStep.zibanoLabel}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-[#EAE4F2] flex items-center justify-between text-xs">
                <span className="text-[#645B75]">مجموع کل هماهنگی:</span>
                <span className="font-extrabold text-[#472C70] tabular-nums">
                  {toPersianDigits(TRADITIONAL_TOTAL)} ← {toPersianDigits(ZIBANO_TOTAL)} دقیقه
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {/* Mode 2: Two Selectable States Side by Side */}
      {mode === 'states' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7 rounded-2xl border border-[#EAE4F2] bg-[#FAF8FB] p-5 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setStateFocus('traditional')}
                className={`text-right rounded-xl p-4 border transition-all cursor-pointer space-y-1.5 ${
                  stateFocus === 'traditional'
                    ? 'bg-[#8C4D65] text-white border-[#8C4D65] shadow-sm'
                    : 'bg-white text-[#241C33] border-[#EAE4F2] hover:border-[#B76E79]'
                }`}
              >
                <div
                  className={`text-xs font-semibold ${
                    stateFocus === 'traditional' ? 'text-[#F9EBEE]' : 'text-[#9E4456]'
                  }`}
                >
                  وضعیت اول · روش فعلی جست‌وجو
                </div>
                <div className="text-2xl font-extrabold tabular-nums">
                  {toPersianDigits(TRADITIONAL_TOTAL)} دقیقه
                </div>
                <div
                  className={`text-[11px] ${
                    stateFocus === 'traditional' ? 'text-white/90' : 'text-[#645B75]'
                  }`}
                >
                  حدود ۲ ساعت جست‌وجو و تماس پراکنده
                </div>
              </button>

              <button
                type="button"
                onClick={() => setStateFocus('zibano')}
                className={`text-right rounded-xl p-4 border transition-all cursor-pointer space-y-1.5 ${
                  stateFocus === 'zibano'
                    ? 'bg-[#472C70] text-white border-[#472C70] shadow-sm'
                    : 'bg-white text-[#241C33] border-[#EAE4F2] hover:border-[#5A3E8C]/40'
                }`}
              >
                <div
                  className={`text-xs font-semibold ${
                    stateFocus === 'zibano' ? 'text-[#E7D8B9]' : 'text-[#5A3E8C]'
                  }`}
                >
                  وضعیت دوم · استفاده از زیبانو
                </div>
                <div className="text-2xl font-extrabold tabular-nums">
                  {toPersianDigits(ZIBANO_TOTAL)} دقیقه
                </div>
                <div
                  className={`text-[11px] ${
                    stateFocus === 'zibano' ? 'text-white/90' : 'text-[#645B75]'
                  }`}
                >
                  کاهش حدود {toPersianDigits(REDUCTION_PCT)}٪ زمان هماهنگی
                </div>
              </button>
            </div>

            {/* Proportional Comparison Bars (GPU-composited scaleX) */}
            <div className="space-y-3 bg-white rounded-xl p-4 border border-[#EAE4F2]">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-[#9E4456]">فرایند سنتی</span>
                  <span className="tabular-nums text-[#9E4456]">
                    {toPersianDigits(TRADITIONAL_TOTAL)} دقیقه
                  </span>
                </div>
                <div className="h-4 w-full rounded-lg bg-[#F9EBEE] overflow-hidden">
                  <motion.div
                    className="h-full w-full rounded-lg bg-[#B76E79]"
                    style={{ transformOrigin: 'right center' }}
                    initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.45 }}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-[#472C70]">فرایند یکپارچه زیبانو</span>
                  <span className="tabular-nums text-[#472C70]">
                    {toPersianDigits(ZIBANO_TOTAL)} دقیقه
                  </span>
                </div>
                <div className="h-4 w-full rounded-lg bg-[#F3EEF9] overflow-hidden">
                  <motion.div
                    className="h-full w-full rounded-lg bg-[#472C70]"
                    style={{ transformOrigin: 'right center' }}
                    initial={
                      shouldReduceMotion
                        ? { scaleX: ZIBANO_TOTAL / TRADITIONAL_TOTAL }
                        : { scaleX: 0 }
                    }
                    animate={{ scaleX: ZIBANO_TOTAL / TRADITIONAL_TOTAL }}
                    transition={
                      shouldReduceMotion ? { duration: 0 } : { duration: 0.45, delay: 0.08 }
                    }
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Synchronized Explanation Beside Chart */}
          <AnimatePresence mode="wait">
            <motion.div
              key={stateFocus}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="lg:col-span-5 rounded-2xl border border-[#EAE4F2] bg-white p-5 space-y-3"
            >
              {stateFocus === 'traditional' ? (
                <>
                  <div className="text-xs font-bold text-[#9E4456]">
                    تحلیل وضعیت فعلی (سنتی)
                  </div>
                  <h4 className="text-base font-extrabold text-[#241C33]">
                    پراکندگی اطلاعات و هماهنگی دستی
                  </h4>
                  <p className="text-xs sm:text-sm text-[#645B75] leading-relaxed">
                    مشتری برای یافتن سالن مناسب ناچار به جست‌وجو در پیج‌های پراکنده، ذخیره دستی عکس‌ها، تماس تلفنی با چند سالن برای استعلام قیمت و زمان آزاد و تحمل ریسک رفت‌وآمد غیربهینه است.
                  </p>
                </>
              ) : (
                <>
                  <div className="text-xs font-bold text-[#472C70] inline-flex items-center gap-1.5">
                    <TrendingDown className="w-3.5 h-3.5 text-[#9C7840]" />
                    <span>تحلیل وضعیت با زیبانو</span>
                  </div>
                  <h4 className="text-base font-extrabold text-[#241C33]">
                    کوتاه شدن مسیر انتخاب و رزرو
                  </h4>
                  <p className="text-xs sm:text-sm text-[#645B75] leading-relaxed">
                    تجمیع فیلتر شهر و خدمت، جدول مقایسه تعرفه و نمونه‌کار، پیش‌نمایش در شبیه‌ساز زیبایی و تقویم رزرو آنلاین زمان هماهنگی را از حدود ۱۲۰ دقیقه به ۹ دقیقه کاهش می‌دهد.
                  </p>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {/* Mode 3: Risk, Calls & Commute Cost */}
      {mode === 'friction' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-[#EAE4F2] bg-[#FAF8FB] p-5 space-y-2">
            <div className="text-xs font-bold text-[#472C70] flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#9C7840]" />
              <span>حذف تماس‌های مکرر</span>
            </div>
            <p className="text-xs text-[#645B75] leading-relaxed">
              تبدیل ۳ تا ۵ تماس تلفنی برای پرس‌وجوی قیمت و ساعت آزاد به مشاهده لحظه‌ای تعرفه و سانس خالی در پروفایل سالن.
            </p>
            <div className="pt-2 text-xs font-bold text-[#2E3573] flex items-center gap-1 tabular-nums">
              <ArrowDownLeft className="w-3.5 h-3.5 text-[#472C70]" />
              <span>۱۵ دقیقه ← ۲ دقیقه</span>
            </div>
          </div>

          <div className="rounded-2xl border border-[#EAE4F2] bg-[#FAF8FB] p-5 space-y-2">
            <div className="text-xs font-bold text-[#472C70]">کاهش ریسک نارضایتی</div>
            <p className="text-xs text-[#645B75] leading-relaxed">
              پیش‌نمایش مدل روی تصویر شخصی در شبیه‌ساز زیبایی و بررسی نمونه‌کار تفکیک‌شده پیش از مراجعه، هزینه پشیمانی از انتخاب نادرست را کاهش می‌دهد.
            </p>
            <div className="pt-2 text-xs font-bold text-[#2E3573]">
              انتخاب آگاهانه پیش از رزرو
            </div>
          </div>

          <div className="rounded-2xl border border-[#EAE4F2] bg-[#FAF8FB] p-5 space-y-2">
            <div className="text-xs font-bold text-[#472C70]">بهینه‌سازی هزینه تردد</div>
            <p className="text-xs text-[#645B75] leading-relaxed">
              مسیریابی شفاف با برآورد فاصله برای مراجعه حضوری یا حذف کامل رفت‌وآمد از طریق درخواست «خدمات در محل» با تعرفه مشخص ایاب‌وذهاب.
            </p>
            <div className="pt-2 text-xs font-bold text-[#2E3573]">
              حذف رفت‌وآمدهای بی‌نتیجه
            </div>
          </div>
        </div>
      )}

      {/* Honest Analytical Estimate Disclosure */}
      <div className="rounded-xl bg-[#EAF1F9]/60 border border-[#D3E0F2] px-4 py-3 flex items-start gap-2.5 text-[11px] text-[#4E4660] leading-relaxed">
        <Info className="w-4 h-4 text-[#2E3573] shrink-0 mt-0.5" />
        <span>
          <strong>توضیح روش‌شناختی:</strong> ارقام مقایسه‌ای بالا برآورد تحلیلی مراحل هماهنگی بر پایه سناریوی نمونه کاربر هستند و به عنوان داده اندازه‌گیری‌شده زنده از کاربران واقعی ارائه نشده‌اند.
        </span>
      </div>
    </div>
  );
};
