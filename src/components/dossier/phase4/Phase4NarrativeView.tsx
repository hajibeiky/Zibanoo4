import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  ChevronDown,
  ChevronUp,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  FlaskConical,
  Lightbulb,
  ArrowLeftRight,
  Info
} from 'lucide-react';
import {
  DEVELOPMENT_MILESTONES,
  NARRATIVE_FULL_PARAGRAPHS,
  REVISED_ASSUMPTIONS,
  EMPIRICAL_EVIDENCE_ITEMS,
  HYPOTHESES_NEEDING_VALIDATION,
  EVIDENCE_SEPARATION_CLOSING
} from './phase4Data';

export const Phase4NarrativeView: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<string>(
    DEVELOPMENT_MILESTONES[0].id
  );
  const [showFullNarrative, setShowFullNarrative] = useState<boolean>(false);
  const [showMilestoneDetail, setShowMilestoneDetail] = useState<boolean>(true);
  const [openAssumptions, setOpenAssumptions] = useState<Record<string, boolean>>({
    a1: true
  });

  const activeIdx = Math.max(
    0,
    DEVELOPMENT_MILESTONES.findIndex((m) => m.id === selectedMilestoneId)
  );
  const activeMilestone = DEVELOPMENT_MILESTONES[activeIdx] || DEVELOPMENT_MILESTONES[0];

  const handleToggleAssumption = (id: string) => {
    setOpenAssumptions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleExpandAllAssumptions = () => {
    const allOpen = REVISED_ASSUMPTIONS.every((a) => openAssumptions[a.id]);
    const next: Record<string, boolean> = {};
    REVISED_ASSUMPTIONS.forEach((a) => {
      next[a.id] = !allOpen;
    });
    setOpenAssumptions(next);
  };

  const allAssumptionsOpen = REVISED_ASSUMPTIONS.every((a) => openAssumptions[a.id]);

  return (
    <div className="space-y-8">
      {/* 1.1 Interactive Timeline: مسیر شکل‌گیری و توسعه زیبانو */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1">
            <div className="text-xs font-bold text-[#9C7840] tabular-nums">
              زیربخش ۱.۱ · مسیر زمانی تعاملی
            </div>
            <h3 className="text-base sm:text-lg font-extrabold text-[#241C33]">
              مسیر شکل‌گیری و توسعه زیبانو
            </h3>
            <p className="text-xs text-[#645B75]">
              روی هر نقطه از مسیر کلیک کنید تا نقش آن مرحله در تحول زیبانو نمایش داده شود.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowFullNarrative((prev) => !prev)}
            aria-expanded={showFullNarrative}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-[#D8CCEC] bg-[#F3EEF9] text-[#472C70] hover:bg-[#EAE1F7] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>{showFullNarrative ? 'بستن متن کامل روایت' : 'مشاهده جزئیات بیشتر'}</span>
            {showFullNarrative ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {/* Desktop Horizontal Connected Timeline */}
        <div className="hidden md:block rounded-2xl border border-[#EAE4F2] bg-[#FAF8FB] p-6">
          <div className="relative">
            {/* Base track line */}
            <div
              className="absolute top-6 right-8 left-8 h-[3px] rounded-full bg-[#EAE4F2]"
              aria-hidden="true"
            />
            {/* Active animated progress line (RTL right-to-left) */}
            <motion.div
              className="absolute top-6 right-8 h-[3px] rounded-full bg-gradient-to-l from-[#472C70] via-[#5A3E8C] to-[#C8A262]"
              style={{
                left: '2rem',
                transformOrigin: 'right center'
              }}
              initial={false}
              animate={{
                scaleX:
                  DEVELOPMENT_MILESTONES.length > 1
                    ? activeIdx / (DEVELOPMENT_MILESTONES.length - 1)
                    : 0
              }}
              transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              aria-hidden="true"
            />

            <div className="grid grid-cols-6 gap-3 relative z-10">
              {DEVELOPMENT_MILESTONES.map((step, idx) => {
                const isSelected = step.id === activeMilestone.id;
                const isPassed = idx < activeIdx;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => {
                      setSelectedMilestoneId(step.id);
                      setShowMilestoneDetail(true);
                    }}
                    className="flex flex-col items-center text-center gap-3 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A3E8C] rounded-xl py-1"
                  >
                    <motion.span
                      animate={
                        isSelected && !shouldReduceMotion ? { scale: 1.12 } : { scale: 1 }
                      }
                      transition={{ duration: 0.2 }}
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-extrabold border-2 tabular-nums transition-colors ${
                        isSelected
                          ? 'bg-[#472C70] text-[#E7D8B9] border-[#C8A262] shadow-md'
                          : isPassed
                          ? 'bg-[#5A3E8C] text-white border-[#5A3E8C]'
                          : 'bg-white text-[#472C70] border-[#D8CCEC] group-hover:border-[#5A3E8C]'
                      }`}
                    >
                      {step.order}
                    </motion.span>
                    <span
                      className={`text-xs font-bold leading-snug transition-colors ${
                        isSelected
                          ? 'text-[#472C70]'
                          : 'text-[#4E4660] group-hover:text-[#241C33]'
                      }`}
                    >
                      {step.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile Vertical Connected Timeline */}
        <div className="md:hidden relative pr-4 space-y-2.5">
          <div
            className="absolute right-[19px] top-4 bottom-4 w-[2px] bg-[#EAE4F2]"
            aria-hidden="true"
          />
          {DEVELOPMENT_MILESTONES.map((step, idx) => {
            const isSelected = step.id === activeMilestone.id;
            const isPassed = idx < activeIdx;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => {
                  setSelectedMilestoneId(step.id);
                  setShowMilestoneDetail(true);
                }}
                className="relative w-full text-right flex items-center gap-3 cursor-pointer"
              >
                <span
                  className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 tabular-nums border-2 transition-colors ${
                    isSelected
                      ? 'bg-[#472C70] text-[#E7D8B9] border-[#C8A262] shadow-sm'
                      : isPassed
                      ? 'bg-[#5A3E8C] text-white border-[#5A3E8C]'
                      : 'bg-white text-[#472C70] border-[#D8CCEC]'
                  }`}
                >
                  {step.order}
                </span>
                <span
                  className={`flex-1 rounded-xl border px-3.5 py-2.5 text-xs font-bold transition-colors ${
                    isSelected
                      ? 'bg-[#472C70] text-white border-[#472C70]'
                      : 'bg-[#FAF8FB] text-[#241C33] border-[#EAE4F2]'
                  }`}
                >
                  {step.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Milestone Detail Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMilestone.id}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="rounded-2xl border border-[#D8CCEC] bg-gradient-to-br from-white via-white to-[#F3EEF9]/65 p-5 sm:p-6 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#EAE4F2]">
              <div className="space-y-0.5">
                <div className="text-[11px] font-bold text-[#9C7840] tabular-nums">
                  مرحله {activeMilestone.order} از ۶ · {activeMilestone.phaseNote}
                </div>
                <h4 className="text-sm sm:text-base font-extrabold text-[#241C33]">
                  {activeMilestone.title}
                </h4>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedMilestoneId(
                      DEVELOPMENT_MILESTONES[Math.max(0, activeIdx - 1)].id
                    )
                  }
                  disabled={activeIdx === 0}
                  aria-label="مرحله قبلی"
                  className="p-2 rounded-xl border border-[#D8CCEC] bg-white text-[#472C70] hover:bg-[#F3EEF9] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <span className="text-[11px] font-bold text-[#645B75] px-1.5 tabular-nums">
                  {activeMilestone.order} / ۶
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedMilestoneId(
                      DEVELOPMENT_MILESTONES[
                        Math.min(DEVELOPMENT_MILESTONES.length - 1, activeIdx + 1)
                      ].id
                    )
                  }
                  disabled={activeIdx === DEVELOPMENT_MILESTONES.length - 1}
                  aria-label="مرحله بعدی"
                  className="p-2 rounded-xl border border-[#D8CCEC] bg-white text-[#472C70] hover:bg-[#F3EEF9] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            </div>

            <p className="text-xs sm:text-sm font-medium text-[#241C33] leading-relaxed">
              {activeMilestone.shortDesc}
            </p>

            <div>
              <button
                type="button"
                onClick={() => setShowMilestoneDetail((prev) => !prev)}
                aria-expanded={showMilestoneDetail}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#5A3E8C] hover:text-[#472C70] cursor-pointer"
              >
                <span>
                  {showMilestoneDetail ? 'بستن توضیح تکمیلی' : 'مشاهده جزئیات بیشتر'}
                </span>
                {showMilestoneDetail ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </button>

              <AnimatePresence initial={false}>
                {showMilestoneDetail && (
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
                    <p className="mt-2.5 text-xs sm:text-sm text-[#4E4660] leading-relaxed">
                      {activeMilestone.detailText}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Full PDF Narrative (Collapsible) */}
        <AnimatePresence initial={false}>
          {showFullNarrative && (
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden"
            >
              <div className="rounded-2xl border border-[#E7D8B9] bg-[#F7F1E5]/60 p-5 space-y-2.5 text-xs sm:text-sm text-[#4E4660] leading-relaxed">
                <div className="text-xs font-extrabold text-[#6D4E1D]">
                  متن کامل زیربخش ۱.۱ مطابق سند فاز چهارم
                </div>
                {NARRATIVE_FULL_PARAGRAPHS.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* 1.2 Interactive Cards: فرضیات اولیه و اصلاح آن‌ها */}
      <section className="space-y-4 pt-6 border-t border-[#EAE4F2]">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1">
            <div className="text-xs font-bold text-[#9C7840] tabular-nums">
              زیربخش ۱.۲ · ۴ فرضیه بازنگری‌شده
            </div>
            <h3 className="text-base sm:text-lg font-extrabold text-[#241C33]">
              فرضیات اولیه و اصلاح آن‌ها
            </h3>
            <p className="text-xs text-[#645B75]">
              در طول طراحی و توسعه پروژه، برخی فرضیات اولیه با توجه به محدودیت‌های فنی، اقتصادی و نیازهای احتمالی کاربران بازنگری شدند.
            </p>
          </div>

          <button
            type="button"
            onClick={handleExpandAllAssumptions}
            className="text-xs font-bold text-[#472C70] hover:text-[#5A3E8C] cursor-pointer whitespace-nowrap"
          >
            {allAssumptionsOpen ? 'بستن همه کارت‌ها' : 'نمایش تصمیم نهایی همه کارت‌ها'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
          {REVISED_ASSUMPTIONS.map((item) => {
            const isOpen = Boolean(openAssumptions[item.id]);
            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-all overflow-hidden ${
                  isOpen
                    ? 'border-[#5A3E8C]/45 bg-[#FAF8FB] shadow-sm'
                    : 'border-[#EAE4F2] bg-white hover:border-[#D8CCEC]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleToggleAssumption(item.id)}
                  aria-expanded={isOpen}
                  className="w-full text-right p-4 sm:p-5 space-y-2 cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#9C7840] tabular-nums">
                      <Lightbulb className="w-3.5 h-3.5" />
                      <span>فرضیه {item.order} · {item.driverTag}</span>
                    </span>
                    <span className="text-[#5A3E8C] shrink-0">
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-extrabold text-[#241C33] leading-snug">
                    {item.initialHypothesis}
                  </p>
                  {!isOpen && (
                    <div className="text-[11px] font-semibold text-[#5A3E8C]">
                      برای مشاهده اصلاح و تصمیم نهایی کلیک کنید
                    </div>
                  )}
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
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-3 border-t border-[#EAE4F2] bg-white/80 space-y-1.5">
                        <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#472C70]">
                          <ArrowLeftRight className="w-3.5 h-3.5 text-[#C8A262]" />
                          <span>اصلاح و تصمیم نهایی</span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#4E4660] leading-relaxed">
                          {item.finalDecision}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* 1.3 Dual Visual Separation: تفکیک شواهد تجربی از فرضیات */}
      <section className="space-y-4 pt-6 border-t border-[#EAE4F2]">
        <div className="space-y-1">
          <div className="text-xs font-bold text-[#9C7840]">
            زیربخش ۱.۳ · ارزیابی واقع‌بینانه
          </div>
          <h3 className="text-base sm:text-lg font-extrabold text-[#241C33]">
            تفکیک شواهد تجربی از فرضیات
          </h3>
          <p className="text-xs sm:text-sm text-[#4E4660] leading-relaxed">
            در ارزیابی پروژه باید میان قابلیت‌های پیاده‌سازی‌شده در نسخه آزمایشی و فرضیاتی که هنوز به بررسی در بازار واقعی نیاز دارند، تفاوت قائل شد.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
          {/* Empirical Evidence */}
          <div className="rounded-2xl border border-[#D8CCEC] bg-[#F3EEF9]/70 p-5 space-y-4 flex flex-col">
            <div className="flex items-center gap-3 pb-3 border-b border-[#D8CCEC]">
              <span className="w-10 h-10 rounded-xl bg-[#472C70] text-[#E7D8B9] flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </span>
              <div>
                <h4 className="text-sm font-extrabold text-[#241C33]">
                  شواهد حاصل از نسخه آزمایشی
                </h4>
                <div className="text-[11px] font-medium text-[#5A3E8C] tabular-nums">
                  ۴ مورد پیاده‌سازی‌شده در محیط نمونه
                </div>
              </div>
            </div>

            <ul className="space-y-2.5 flex-1">
              {EMPIRICAL_EVIDENCE_ITEMS.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-[#241C33] leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#472C70] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Unvalidated Hypotheses */}
          <div className="rounded-2xl border border-[#E7D8B9] bg-[#F7F1E5]/70 p-5 space-y-4 flex flex-col">
            <div className="flex items-center gap-3 pb-3 border-b border-[#E7D8B9]">
              <span className="w-10 h-10 rounded-xl bg-[#9C7840] text-white flex items-center justify-center shrink-0">
                <FlaskConical className="w-5 h-5" />
              </span>
              <div>
                <h4 className="text-sm font-extrabold text-[#241C33]">
                  فرضیات نیازمند اعتبارسنجی
                </h4>
                <div className="text-[11px] font-medium text-[#6D4E1D] tabular-nums">
                  ۵ مورد نیازمند آزمون در بازار واقعی
                </div>
              </div>
            </div>

            <ul className="space-y-2.5 flex-1">
              {HYPOTHESES_NEEDING_VALIDATION.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-[#241C33] leading-relaxed"
                >
                  <span className="w-2 h-2 rounded-full bg-[#C8A262] shrink-0 mt-2" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-2xl border border-[#EAE4F2] bg-white p-4 text-xs sm:text-sm text-[#4E4660] leading-relaxed flex items-start gap-2.5">
          <Info className="w-4 h-4 text-[#5A3E8C] shrink-0 mt-0.5" />
          <span>{EVIDENCE_SEPARATION_CLOSING}</span>
        </div>
      </section>
    </div>
  );
};
