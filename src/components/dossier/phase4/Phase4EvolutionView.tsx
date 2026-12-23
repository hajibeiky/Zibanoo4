import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  GitCompare,
  LayoutDashboard,
  Sparkles,
  SlidersHorizontal,
  Gauge,
  Clock,
  Ban,
  RefreshCw
} from 'lucide-react';
import {
  MODIFIED_SCENARIOS,
  DEFERRED_SCENARIOS,
  NEW_ADDED_SCENARIOS,
  EVOLUTION_CLOSING_RESULT,
  DeferredStatusType,
  NewScenarioItem
} from './phase4Data';

const NEW_SCENARIO_ICONS: Record<
  NewScenarioItem['iconKey'],
  React.ComponentType<{ className?: string }>
> = {
  compare: GitCompare,
  panel: LayoutDashboard,
  simulator: Sparkles,
  admin: SlidersHorizontal,
  quota: Gauge
};

const DEFERRED_STATUS_STYLE: Record<
  DeferredStatusType,
  { color: string; bg: string; Icon: React.ComponentType<{ className?: string }> }
> = {
  'به‌تعویق‌افتاده': { color: '#9C7840', bg: '#F7F1E5', Icon: Clock },
  'خارج از محدوده فعلی': { color: '#645B75', bg: '#F4F2F7', Icon: Ban },
  'بازطراحی‌شده': { color: '#472C70', bg: '#F3EEF9', Icon: RefreshCw }
};

export const Phase4EvolutionView: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [expandedModId, setExpandedModId] = useState<string | null>(null);
  const [expandedDeferredId, setExpandedDeferredId] = useState<string | null>('def-1');

  return (
    <div className="space-y-8">
      {/* 2.1 Before & After Cards: سناریوهای تعدیل‌شده و بازطراحی‌شده */}
      <section className="space-y-4">
        <div className="space-y-1">
          <div className="text-xs font-bold text-[#9C7840] tabular-nums">
            زیربخش ۲.۱ · مقایسه قبل و بعد
          </div>
          <h3 className="text-base sm:text-lg font-extrabold text-[#241C33]">
            سناریوهای تعدیل‌شده و بازطراحی‌شده
          </h3>
          <p className="text-xs text-[#645B75]">
            با پیشرفت پروژه و شناخت بهتر نیازهای احتمالی کاربران، ۴ سناریوی اولیه به شکل زیر بازطراحی شدند.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
          {MODIFIED_SCENARIOS.map((item) => {
            const isExpanded = expandedModId === item.id;
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-[#EAE4F2] bg-white p-5 space-y-4 hover:border-[#D8CCEC] transition-colors"
              >
                <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#EAE4F2]">
                  <div>
                    <div className="text-[11px] font-bold text-[#9C7840] tabular-nums">
                      سناریو {item.order} · {item.reasonHint}
                    </div>
                    <h4 className="text-sm sm:text-base font-extrabold text-[#241C33] mt-0.5">
                      {item.title}
                    </h4>
                  </div>
                </div>

                {/* Before -> After horizontal flow */}
                <div className="grid grid-cols-1 sm:grid-cols-11 gap-2.5 items-stretch">
                  <div className="sm:col-span-5 rounded-xl bg-[#FAF8FB] border border-[#EAE4F2] p-3 space-y-1">
                    <div className="text-[11px] font-bold text-[#645B75]">وضعیت اولیه</div>
                    <p className="text-xs text-[#4E4660] leading-relaxed">
                      {item.beforeSummary}
                    </p>
                  </div>

                  <div className="sm:col-span-1 flex items-center justify-center text-[#C8A262]">
                    <ArrowLeft className="w-4 h-4 rotate-90 sm:rotate-0" />
                  </div>

                  <div className="sm:col-span-5 rounded-xl bg-[#F3EEF9] border border-[#D8CCEC] p-3 space-y-1">
                    <div className="text-[11px] font-bold text-[#472C70]">تغییر نهایی</div>
                    <p className="text-xs font-semibold text-[#241C33] leading-relaxed">
                      {item.afterSummary}
                    </p>
                  </div>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => setExpandedModId(isExpanded ? null : item.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#5A3E8C] hover:text-[#472C70] cursor-pointer"
                  >
                    <span>
                      {isExpanded ? 'بستن جزئیات' : 'مشاهده جزئیات بیشتر'}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={
                          shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }
                        }
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={
                          shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }
                        }
                        transition={{ duration: 0.18 }}
                        className="overflow-hidden"
                      >
                        <p className="mt-2.5 pt-2.5 border-t border-[#EAE4F2] text-xs text-[#4E4660] leading-relaxed">
                          {item.fullPdfText}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2.2 Interactive Table: سناریوهای حذف‌شده یا به‌تعویق‌افتاده */}
      <section className="space-y-4 pt-6 border-t border-[#EAE4F2]">
        <div className="space-y-1">
          <div className="text-xs font-bold text-[#9C7840] tabular-nums">
            زیربخش ۲.۲ · جدول تعاملی تصمیم‌های دامنه
          </div>
          <h3 className="text-base sm:text-lg font-extrabold text-[#241C33]">
            سناریوهای حذف‌شده یا به‌تعویق‌افتاده
          </h3>
          <p className="text-xs text-[#645B75]">
            روی هر ردیف کلیک کنید تا توضیح تکمیلی تصمیم باز شود.
          </p>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block rounded-2xl border border-[#EAE4F2] overflow-hidden bg-white">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-[#FAF8FB] border-b border-[#EAE4F2] text-xs font-bold text-[#472C70]">
                <th className="py-3.5 px-4 w-12">ردیف</th>
                <th className="py-3.5 px-4">نام سناریو</th>
                <th className="py-3.5 px-4 w-48">وضعیت تصمیم‌گیری</th>
                <th className="py-3.5 px-4">دلیل تصمیم</th>
                <th className="py-3.5 px-4 w-16 text-center">جزئیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE4F2] text-xs sm:text-sm">
              {DEFERRED_SCENARIOS.map((row) => {
                const isOpen = expandedDeferredId === row.id;
                const style = DEFERRED_STATUS_STYLE[row.status];
                const StatusIcon = style.Icon;
                return (
                  <React.Fragment key={row.id}>
                    <tr
                      onClick={() => setExpandedDeferredId(isOpen ? null : row.id)}
                      className={`transition-colors cursor-pointer ${
                        isOpen ? 'bg-[#F3EEF9]/55' : 'hover:bg-[#FAF8FB]'
                      }`}
                    >
                      <td className="py-3.5 px-4 font-bold text-[#645B75] tabular-nums">
                        {row.order}
                      </td>
                      <td className="py-3.5 px-4 font-bold text-[#241C33]">{row.name}</td>
                      <td className="py-3.5 px-4">
                        <span
                          className="inline-flex items-center gap-1.5 text-xs font-bold whitespace-nowrap"
                          style={{ color: style.color }}
                        >
                          <StatusIcon className="w-3.5 h-3.5 shrink-0" />
                          <span>{row.status}</span>
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-[#4E4660]">{row.reason}</td>
                      <td className="py-3.5 px-4 text-center text-[#5A3E8C]">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-label={isOpen ? 'بستن جزئیات' : 'نمایش جزئیات'}
                          className="p-1 rounded-lg hover:bg-[#EAE1F7] transition-colors cursor-pointer"
                        >
                          {isOpen ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </button>
                      </td>
                    </tr>
                    {isOpen && (
                      <tr className="bg-[#FAF8FB]">
                        <td colSpan={5} className="px-6 py-4 text-xs sm:text-sm text-[#4E4660] leading-relaxed">
                          <span className="font-bold text-[#472C70] ml-1.5">
                            توضیح تکمیلی:
                          </span>
                          {row.detailNote}
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Cards */}
        <div className="md:hidden space-y-2.5">
          {DEFERRED_SCENARIOS.map((row) => {
            const isOpen = expandedDeferredId === row.id;
            const style = DEFERRED_STATUS_STYLE[row.status];
            const StatusIcon = style.Icon;
            return (
              <div
                key={row.id}
                className="rounded-2xl border border-[#EAE4F2] bg-white overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setExpandedDeferredId(isOpen ? null : row.id)}
                  aria-expanded={isOpen}
                  className="w-full text-right p-4 space-y-2 cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 text-[11px] font-bold"
                      style={{ color: style.color }}
                    >
                      <StatusIcon className="w-3.5 h-3.5" />
                      <span>{row.status}</span>
                    </span>
                    <span className="text-[11px] font-bold text-[#645B75] tabular-nums">
                      ردیف {row.order}
                    </span>
                  </div>
                  <div className="text-sm font-extrabold text-[#241C33]">{row.name}</div>
                  <div className="text-xs text-[#4E4660] leading-relaxed">{row.reason}</div>
                  <div className="flex items-center gap-1 text-[11px] font-bold text-[#5A3E8C] pt-1">
                    <span>{isOpen ? 'بستن جزئیات' : 'مشاهده جزئیات بیشتر'}</span>
                    {isOpen ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </div>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={
                        shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }
                      }
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={
                        shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }
                      }
                      transition={{ duration: 0.18 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 pt-3 border-t border-[#EAE4F2] bg-[#FAF8FB] text-xs text-[#4E4660] leading-relaxed">
                        {row.detailNote}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2.3 Compact Cards: سناریوهای جدید اضافه‌شده */}
      <section className="space-y-4 pt-6 border-t border-[#EAE4F2]">
        <div className="space-y-1">
          <div className="text-xs font-bold text-[#9C7840] tabular-nums">
            زیربخش ۲.۳ · ارزش افزوده نسخه فعلی
          </div>
          <h3 className="text-base sm:text-lg font-extrabold text-[#241C33]">
            سناریوهای جدید اضافه‌شده
          </h3>
          <p className="text-xs text-[#645B75]">
            در طول توسعه، این ۵ سناریو برای افزایش ارزش کاربردی و تجاری سامانه اضافه شدند:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {NEW_ADDED_SCENARIOS.map((item, idx) => {
            const Icon = NEW_SCENARIO_ICONS[item.iconKey];
            return (
              <motion.div
                key={item.id}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: idx * 0.04 }}
                className="rounded-2xl border border-[#EAE4F2] bg-gradient-to-br from-white to-[#FAF8FB] p-4 flex items-start gap-3.5"
              >
                <span className="w-10 h-10 rounded-xl bg-[#F3EEF9] text-[#472C70] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </span>
                <div className="space-y-1 min-w-0">
                  <div className="text-[11px] font-bold text-[#9C7840] tabular-nums">
                    سناریوی افزوده {item.order}
                  </div>
                  <h4 className="text-sm font-extrabold text-[#241C33] leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#4E4660] leading-relaxed">
                    {item.shortDesc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="rounded-2xl border border-[#E7D8B9] bg-[#F7F1E5] p-4 sm:p-5 text-xs sm:text-sm text-[#6D4E1D] leading-relaxed">
          {EVOLUTION_CLOSING_RESULT}
        </div>
      </section>
    </div>
  );
};
