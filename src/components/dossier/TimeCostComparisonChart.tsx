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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-purple-900/10">
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-sm bg-rose-500/85 inline-block" />
            <span className="text-slate-700 font-medium">روش فعلی (سنتی)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-sm bg-[#2a0e44] inline-block" />
            <span className="text-slate-700 font-medium">پلتفرم زیبانو</span>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="حالت نمایش نمودار زمان و هزینه"
          className="inline-flex items-center p-1 rounded-xl bg-purple-50 border border-purple-900/10 self-start sm:self-auto"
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
                    ? 'bg-[#2a0e44] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#2a0e44]'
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
          <div className="lg:col-span-7 rounded-2xl border border-purple-900/10 bg-[#FAF8F5] p-4 sm:p-5 space-y-3.5">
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
                      ? 'bg-white border-[#3b185f]/35 shadow-sm'
                      : 'bg-white/75 border-slate-200/80 hover:border-purple-900/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="text-xs sm:text-sm font-bold text-[#2a0e44]">
                      {step.stage}
                    </span>
                    <span className="text-[11px] font-semibold text-emerald-700 tabular-nums">
                      صرفه‌جویی {toPersianDigits(step.traditionalMinutes - step.zibanoMinutes)} دقیقه
                    </span>
                  </div>

                  {/* Traditional Bar (GPU-composited scaleX) */}
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2.5">
                      <span className="w-12 text-[11px] text-rose-700 font-medium shrink-0">
                        سنتی
                      </span>
                      <div className="flex-1 h-3 rounded-full bg-rose-100/70 overflow-hidden">
                        <motion.div
                          className="h-full w-full rounded-full bg-rose-500/85"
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
                      <span className="w-16 text-left text-[11px] font-bold text-rose-800 tabular-nums shrink-0">
                        {toPersianDigits(step.traditionalMinutes)} دقیقه
                      </span>
                    </div>

                    {/* Zibano Bar (GPU-composited scaleX) */}
                    <div className="flex items-center gap-2.5">
                      <span className="w-12 text-[11px] text-[#3b185f] font-medium shrink-0">
                        زیبانو
                      </span>
                      <div className="flex-1 h-3 rounded-full bg-purple-100 overflow-hidden">
                        <motion.div
                          className="h-full w-full rounded-full bg-[#2a0e44]"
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
                      <span className="w-16 text-left text-[11px] font-bold text-[#2a0e44] tabular-nums shrink-0">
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
              className="lg:col-span-5 rounded-2xl border border-purple-900/12 bg-white p-5 space-y-4"
            >
              <div className="pb-3 border-b border-slate-100">
                <div className="text-[11px] font-semibold text-[#9a7414]">
                  جزئیات مرحله انتخاب‌شده
                </div>
                <h4 className="text-base font-extrabold text-[#2a0e44] mt-0.5">
                  {activeStep.stage}
                </h4>
              </div>

              <div className="divide-y divide-slate-100 text-xs leading-relaxed">
                <div className="pb-3.5 space-y-1">
                  <div className="font-bold text-rose-800">
                    در الگوی سنتی ({toPersianDigits(activeStep.traditionalMinutes)} دقیقه)
                  </div>
                  <p className="text-slate-600">{activeStep.traditionalLabel}</p>
                </div>

                <div className="pt-3.5 space-y-1">
                  <div className="font-bold text-[#2a0e44]">
                    در پلتفرم زیبانو ({toPersianDigits(activeStep.zibanoMinutes)} دقیقه)
                  </div>
                  <p className="text-slate-700">{activeStep.zibanoLabel}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-600">مجموع کل هماهنگی:</span>
                <span className="font-extrabold text-[#2a0e44] tabular-nums">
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
          <div className="lg:col-span-7 rounded-2xl border border-purple-900/10 bg-[#FAF8F5] p-5 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setStateFocus('traditional')}
                className={`text-right rounded-xl p-4 border transition-all cursor-pointer space-y-1.5 ${
                  stateFocus === 'traditional'
                    ? 'bg-rose-900 text-white border-rose-900 shadow-sm'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-rose-300'
                }`}
              >
                <div
                  className={`text-xs font-semibold ${
                    stateFocus === 'traditional' ? 'text-rose-200' : 'text-rose-700'
                  }`}
                >
                  وضعیت اول · روش فعلی جست‌وجو
                </div>
                <div className="text-2xl font-extrabold tabular-nums">
                  {toPersianDigits(TRADITIONAL_TOTAL)} دقیقه
                </div>
                <div
                  className={`text-[11px] ${
                    stateFocus === 'traditional' ? 'text-rose-100/90' : 'text-slate-500'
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
                    ? 'bg-[#2a0e44] text-white border-[#2a0e44] shadow-sm'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-[#3b185f]/40'
                }`}
              >
                <div
                  className={`text-xs font-semibold ${
                    stateFocus === 'zibano' ? 'text-[#f4d571]' : 'text-[#3b185f]'
                  }`}
                >
                  وضعیت دوم · استفاده از زیبانو
                </div>
                <div className="text-2xl font-extrabold tabular-nums">
                  {toPersianDigits(ZIBANO_TOTAL)} دقیقه
                </div>
                <div
                  className={`text-[11px] ${
                    stateFocus === 'zibano' ? 'text-purple-100/90' : 'text-slate-500'
                  }`}
                >
                  کاهش حدود {toPersianDigits(REDUCTION_PCT)}٪ زمان هماهنگی
                </div>
              </button>
            </div>

            {/* Proportional Comparison Bars (GPU-composited scaleX) */}
            <div className="space-y-3 bg-white rounded-xl p-4 border border-slate-200/80">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-rose-800">فرایند سنتی</span>
                  <span className="tabular-nums text-rose-800">
                    {toPersianDigits(TRADITIONAL_TOTAL)} دقیقه
                  </span>
                </div>
                <div className="h-4 w-full rounded-lg bg-rose-100/70 overflow-hidden">
                  <motion.div
                    className="h-full w-full rounded-lg bg-rose-500"
                    style={{ transformOrigin: 'right center' }}
                    initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.45 }}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-[#2a0e44]">فرایند یکپارچه زیبانو</span>
                  <span className="tabular-nums text-[#2a0e44]">
                    {toPersianDigits(ZIBANO_TOTAL)} دقیقه
                  </span>
                </div>
                <div className="h-4 w-full rounded-lg bg-purple-100 overflow-hidden">
                  <motion.div
                    className="h-full w-full rounded-lg bg-[#2a0e44]"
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
              className="lg:col-span-5 rounded-2xl border border-purple-900/12 bg-white p-5 space-y-3"
            >
              {stateFocus === 'traditional' ? (
                <>
                  <div className="text-xs font-bold text-rose-800">
                    تحلیل وضعیت فعلی (سنتی)
                  </div>
                  <h4 className="text-base font-extrabold text-slate-900">
                    پراکندگی اطلاعات و هماهنگی دستی
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    مشتری برای یافتن سالن مناسب ناچار به جست‌وجو در پیج‌های پراکنده، ذخیره دستی عکس‌ها، تماس تلفنی با چند سالن برای استعلام قیمت و زمان آزاد و تحمل ریسک رفت‌وآمد غیربهینه است.
                  </p>
                </>
              ) : (
                <>
                  <div className="text-xs font-bold text-[#3b185f] inline-flex items-center gap-1.5">
                    <TrendingDown className="w-3.5 h-3.5 text-[#b58d1e]" />
                    <span>تحلیل وضعیت با زیبانو</span>
                  </div>
                  <h4 className="text-base font-extrabold text-[#2a0e44]">
                    کوتاه شدن مسیر انتخاب و رزرو
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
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
          <div className="rounded-2xl border border-purple-900/10 bg-[#FAF8F5] p-5 space-y-2">
            <div className="text-xs font-bold text-[#3b185f] flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#b58d1e]" />
              <span>حذف تماس‌های مکرر</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              تبدیل ۳ تا ۵ تماس تلفنی برای پرس‌وجوی قیمت و ساعت آزاد به مشاهده لحظه‌ای تعرفه و سانس خالی در پروفایل سالن.
            </p>
            <div className="pt-2 text-xs font-bold text-[#2a0e44] flex items-center gap-1 tabular-nums">
              <ArrowDownLeft className="w-3.5 h-3.5 text-emerald-600" />
              <span>۱۵ دقیقه ← ۲ دقیقه</span>
            </div>
          </div>

          <div className="rounded-2xl border border-purple-900/10 bg-[#FAF8F5] p-5 space-y-2">
            <div className="text-xs font-bold text-[#3b185f]">کاهش ریسک نارضایتی</div>
            <p className="text-xs text-slate-600 leading-relaxed">
              پیش‌نمایش مدل روی تصویر شخصی در شبیه‌ساز زیبایی و بررسی نمونه‌کار تفکیک‌شده پیش از مراجعه، هزینه پشیمانی از انتخاب نادرست را کاهش می‌دهد.
            </p>
            <div className="pt-2 text-xs font-bold text-[#2a0e44]">
              انتخاب آگاهانه پیش از رزرو
            </div>
          </div>

          <div className="rounded-2xl border border-purple-900/10 bg-[#FAF8F5] p-5 space-y-2">
            <div className="text-xs font-bold text-[#3b185f]">بهینه‌سازی هزینه تردد</div>
            <p className="text-xs text-slate-600 leading-relaxed">
              مسیریابی شفاف با برآورد فاصله برای مراجعه حضوری یا حذف کامل رفت‌وآمد از طریق درخواست «خدمات در محل» با تعرفه مشخص ایاب‌وذهاب.
            </p>
            <div className="pt-2 text-xs font-bold text-[#2a0e44]">
              حذف رفت‌وآمدهای بی‌نتیجه
            </div>
          </div>
        </div>
      )}

      {/* Honest Analytical Estimate Disclosure */}
      <div className="rounded-xl bg-slate-50 border border-slate-200/90 px-4 py-3 flex items-start gap-2.5 text-[11px] text-slate-600 leading-relaxed">
        <Info className="w-4 h-4 text-[#3b185f] shrink-0 mt-0.5" />
        <span>
          <strong>توضیح روش‌شناختی:</strong> ارقام مقایسه‌ای بالا برآورد تحلیلی مراحل هماهنگی بر پایه سناریوی نمونه کاربر هستند و به عنوان داده اندازه‌گیری‌شده زنده از کاربران واقعی ارائه نشده‌اند.
        </span>
      </div>
    </div>
  );
};
