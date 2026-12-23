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
  RefreshCw,
  PlusCircle,
  ArrowLeftRight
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
  { color: string; bg: string; border: string; Icon: React.ComponentType<{ className?: string }> }
> = {
  'به‌تعویق‌افتاده': {
    color: '#9C7840',
    bg: '#F7F1E5',
    border: '#E7D8B9',
    Icon: Clock
  },
  'خارج از محدوده فعلی': {
    color: '#645B75',
    bg: '#F4F2F7',
    border: '#DDD7E6',
    Icon: Ban
  },
  'بازطراحی‌شده': {
    color: '#472C70',
    bg: '#F3EEF9',
    border: '#D8CCEC',
    Icon: RefreshCw
  }
};

type EvolutionGroupTab = 'all' | 'modified' | 'deferred' | 'added';

export const Phase4EvolutionView: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [activeGroup, setActiveGroup] = useState<EvolutionGroupTab>('modified');
  const [selectedModId, setSelectedModId] = useState<string>(MODIFIED_SCENARIOS[0].id);
  const [expandedDeferredId, setExpandedDeferredId] = useState<string | null>('def-1');
  const [selectedNewId, setSelectedNewId] = useState<string | null>(NEW_ADDED_SCENARIOS[0].id);

  const activeMod =
    MODIFIED_SCENARIOS.find((m) => m.id === selectedModId) || MODIFIED_SCENARIOS[0];

  const showModified = activeGroup === 'all' || activeGroup === 'modified';
  const showDeferred = activeGroup === 'all' || activeGroup === 'deferred';
  const showAdded = activeGroup === 'all' || activeGroup === 'added';

  return (
    <div className="space-y-6">
      {/* Segmented Evolution Group Switcher */}
      <div className="rounded-2xl border border-[#EAE4F2] bg-[#FAF8FB] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-bold text-[#9C7840]">
            مسیر تکامل سناریوهای زیبانو
          </div>
          <p className="text-xs text-[#4E4660] leading-relaxed">
            هر گروه را جداگانه بررسی کنید تا تفاوت سناریوهای بازطراحی‌شده، به‌تعویق‌افتاده و جدید کاملاً مشخص باشد.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="فیلتر گروه‌های تحول سناریوها"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white border border-[#D8CCEC]"
        >
          {(
            [
              { id: 'modified', label: 'تعدیل‌شده (۴)', Icon: ArrowLeftRight },
              { id: 'deferred', label: 'حذف / تعویق (۵)', Icon: Clock },
              { id: 'added', label: 'جدید اضافه‌شده (۵)', Icon: PlusCircle },
              { id: 'all', label: 'همه گروه‌ها (۱۴)', Icon: RefreshCw }
            ] as const
          ).map((tab) => {
            const Icon = tab.Icon;
            const active = activeGroup === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveGroup(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#472C70] text-white shadow-sm'
                    : 'text-[#645B75] hover:bg-[#F3EEF9] hover:text-[#472C70]'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2.1 Interactive Before / After Transformation Stage */}
      {showModified && (
        <section className="space-y-4">
          <div className="space-y-1">
            <div className="text-xs font-bold text-[#9C7840] tabular-nums">
              زیربخش ۲.۱ · تحول Before / After
            </div>
            <h3 className="text-base sm:text-lg font-extrabold text-[#241C33]">
              سناریوهای تعدیل‌شده و بازطراحی‌شده
            </h3>
            <p className="text-xs text-[#645B75]">
              روی هر سناریو کلیک کنید تا مقایسه تصویری وضعیت اولیه و تغییر نهایی به‌همراه علت آن نمایش داده شود.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Selector list */}
            <div className="lg:col-span-4 space-y-2">
              {MODIFIED_SCENARIOS.map((item) => {
                const isSelected = item.id === activeMod.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedModId(item.id)}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
                    className={`w-full text-right rounded-2xl border p-4 transition-all cursor-pointer space-y-1 ${
                      isSelected
                        ? 'bg-[#472C70] text-white border-[#472C70] shadow-md'
                        : 'bg-white text-[#241C33] border-[#EAE4F2] hover:border-[#D8CCEC] hover:bg-[#FAF8FB]'
                    }`}
                  >
                    <div
                      className={`text-[11px] font-bold tabular-nums ${
                        isSelected ? 'text-[#E7D8B9]' : 'text-[#9C7840]'
                      }`}
                    >
                      سناریو {item.order} · {item.reasonHint}
                    </div>
                    <div className="text-xs sm:text-sm font-extrabold">{item.title}</div>
                  </motion.button>
                );
              })}
            </div>

            {/* Interactive Visual Before -> Animated Arrow -> After Inspector */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMod.id}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-3xl border border-[#D8CCEC] bg-white p-5 sm:p-6 space-y-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EAE4F2]">
                    <div>
                      <div className="text-[11px] font-bold text-[#9C7840] tabular-nums">
                        تغییر {activeMod.order} از ۴ · بازطراحی مبتنی بر محدودیت‌ها و نیاز واقعی
                      </div>
                      <h4 className="text-base sm:text-lg font-extrabold text-[#241C33] mt-0.5">
                        {activeMod.title}
                      </h4>
                    </div>
                    <span className="text-xs font-semibold text-[#5A3E8C]">
                      علت: {activeMod.reasonHint}
                    </span>
                  </div>

                  {/* Animated Before -> Path -> After Visual */}
                  <div className="grid grid-cols-1 sm:grid-cols-11 gap-3 items-stretch">
                    <motion.div
                      initial={shouldReduceMotion ? false : { opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.25 }}
                      className="sm:col-span-5 rounded-2xl border border-[#EAE4F2] bg-[#FAF8FB] p-4 space-y-2"
                    >
                      <div className="text-[11px] font-bold text-[#645B75]">
                        وضعیت اولیه (قبل)
                      </div>
                      <p className="text-xs sm:text-sm font-medium text-[#4E4660] leading-relaxed">
                        {activeMod.beforeSummary}
                      </p>
                    </motion.div>

                    {/* Flowing Animated Connector */}
                    <div className="sm:col-span-1 flex flex-col items-center justify-center py-1">
                      <svg
                        viewBox="0 0 40 28"
                        className="w-9 h-7 hidden sm:block overflow-visible"
                        aria-hidden="true"
                      >
                        <motion.line
                          x1="36"
                          y1="14"
                          x2="6"
                          y2="14"
                          stroke="#C8A262"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeDasharray="4 4"
                          initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.4 }}
                        />
                        <motion.circle
                          cy="14"
                          r="3.5"
                          fill="#472C70"
                          animate={
                            shouldReduceMotion ? { cx: 20 } : { cx: [34, 8, 34] }
                          }
                          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                        />
                      </svg>
                      <ArrowLeft className="w-5 h-5 text-[#C8A262] -rotate-90 sm:hidden" />
                    </div>

                    <motion.div
                      initial={shouldReduceMotion ? false : { opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.28, delay: 0.05 }}
                      className="sm:col-span-5 rounded-2xl border border-[#C5B4E3] bg-gradient-to-br from-[#F3EEF9] to-white p-4 space-y-2 shadow-sm"
                    >
                      <div className="text-[11px] font-bold text-[#472C70]">
                        تغییر نهایی (بعد)
                      </div>
                      <p className="text-xs sm:text-sm font-bold text-[#241C33] leading-relaxed">
                        {activeMod.afterSummary}
                      </p>
                    </motion.div>
                  </div>

                  {/* Full exact PDF sentence */}
                  <div className="rounded-2xl bg-[#FAF8FB] border border-[#EAE4F2] p-4 text-xs sm:text-sm text-[#4E4660] leading-relaxed">
                    <span className="font-extrabold text-[#472C70] ml-1.5">
                      شرح کامل تغییر:
                    </span>
                    {activeMod.fullPdfText}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>
      )}

      {/* 2.2 Distinct Group: سناریوهای حذف‌شده یا به‌تعویق‌افتاده */}
      {showDeferred && (
        <section className={`space-y-4 ${showModified ? 'pt-6 border-t border-[#EAE4F2]' : ''}`}>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-1">
              <div className="text-xs font-bold text-[#9C7840] tabular-nums">
                زیربخش ۲.۲ · جدا از سناریوهای جدید
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-[#241C33]">
                سناریوهای حذف‌شده یا به‌تعویق‌افتاده
              </h3>
              <p className="text-xs text-[#645B75]">
                روی هر ردیف کلیک کنید تا توضیح تکمیلی تصمیم باز شود.
              </p>
            </div>
            <div className="text-[11px] font-semibold text-[#645B75]">
              موارد منتقل‌شده به آینده یا بازطراحی‌شده برای کنترل هزینه
            </div>
          </div>

          <div className="space-y-2.5">
            {DEFERRED_SCENARIOS.map((row) => {
              const isOpen = expandedDeferredId === row.id;
              const style = DEFERRED_STATUS_STYLE[row.status];
              const StatusIcon = style.Icon;
              return (
                <div
                  key={row.id}
                  className="rounded-2xl border bg-white overflow-hidden transition-colors"
                  style={{ borderColor: isOpen ? style.border : '#EAE4F2' }}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedDeferredId(isOpen ? null : row.id)}
                    aria-expanded={isOpen}
                    className="w-full text-right p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer hover:bg-[#FAF8FB] transition-colors"
                  >
                    <div className="flex items-start sm:items-center gap-3 min-w-0">
                      <span
                        className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                        style={{ backgroundColor: style.bg, color: style.color }}
                      >
                        <StatusIcon className="w-4 h-4" />
                      </span>
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                          <span className="text-[#645B75] tabular-nums">
                            مورد {row.order}
                          </span>
                          <span aria-hidden="true" className="text-[#D8CCEC]">·</span>
                          <span style={{ color: style.color }}>{row.status}</span>
                        </div>
                        <div className="text-sm font-extrabold text-[#241C33]">
                          {row.name}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3 text-xs text-[#4E4660] shrink-0">
                      <span className="text-right max-w-xs leading-snug">{row.reason}</span>
                      <span className="text-[#5A3E8C] shrink-0">
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </span>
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
                        <div
                          className="px-5 pb-4 pt-3 border-t text-xs sm:text-sm text-[#4E4660] leading-relaxed"
                          style={{
                            borderColor: style.border,
                            backgroundColor: `${style.bg}88`
                          }}
                        >
                          <strong className="text-[#241C33] ml-1.5">علت و اثر تصمیم:</strong>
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
      )}

      {/* 2.3 Distinct Group: سناریوهای جدید اضافه‌شده */}
      {showAdded && (
        <section
          className={`space-y-4 ${
            showModified || showDeferred ? 'pt-6 border-t border-[#EAE4F2]' : ''
          }`}
        >
          <div className="space-y-1">
            <div className="text-xs font-bold text-[#472C70] tabular-nums">
              زیربخش ۲.۳ · ارزش افزوده نسخه فعلی
            </div>
            <h3 className="text-base sm:text-lg font-extrabold text-[#241C33]">
              سناریوهای جدید اضافه‌شده
            </h3>
            <p className="text-xs text-[#645B75]">
              در طول توسعه، این ۵ سناریو برای افزایش ارزش کاربردی و تجاری سامانه اضافه شدند.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {NEW_ADDED_SCENARIOS.map((item, idx) => {
              const Icon = NEW_SCENARIO_ICONS[item.iconKey];
              const isSelected = selectedNewId === item.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedNewId(isSelected ? null : item.id)}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: idx * 0.04 }}
                  className={`text-right rounded-2xl border p-4 flex items-start gap-3.5 transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#472C70] bg-[#F3EEF9] shadow-sm'
                      : 'border-[#D8CCEC]/80 bg-white hover:border-[#5A3E8C]/45 hover:bg-[#FAF8FB]'
                  }`}
                >
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? 'bg-[#472C70] text-[#E7D8B9]'
                        : 'bg-[#F3EEF9] text-[#472C70]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <div className="space-y-1 min-w-0">
                    <div className="text-[11px] font-bold text-[#9C7840] tabular-nums">
                      افزوده‌شده {item.order}
                    </div>
                    <h4 className="text-sm font-extrabold text-[#241C33] leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-xs text-[#4E4660] leading-relaxed">
                      {item.shortDesc}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </section>
      )}

      {/* Evolution Closing Summary */}
      <div className="rounded-2xl border border-[#E7D8B9] bg-[#F7F1E5] p-4 sm:p-5 text-xs sm:text-sm text-[#6D4E1D] leading-relaxed">
        {EVOLUTION_CLOSING_RESULT}
      </div>
    </div>
  );
};
