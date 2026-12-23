import React, { useRef, useState } from 'react';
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
  Info,
  ArrowLeft
} from 'lucide-react';
import milestoneIdeaImg from '../../../assets/images/p4_milestone_idea_1798029150853.jpg';
import milestoneSearchImg from '../../../assets/images/p4_milestone_search_1798029151532.jpg';
import milestoneCompareImg from '../../../assets/images/p4_milestone_compare_1798029150822.jpg';
import milestoneBookingImg from '../../../assets/images/p4_milestone_booking_1798029154018.jpg';
import milestonePanelImg from '../../../assets/images/p4_milestone_panel_1798029152278.jpg';
import milestoneSimulatorImg from '../../../assets/images/p4_milestone_simulator_1798029152040.jpg';
import {
  DEVELOPMENT_MILESTONES,
  NARRATIVE_FULL_PARAGRAPHS,
  REVISED_ASSUMPTIONS,
  EMPIRICAL_EVIDENCE_ITEMS,
  HYPOTHESES_NEEDING_VALIDATION,
  EVIDENCE_SEPARATION_CLOSING
} from './phase4Data';

const MILESTONE_IMAGES: Record<string, string> = {
  'intro-idea': milestoneIdeaImg,
  'search-filter': milestoneSearchImg,
  comparison: milestoneCompareImg,
  'booking-flow': milestoneBookingImg,
  'salon-panel': milestonePanelImg,
  'ai-simulator': milestoneSimulatorImg
};

// Coordinates inside the horizontal 1320 x 320 winding story SVG (RTL right-to-left)
const STATION_POSITIONS = [
  { x: 1185, y: 185 },
  { x: 970, y: 120 },
  { x: 755, y: 205 },
  { x: 540, y: 118 },
  { x: 325, y: 202 },
  { x: 120, y: 132 }
];

const WINDING_PATH =
  'M 1185 185 C 1105 185, 1055 120, 970 120 C 885 120, 840 205, 755 205 C 670 205, 625 118, 540 118 C 455 118, 410 202, 325 202 C 245 202, 200 132, 120 132';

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

  const trackRef = useRef<HTMLDivElement>(null);
  const stationRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const activeIdx = Math.max(
    0,
    DEVELOPMENT_MILESTONES.findIndex((m) => m.id === selectedMilestoneId)
  );
  const activeMilestone = DEVELOPMENT_MILESTONES[activeIdx] || DEVELOPMENT_MILESTONES[0];
  const progressRatio =
    DEVELOPMENT_MILESTONES.length > 1
      ? activeIdx / (DEVELOPMENT_MILESTONES.length - 1)
      : 0;

  const focusStation = (id: string) => {
    setSelectedMilestoneId(id);
    setShowMilestoneDetail(true);
    const el = stationRefs.current[id];
    if (el) {
      el.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
        inline: 'center',
        block: 'nearest'
      });
    }
  };

  const handleStep = (delta: number) => {
    const nextIdx = Math.min(
      DEVELOPMENT_MILESTONES.length - 1,
      Math.max(0, activeIdx + delta)
    );
    focusStation(DEVELOPMENT_MILESTONES[nextIdx].id);
  };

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
      {/* 1.1 Horizontal Pseudo-3D Winding Story Journey */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1">
            <div className="text-xs font-bold text-[#9C7840] tabular-nums">
              زیربخش ۱.۱ · داستان تصویری مسیر شکل‌گیری زیبانو
            </div>
            <h3 className="text-base sm:text-lg font-extrabold text-[#241C33]">
              مسیر شکل‌گیری و توسعه زیبانو
            </h3>
            <p className="text-xs text-[#645B75]">
              مسیر افقی را به چپ و راست پیمایش کنید و روی هر ایستگاه کلیک کنید تا داستان آن مرحله نمایش داده شود.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F3EEF9] border border-[#D8CCEC]">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                disabled={activeIdx === 0}
                aria-label="ایستگاه قبلی"
                className="p-1.5 rounded-lg text-[#472C70] hover:bg-white disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <span className="px-2 text-[11px] font-bold text-[#472C70] tabular-nums whitespace-nowrap">
                ایستگاه {activeMilestone.order} از ۶
              </span>
              <button
                type="button"
                onClick={() => handleStep(1)}
                disabled={activeIdx === DEVELOPMENT_MILESTONES.length - 1}
                aria-label="ایستگاه بعدی"
                className="p-1.5 rounded-lg text-[#472C70] hover:bg-white disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowFullNarrative((prev) => !prev)}
              aria-expanded={showFullNarrative}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-[#D8CCEC] bg-white text-[#472C70] hover:bg-[#F3EEF9] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{showFullNarrative ? 'بستن متن کامل' : 'متن کامل روایت'}</span>
              {showFullNarrative ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* Horizontal Winding 3D Illustrated Path */}
        <div className="rounded-3xl border border-[#D8CCEC] bg-gradient-to-b from-[#FAF8FB] via-[#F5F0FA] to-[#FFFFFF] shadow-sm overflow-hidden">
          <div
            ref={trackRef}
            className="overflow-x-auto pb-4 pt-5 px-4 sm:px-6"
            style={{ scrollSnapType: 'x proximity' }}
          >
            <div className="relative mx-auto" style={{ width: '1280px', height: '335px' }} dir="ltr">
              {/* Decorative atmospheric contours */}
              <svg
                viewBox="0 0 1280 320"
                className="w-full h-[320px] absolute inset-0 pointer-events-none select-none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="zibanoStoryRoadGrad" x1="100%" y1="0%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor="#472C70" />
                    <stop offset="50%" stopColor="#5A3E8C" />
                    <stop offset="100%" stopColor="#C8A262" />
                  </linearGradient>
                  <radialGradient id="zibanoStageGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#E7D8B9" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#F3EEF9" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Soft horizon bands */}
                <ellipse cx="1050" cy="240" rx="180" ry="38" fill="url(#zibanoStageGlow)" />
                <ellipse cx="640" cy="245" rx="220" ry="42" fill="url(#zibanoStageGlow)" />
                <ellipse cx="220" cy="235" rx="180" ry="36" fill="url(#zibanoStageGlow)" />

                {/* 3D ribbon road drop shadow */}
                <path
                  d={WINDING_PATH}
                  fill="none"
                  stroke="#241C33"
                  strokeOpacity="0.1"
                  strokeWidth="30"
                  strokeLinecap="round"
                  transform="translate(0, 10)"
                />

                {/* Porcelain road base */}
                <path
                  d={WINDING_PATH}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="26"
                  strokeLinecap="round"
                />

                {/* Lavender inner road edge */}
                <path
                  d={WINDING_PATH}
                  fill="none"
                  stroke="#EAE4F2"
                  strokeWidth="22"
                  strokeLinecap="round"
                />

                {/* Dashed center lane */}
                <path
                  d={WINDING_PATH}
                  fill="none"
                  stroke="#C5B4E3"
                  strokeWidth="2.5"
                  strokeDasharray="8 9"
                  strokeLinecap="round"
                />

                {/* Animated illuminated active journey ribbon */}
                <motion.path
                  d={WINDING_PATH}
                  fill="none"
                  stroke="url(#zibanoStoryRoadGrad)"
                  strokeWidth="7"
                  strokeLinecap="round"
                  initial={false}
                  animate={{ pathLength: Math.max(0.03, progressRatio) }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { duration: 0.65, ease: [0.16, 1, 0.3, 1] }
                  }
                />

                {/* Subtle continuation arrow toward future roadmap */}
                <path
                  d="M 105 132 C 72 132, 48 118, 28 102"
                  fill="none"
                  stroke="#C8A262"
                  strokeWidth="3"
                  strokeDasharray="5 6"
                  strokeLinecap="round"
                />
                <polygon points="22,97 34,98 28,109" fill="#C8A262" />
              </svg>

              {/* Continuation horizon label */}
              <div
                dir="rtl"
                className="absolute left-1 top-[64px] text-[10px] font-bold text-[#9C7840] bg-[#F7F1E5] border border-[#E7D8B9] rounded-lg px-2 py-0.5 whitespace-nowrap pointer-events-none"
              >
                ادامه به نقشه راه
              </div>

              {/* 6 Interactive 3D Character Stations */}
              {DEVELOPMENT_MILESTONES.map((step, idx) => {
                const pos = STATION_POSITIONS[idx];
                const isSelected = step.id === activeMilestone.id;
                const isPassed = idx < activeIdx;
                const isTopCard = idx % 2 === 1;
                const imgSrc = MILESTONE_IMAGES[step.id];

                return (
                  <button
                    key={step.id}
                    ref={(el) => {
                      stationRefs.current[step.id] = el;
                    }}
                    type="button"
                    dir="rtl"
                    onClick={() => focusStation(step.id)}
                    style={{
                      left: `${pos.x}px`,
                      top: `${pos.y}px`,
                      transform: 'translate(-50%, -50%)',
                      scrollSnapAlign: 'center'
                    }}
                    className="absolute group flex flex-col items-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A3E8C] rounded-2xl"
                  >
                    {/* Elevated 3D porcelain figurine medallion */}
                    <motion.div
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                      animate={{
                        opacity: 1,
                        y: isSelected ? -8 : 0,
                        scale: isSelected ? 1.09 : 1
                      }}
                      whileHover={shouldReduceMotion ? undefined : { y: -6, scale: 1.06 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className={`relative w-[96px] h-[96px] rounded-[26px] overflow-hidden border-[3px] transition-shadow bg-[#FAF8FB] ${
                        isSelected
                          ? 'border-[#C8A262] shadow-[0_18px_36px_-10px_rgba(71,44,112,0.34)]'
                          : isPassed
                          ? 'border-[#5A3E8C]/65 shadow-[0_12px_24px_-10px_rgba(71,44,112,0.2)]'
                          : 'border-white shadow-[0_12px_24px_-10px_rgba(36,28,51,0.18)] group-hover:border-[#D8CCEC]'
                      }`}
                    >
                      <img
                        src={imgSrc}
                        alt={step.title}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <span
                        className={`absolute top-1.5 right-1.5 w-6 h-6 rounded-lg flex items-center justify-center text-[11px] font-extrabold tabular-nums shadow-sm ${
                          isSelected
                            ? 'bg-[#472C70] text-[#E7D8B9]'
                            : 'bg-white/95 text-[#472C70]'
                        }`}
                      >
                        {step.order}
                      </span>
                    </motion.div>

                    {/* Station label card anchored cleanly opposite the wave */}
                    <div
                      className={`mt-2.5 px-3 py-1.5 rounded-xl border text-center w-[158px] transition-all ${
                        isTopCard ? 'order-first mb-2.5 mt-0' : ''
                      } ${
                        isSelected
                          ? 'bg-[#472C70] text-white border-[#472C70] shadow-md'
                          : 'bg-white/95 text-[#241C33] border-[#EAE4F2] shadow-sm group-hover:border-[#D8CCEC]'
                      }`}
                    >
                      <div
                        className={`text-[10px] font-bold mb-0.5 ${
                          isSelected ? 'text-[#E7D8B9]' : 'text-[#9C7840]'
                        }`}
                      >
                        {step.phaseNote}
                      </div>
                      <div className="text-[11px] font-extrabold leading-snug">
                        {step.title}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile & Quick Jump Dot Strip */}
          <div className="px-4 py-3 border-t border-[#EAE4F2] bg-white/80 flex items-center justify-between gap-3 flex-wrap">
            <span className="text-[11px] text-[#645B75]">
              برای جابه‌جایی سریع میان ایستگاه‌ها کلیک کنید:
            </span>
            <div className="flex items-center gap-1.5 flex-wrap">
              {DEVELOPMENT_MILESTONES.map((step) => {
                const isSelected = step.id === activeMilestone.id;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => focusStation(step.id)}
                    className={`w-7 h-7 rounded-lg text-[11px] font-extrabold tabular-nums transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#472C70] text-[#E7D8B9] shadow-sm'
                        : 'bg-[#F3EEF9] text-[#472C70] hover:bg-[#EAE1F7]'
                    }`}
                  >
                    {step.order}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Synchronized Active Milestone Detail Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMilestone.id}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="rounded-3xl border border-[#D8CCEC] bg-white p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-center shadow-sm"
          >
            <div className="md:col-span-3 flex justify-center">
              <div className="w-36 h-36 sm:w-40 sm:h-40 rounded-3xl overflow-hidden border border-[#EAE4F2] bg-[#FAF8FB] shadow-sm">
                <img
                  src={MILESTONE_IMAGES[activeMilestone.id]}
                  alt={activeMilestone.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="md:col-span-9 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EAE4F2]">
                <div className="space-y-0.5">
                  <div className="text-[11px] font-bold text-[#9C7840] tabular-nums">
                    مرحله {activeMilestone.order} از ۶ · {activeMilestone.phaseNote}
                  </div>
                  <h4 className="text-base sm:text-lg font-extrabold text-[#241C33]">
                    {activeMilestone.title}
                  </h4>
                </div>
                {activeIdx < DEVELOPMENT_MILESTONES.length - 1 && (
                  <button
                    type="button"
                    onClick={() => handleStep(1)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#472C70] hover:text-[#5A3E8C] cursor-pointer whitespace-nowrap"
                  >
                    <span>ایستگاه بعدی</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <p className="text-xs sm:text-sm font-semibold text-[#241C33] leading-relaxed">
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
                    {showMilestoneDetail ? 'بستن جزئیات بیشتر' : 'مشاهده جزئیات بیشتر'}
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

      {/* 1.2 Interactive Cards: فرضیات اولیه و اصلاح آن‌ها (preserved verbatim) */}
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
                      <span>
                        فرضیه {item.order} · {item.driverTag}
                      </span>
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

      {/* 1.3 Dual Visual Separation: تفکیک شواهد تجربی از فرضیات (preserved verbatim) */}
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
