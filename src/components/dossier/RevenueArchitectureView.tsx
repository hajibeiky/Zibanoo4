import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  Percent,
  Crown,
  Megaphone,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  SlidersHorizontal,
  XCircle,
  CheckCircle2
} from 'lucide-react';
import {
  SELECTED_REVENUE_MODELS,
  REVENUE_JUSTIFICATIONS,
  EXCLUDED_REVENUE_MODELS,
  RevenueStreamModel
} from './phase2Data';

const REVENUE_ICONS: Record<RevenueStreamModel['id'], React.ComponentType<{ className?: string }>> = {
  commission: Percent,
  subscription: Crown,
  advertising: Megaphone
};

const toPersianDigits = (val: number | string) =>
  String(val).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);

export const RevenueArchitectureView: React.FC = () => {
  const [selectedId, setSelectedId] = useState<RevenueStreamModel['id']>('commission');
  const [showExcluded, setShowExcluded] = useState<boolean>(false);
  const [showSimulator, setShowSimulator] = useState<boolean>(false);

  // Hypothetical sensitivity inputs (explicitly labeled as hypothetical outside PDF)
  const [monthlyBookings, setMonthlyBookings] = useState<number>(300);
  const [avgTicketThousand, setAvgTicketThousand] = useState<number>(400);
  const [commissionRate, setCommissionRate] = useState<number>(8);
  const [subscribedSalons, setSubscribedSalons] = useState<number>(15);
  const [subFeeThousand, setSubFeeThousand] = useState<number>(450);

  const shouldReduceMotion = useReducedMotion();

  const activeModel =
    SELECTED_REVENUE_MODELS.find((m) => m.id === selectedId) || SELECTED_REVENUE_MODELS[0];

  const variableRevenueThousand = Math.round(
    monthlyBookings * avgTicketThousand * (commissionRate / 100)
  );
  const fixedRevenueThousand = subscribedSalons * subFeeThousand;
  const totalRevenueThousand = variableRevenueThousand + fixedRevenueThousand;
  const fixedShare =
    totalRevenueThousand > 0
      ? Math.round((fixedRevenueThousand / totalRevenueThousand) * 100)
      : 0;
  const variableShare = 100 - fixedShare;

  return (
    <div className="space-y-6">
      {/* 1. Three Selected Revenue Models (Compact Cards + Synchronized Rationale) */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-extrabold text-[#241C33]">
            سه مدل درآمدی انتخاب‌شده زیبانو (مارکت‌پلیس دوسویه)
          </h4>
          <span className="text-xs text-[#645B75]">
            روی هر مدل کلیک کنید تا توجیه اقتصادی آن را ببینید
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {SELECTED_REVENUE_MODELS.map((model) => {
            const Icon = REVENUE_ICONS[model.id];
            const isSelected = model.id === selectedId;
            return (
              <button
                key={model.id}
                type="button"
                onClick={() => setSelectedId(model.id)}
                className={`text-right rounded-2xl p-4 border transition-all flex flex-col justify-between gap-3 cursor-pointer ${
                  isSelected
                    ? 'bg-[#472C70] text-white border-[#472C70] shadow-sm'
                    : 'bg-[#FAF8FB] text-[#241C33] border-[#EAE4F2] hover:bg-[#F3EEF9]/70'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      isSelected
                        ? 'bg-[#E7D8B9] text-[#241C33]'
                        : 'bg-white text-[#472C70] border border-[#EAE4F2]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <span
                    className={`text-[11px] font-bold ${
                      isSelected ? 'text-[#E7D8B9]' : 'text-[#9C7840]'
                    }`}
                  >
                    {model.revenueNature}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className={`text-sm font-extrabold ${isSelected ? 'text-white' : 'text-[#241C33]'}`}>
                    {model.title}
                  </div>
                  <div className={`text-[11px] ${isSelected ? 'text-[#D8CCEC]' : 'text-[#645B75]'}`}>
                    {model.englishLabel}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeModel.id}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="rounded-2xl border border-[#EAE4F2] bg-white p-5 grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <div className="space-y-1.5">
              <div className="text-xs font-bold text-[#472C70]">تعریف مدل درآمدی</div>
              <p className="text-xs sm:text-sm text-[#241C33] leading-relaxed">
                {activeModel.description}
              </p>
            </div>
            <div className="rounded-xl bg-[#FAF8FB] border border-[#EAE4F2] p-3.5 space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9C7840]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>چرا این مدل برای زیبانو مناسب است؟</span>
              </div>
              <p className="text-xs sm:text-sm text-[#4E4660] leading-relaxed">
                {activeModel.rationale}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 2. Economic Market Fit & Financial Sustainability */}
      <div className="rounded-2xl border border-[#EAE4F2] bg-[#FAF8FB] p-5 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold text-[#2E3573]">
          <ShieldCheck className="w-4 h-4" />
          <span>توجیه اقتصادی تناسب مدل درآمدی با رفتار بازار هدف</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {REVENUE_JUSTIFICATIONS.map((item) => (
            <div
              key={item.id}
              className="rounded-xl bg-white border border-[#EAE4F2] p-4 space-y-1.5"
            >
              <div className="text-xs font-extrabold text-[#472C70]">{item.title}</div>
              <p className="text-xs text-[#4E4660] leading-relaxed">{item.summary}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Expandable Non-Selected Models + Optional Hypothetical Simulator */}
      <div className="space-y-3">
        {/* Accordion 1: Excluded Models */}
        <div className="rounded-2xl border border-[#EAE4F2] bg-white overflow-hidden">
          <button
            type="button"
            onClick={() => setShowExcluded((prev) => !prev)}
            aria-expanded={showExcluded}
            className="w-full px-5 py-4 flex items-center justify-between gap-3 text-right hover:bg-[#FAF8FB] transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <XCircle className="w-4 h-4 text-[#B76E79] shrink-0" />
              <span className="text-xs sm:text-sm font-bold text-[#241C33]">
                ۳ مدل درآمدی که از میان ۱۲ مدل برای فاز فعلی انتخاب نشده‌اند
              </span>
            </div>
            <span className="text-xs font-semibold text-[#5A3E8C] inline-flex items-center gap-1 shrink-0">
              <span>{showExcluded ? 'بستن' : 'مشاهده دلایل'}</span>
              {showExcluded ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </span>
          </button>

          <AnimatePresence initial={false}>
            {showExcluded && (
              <motion.div
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="px-5 pb-5 pt-2 border-t border-[#EAE4F2] grid grid-cols-1 md:grid-cols-3 gap-3">
                  {EXCLUDED_REVENUE_MODELS.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl bg-[#F9EBEE]/60 border border-[#F2D5DC] p-3.5 space-y-1.5"
                    >
                      <div className="text-xs font-extrabold text-[#9E4456]">{item.title}</div>
                      <p className="text-xs text-[#7A3544] leading-relaxed">{item.reason}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Accordion 2: Hypothetical Interactive Revenue Mix Simulator */}
        <div className="rounded-2xl border border-[#EAE4F2] bg-white overflow-hidden">
          <button
            type="button"
            onClick={() => setShowSimulator((prev) => !prev)}
            aria-expanded={showSimulator}
            className="w-full px-5 py-4 flex items-center justify-between gap-3 text-right hover:bg-[#FAF8FB] transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <SlidersHorizontal className="w-4 h-4 text-[#472C70] shrink-0" />
              <span className="text-xs sm:text-sm font-bold text-[#241C33]">
                شبیه‌ساز ترکیب جریان درآمدی ثابت و پویا (اطلاعات فرضی و پیشنهادی)
              </span>
            </div>
            <span className="text-xs font-semibold text-[#5A3E8C] inline-flex items-center gap-1 shrink-0">
              <span>{showSimulator ? 'بستن شبیه‌ساز' : 'باز کردن شبیه‌ساز'}</span>
              {showSimulator ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </span>
          </button>

          <AnimatePresence initial={false}>
            {showSimulator && (
              <motion.div
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="px-5 pb-5 pt-3 border-t border-[#EAE4F2] space-y-4">
                  <div className="rounded-xl bg-[#F7F1E5] border border-[#E7D8B9] px-3.5 py-2 text-[11px] text-[#6D4E1D] font-medium">
                    توجه: این بخش یک ابزار فرضی تکمیلی خارج از اعداد قطعی PDF است تا اثر ترکیبی کمیسیون (پویا) و اشتراک (ثابت) را بر پایداری جریان نقدینگی نشان دهد.
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                    <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs">
                          <span className="text-[#4E4660]">رزرو موفق ماهانه (فرضی):</span>
                          <span className="font-bold text-[#472C70] tabular-nums">
                            {toPersianDigits(monthlyBookings)} نوبت
                          </span>
                        </div>
                        <input
                          type="range"
                          min={50}
                          max={1000}
                          step={50}
                          value={monthlyBookings}
                          onChange={(e) => setMonthlyBookings(Number(e.target.value))}
                          className="w-full accent-[#472C70] cursor-pointer"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs">
                          <span className="text-[#4E4660]">میانگین مبلغ رزرو (فرضی):</span>
                          <span className="font-bold text-[#472C70] tabular-nums">
                            {toPersianDigits(avgTicketThousand)} هزار تومان
                          </span>
                        </div>
                        <input
                          type="range"
                          min={200}
                          max={900}
                          step={50}
                          value={avgTicketThousand}
                          onChange={(e) => setAvgTicketThousand(Number(e.target.value))}
                          className="w-full accent-[#472C70] cursor-pointer"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs">
                          <span className="text-[#4E4660]">نرخ کمیسیون (از فاز اول):</span>
                          <span className="font-bold text-[#472C70] tabular-nums">
                            {toPersianDigits(commissionRate)}٪
                          </span>
                        </div>
                        <input
                          type="range"
                          min={5}
                          max={10}
                          step={1}
                          value={commissionRate}
                          onChange={(e) => setCommissionRate(Number(e.target.value))}
                          className="w-full accent-[#472C70] cursor-pointer"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs">
                          <span className="text-[#4E4660]">سالن‌های با اشتراک ویژه (فرضی):</span>
                          <span className="font-bold text-[#2E3573] tabular-nums">
                            {toPersianDigits(subscribedSalons)} سالن × {toPersianDigits(subFeeThousand)} هزار
                          </span>
                        </div>
                        <input
                          type="range"
                          min={0}
                          max={60}
                          step={5}
                          value={subscribedSalons}
                          onChange={(e) => setSubscribedSalons(Number(e.target.value))}
                          className="w-full accent-[#2E3573] cursor-pointer"
                        />
                      </div>
                    </div>

                    <div className="lg:col-span-5 rounded-2xl bg-[#FAF8FB] border border-[#EAE4F2] p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#645B75]">برآورد کل جریان ماهانه (فرضی)</span>
                        <span className="text-base font-black text-[#472C70] tabular-nums">
                          {toPersianDigits((totalRevenueThousand / 1000).toFixed(2))} میلیون تومان
                        </span>
                      </div>

                      <div className="h-6 rounded-lg overflow-hidden flex bg-white border border-[#EAE4F2]">
                        <div
                          className="bg-[#472C70] text-white text-[10px] font-bold flex items-center justify-center tabular-nums"
                          style={{ width: `${variableShare}%` }}
                        >
                          {variableShare >= 22 && `کمیسیون ${toPersianDigits(variableShare)}٪`}
                        </div>
                        <div
                          className="bg-[#C8A262] text-[#241C33] text-[10px] font-bold flex items-center justify-center tabular-nums"
                          style={{ width: `${fixedShare}%` }}
                        >
                          {fixedShare >= 22 && `اشتراک ${toPersianDigits(fixedShare)}٪`}
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-[#4E4660] tabular-nums">
                        <span>پویا (کمیسیون): {toPersianDigits((variableRevenueThousand / 1000).toFixed(2))} م</span>
                        <span>ثابت (اشتراک): {toPersianDigits((fixedRevenueThousand / 1000).toFixed(2))} م</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
