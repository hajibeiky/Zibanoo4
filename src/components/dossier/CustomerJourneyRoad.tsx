import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  Sparkles,
  Search,
  Scale,
  CalendarCheck,
  BellRing,
  MessageSquareHeart,
  ChevronRight,
  ChevronLeft,
  Compass,
  AlertCircle,
  CheckCircle2,
  ArrowUpLeft
} from 'lucide-react';
import { JOURNEY_STAGES_DATA, JourneyStage } from './dossierData';

interface StationAnchor {
  num: number;
  x: number;
  y: number;
  labelSide: 'left' | 'right';
  progressFraction: number;
}

const SVG_W = 460;
const SVG_H = 640;

// C1-continuous ascending S-curve from bottom (Station 1) to top (Station 6)
const ROAD_PATH =
  'M 230 618 L 230 580 C 230 545, 340 520, 340 480 C 340 425, 125 435, 125 380 C 125 325, 335 335, 335 280 C 335 225, 135 235, 135 180 C 135 128, 230 120, 230 82 L 230 44';

const STATION_ANCHORS: StationAnchor[] = [
  { num: 1, x: 230, y: 580, labelSide: 'left', progressFraction: 0.06 },
  { num: 2, x: 340, y: 480, labelSide: 'left', progressFraction: 0.25 },
  { num: 3, x: 125, y: 380, labelSide: 'right', progressFraction: 0.44 },
  { num: 4, x: 335, y: 280, labelSide: 'left', progressFraction: 0.63 },
  { num: 5, x: 135, y: 180, labelSide: 'right', progressFraction: 0.82 },
  { num: 6, x: 230, y: 82, labelSide: 'right', progressFraction: 0.96 }
];

const STAGE_ICONS: Record<number, React.ComponentType<{ className?: string }>> = {
  1: Sparkles,
  2: Search,
  3: Scale,
  4: CalendarCheck,
  5: BellRing,
  6: MessageSquareHeart
};

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶'];
const toPersianNum = (n: number) => PERSIAN_DIGITS[n] ?? String(n);

export const CustomerJourneyRoad: React.FC = () => {
  const [activeNum, setActiveNum] = useState<number>(1);
  const shouldReduceMotion = useReducedMotion();

  const activeStage: JourneyStage =
    JOURNEY_STAGES_DATA.find((s) => s.num === activeNum) || JOURNEY_STAGES_DATA[0];
  const activeAnchor =
    STATION_ANCHORS.find((a) => a.num === activeNum) || STATION_ANCHORS[0];

  const handlePrev = () => {
    setActiveNum((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const handleNext = () => {
    setActiveNum((prev) => (prev < 6 ? prev + 1 : 6));
  };

  const progressScale = activeNum / 6;

  return (
    <div className="space-y-6">
      {/* Top Progress Strip & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-purple-900/10">
        <div className="space-y-2 flex-1">
          <div className="flex items-center justify-between sm:justify-start gap-3">
            <span className="text-xs font-bold tracking-tight text-[#3b185f] tabular-nums">
              ایستگاه {toPersianNum(activeNum)} از ۶
            </span>
            <span className="text-[11px] text-slate-400" aria-hidden="true">·</span>
            <span className="text-xs font-medium text-slate-600">
              {activeStage.shortTitle}
            </span>
          </div>
          <div className="w-full max-w-md h-2 rounded-full bg-purple-100/80 overflow-hidden">
            <motion.div
              className="h-full w-full rounded-full bg-gradient-to-l from-[#3b185f] via-[#5b2a86] to-[#d4af37]"
              style={{ transformOrigin: 'right center' }}
              initial={false}
              animate={{ scaleX: progressScale }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 260, damping: 28 }
              }
            />
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
          <button
            type="button"
            onClick={handlePrev}
            disabled={activeNum === 1}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border border-purple-900/15 bg-white text-[#2a0e44] hover:bg-purple-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
          >
            <ChevronRight className="w-4 h-4" />
            <span>مرحله قبل</span>
          </button>
          <button
            type="button"
            onClick={handleNext}
            disabled={activeNum === 6}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-[#2a0e44] text-white hover:bg-[#3b185f] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>مرحله بعد</span>
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Split: 3D Curved Road Map + Synchronized Detail Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* 3D Ascending Curved Road Container */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="lg:col-span-6 relative rounded-2xl border border-purple-900/10 bg-gradient-to-b from-[#f6f1fc] via-[#FAF8F5] to-[#f1e9fa] p-3 sm:p-5 overflow-hidden"
        >
          {/* Direction Hint */}
          <div className="flex items-center justify-between text-[11px] text-slate-500 mb-2 px-1">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#3b185f]">
              <Compass className="w-3.5 h-3.5 text-[#b58d1e]" />
              <span>مسیر صعودی از پایین به بالا</span>
            </span>
            <span>روی هر ایستگاه کلیک کنید</span>
          </div>

          {/* Aspect-locked Road Stage */}
          <div className="relative w-full max-w-[440px] mx-auto aspect-[460/640] select-none">
            {/* Ambient Finish Glow at Top */}
            <div
              className="pointer-events-none absolute top-[6%] left-1/2 -translate-x-1/2 w-32 h-20 rounded-full blur-2xl opacity-45"
              style={{
                background:
                  'radial-gradient(circle, rgba(212,175,55,0.45) 0%, rgba(59,24,95,0) 75%)'
              }}
            />

            <svg
              viewBox={`0 0 ${SVG_W} ${SVG_H}`}
              className="w-full h-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="zibanoRoadSurface" x1="0%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#220938" />
                  <stop offset="50%" stopColor="#351557" />
                  <stop offset="100%" stopColor="#461e70" />
                </linearGradient>
                <linearGradient id="zibanoRoadGlow" x1="0%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#d4af37" />
                  <stop offset="100%" stopColor="#f4d571" />
                </linearGradient>
                <filter id="roadShadow" x="-15%" y="-10%" width="130%" height="125%">
                  <feDropShadow
                    dx="0"
                    dy="10"
                    stdDeviation="7"
                    floodColor="#1d0930"
                    floodOpacity="0.22"
                  />
                </filter>
              </defs>

              {/* Start / Finish Subtle 3D Pedestals */}
              <ellipse cx="230" cy="618" rx="46" ry="12" fill="#2a0e44" opacity="0.16" />
              <ellipse cx="230" cy="44" rx="48" ry="13" fill="#d4af37" opacity="0.24" />

              {/* 3D Extruded Road Curb / Depth Layer */}
              <path
                d={ROAD_PATH}
                fill="none"
                stroke="#180629"
                strokeWidth="48"
                strokeLinecap="round"
                strokeLinejoin="round"
                transform="translate(0, 7)"
                opacity="0.34"
              />

              {/* Outer Road Shoulder */}
              <motion.path
                d={ROAD_PATH}
                fill="none"
                stroke="#e9dff5"
                strokeWidth="46"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#roadShadow)"
                initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              />

              {/* Asphalt Main Road Deck */}
              <motion.path
                d={ROAD_PATH}
                fill="none"
                stroke="url(#zibanoRoadSurface)"
                strokeWidth="36"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              />

              {/* Matte Gold Dashed Center Line */}
              <path
                d={ROAD_PATH}
                fill="none"
                stroke="#d4af37"
                strokeOpacity="0.45"
                strokeWidth="2.5"
                strokeDasharray="8 10"
                strokeLinecap="round"
              />

              {/* Animated Completed Progress Trace */}
              <motion.path
                d={ROAD_PATH}
                fill="none"
                stroke="url(#zibanoRoadGlow)"
                strokeWidth="4.5"
                strokeLinecap="round"
                initial={false}
                animate={{ pathLength: activeAnchor.progressFraction }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 120, damping: 22 }
                }
              />

              {/* Animated Traveler Character Moving Smoothly Along Stations */}
              <motion.g
                initial={
                  shouldReduceMotion
                    ? { x: activeAnchor.x, y: activeAnchor.y }
                    : { x: 230, y: 604 }
                }
                animate={{
                  x: activeAnchor.x,
                  y: activeAnchor.y
                }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 165, damping: 21, mass: 0.9 }
                }
              >
                {/* Ground Shadow */}
                <ellipse cx="0" cy="24" rx="14" ry="5" fill="#140524" opacity="0.36" />

                {/* Arrival Highlight Ring (one-shot settle on station arrival) */}
                {!shouldReduceMotion && (
                  <motion.circle
                    key={`halo-${activeNum}`}
                    cx="0"
                    cy="0"
                    r="23"
                    fill="none"
                    stroke="#d4af37"
                    strokeWidth="2"
                    initial={{ scale: 0.82, opacity: 0.9 }}
                    animate={{ scale: 1.24, opacity: 0.28 }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                  />
                )}

                {/* Stylized Traveler Pin / Character */}
                <g transform="translate(0, -28)">
                  <path
                    d="M 0 18 C -9 7, -14 -2, -14 -9 C -14 -17, -8 -23, 0 -23 C 8 -23, 14 -17, 14 -9 C 14 -2, 9 7, 0 18 Z"
                    fill="#d4af37"
                    stroke="#2a0e44"
                    strokeWidth="2.5"
                  />
                  <circle cx="0" cy="-11" r="4.5" fill="#2a0e44" />
                  <path
                    d="M -6 -2 C -5 -6, 5 -6, 6 -2"
                    fill="none"
                    stroke="#2a0e44"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </g>
              </motion.g>
            </svg>

            {/* Interactive Station Buttons Overlaid on Exact Anchor Coordinates */}
            {STATION_ANCHORS.map((anchor, index) => {
              const stage = JOURNEY_STAGES_DATA.find((s) => s.num === anchor.num)!;
              const IconComponent = STAGE_ICONS[anchor.num] || Sparkles;
              const isActive = anchor.num === activeNum;
              const isPassed = anchor.num < activeNum;

              const labelPositionClass =
                anchor.labelSide === 'left'
                  ? 'right-full mr-2.5 text-right'
                  : 'left-full ml-2.5 text-left';

              return (
                <motion.div
                  key={anchor.num}
                  initial={
                    shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { duration: 0.25, delay: 0.15 + index * 0.06 }
                  }
                  style={{
                    left: `${(anchor.x / SVG_W) * 100}%`,
                    top: `${(anchor.y / SVG_H) * 100}%`
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
                >
                  <button
                    type="button"
                    onClick={() => setActiveNum(anchor.num)}
                    aria-label={stage.fullTitle}
                    aria-current={isActive ? 'step' : undefined}
                    className={`group relative w-11 h-11 rounded-full flex items-center justify-center transition-transform duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] focus-visible:ring-offset-2 ${
                      isActive
                        ? 'bg-[#d4af37] text-[#2a0e44] shadow-lg ring-4 ring-[#2a0e44]/25 scale-110'
                        : isPassed
                        ? 'bg-[#461e70] text-[#f5da82] border-2 border-[#d4af37] hover:scale-105'
                        : 'bg-white text-[#2a0e44] border-2 border-[#3b185f]/50 shadow-sm hover:border-[#d4af37] hover:scale-105'
                    }`}
                  >
                    <IconComponent className="w-4 h-4" />
                    <span
                      className={`absolute -bottom-1.5 -right-1 w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center tabular-nums border ${
                        isActive
                          ? 'bg-[#2a0e44] text-white border-[#d4af37]'
                          : 'bg-[#FAF8F5] text-[#2a0e44] border-purple-900/20'
                      }`}
                    >
                      {toPersianNum(anchor.num)}
                    </span>

                    {/* Non-overlapping Compact Label */}
                    <span
                      className={`hidden sm:flex items-center gap-1.5 whitespace-nowrap absolute top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all border ${labelPositionClass} ${
                        isActive
                          ? 'bg-[#2a0e44] text-white border-[#2a0e44] shadow-md'
                          : isPassed
                          ? 'bg-white/95 text-[#3b185f] border-purple-900/15'
                          : 'bg-white/90 text-slate-700 border-slate-200/90 group-hover:border-[#3b185f]/40'
                      }`}
                    >
                      <span>{stage.shortTitle}</span>
                    </span>
                  </button>
                </motion.div>
              );
            })}

            {/* Start / End Anchor Labels */}
            <div className="absolute bottom-[1%] left-1/2 -translate-x-1/2 text-[10px] font-bold text-[#3b185f] bg-white/95 px-2.5 py-0.5 rounded-full border border-purple-900/15 whitespace-nowrap">
              نقطه شروع · احساس نیاز
            </div>
            <div className="absolute top-[1%] left-1/2 -translate-x-1/2 text-[10px] font-bold text-[#2a0e44] bg-[#f7e7b4] px-2.5 py-0.5 rounded-full border border-[#d4af37]/60 whitespace-nowrap">
              مقصد نهایی · تجربه ماندگار
            </div>
          </div>

          {/* Mobile Compact Quick-Select Strip (<640px) */}
          <div className="sm:hidden mt-3 grid grid-cols-2 gap-1.5">
            {JOURNEY_STAGES_DATA.map((stage) => {
              const isActive = stage.num === activeNum;
              return (
                <button
                  key={stage.num}
                  type="button"
                  onClick={() => setActiveNum(stage.num)}
                  className={`px-2.5 py-2 rounded-lg text-[11px] font-semibold text-right truncate border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#2a0e44] text-white border-[#2a0e44]'
                      : 'bg-white text-slate-700 border-purple-900/10'
                  }`}
                >
                  {toPersianNum(stage.num)}. {stage.shortTitle}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Synchronized Station Detail Inspector */}
        <div className="lg:col-span-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.num}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="rounded-2xl border border-purple-900/12 bg-white p-5 sm:p-6 space-y-5"
            >
              {/* Header */}
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-100">
                <div className="space-y-1">
                  <div className="text-[11px] font-semibold text-[#9a7414] tabular-nums">
                    ایستگاه {toPersianNum(activeStage.num)} در سفر کاربر
                  </div>
                  <h4 className="text-lg font-extrabold text-[#2a0e44]">
                    {activeStage.fullTitle}
                  </h4>
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3b185f]">
                  <ArrowUpLeft className="w-3.5 h-3.5 text-[#b58d1e]" />
                  <span>{activeStage.emotionShift}</span>
                </div>
              </div>

              {/* Structured Three-Layer Breakdown (clean surface dividers, no nested card bloat) */}
              <div className="divide-y divide-slate-100">
                <div className="pb-4 space-y-1.5">
                  <div className="text-xs font-bold text-slate-800">
                    وضعیت سنتی و نیاز کاربر
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {activeStage.traditionalState}
                  </p>
                </div>

                <div className="py-4 space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-800">
                    <AlertCircle className="w-3.5 h-3.5 text-rose-600" />
                    <span>اصطکاک اصلی</span>
                  </div>
                  <p className="text-xs sm:text-sm text-rose-950/85 leading-relaxed">
                    {activeStage.friction}
                  </p>
                </div>

                <div className="pt-4">
                  <div className="rounded-xl bg-gradient-to-l from-[#2a0e44] to-[#3b185f] text-white p-4 space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#f4d571]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>پاسخ زیبانو در این ایستگاه</span>
                    </div>
                    <p className="text-xs sm:text-sm text-purple-50/95 leading-relaxed">
                      {activeStage.zibanoSolution}
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Jump Step Dots */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>انتخاب مستقیم ایستگاه:</span>
                <div className="flex items-center gap-1.5">
                  {JOURNEY_STAGES_DATA.map((s) => (
                    <button
                      key={s.num}
                      type="button"
                      onClick={() => setActiveNum(s.num)}
                      aria-label={`ایستگاه ${s.num}`}
                      className={`h-2.5 rounded-full transition-all cursor-pointer ${
                        s.num === activeNum
                          ? 'w-7 bg-[#2a0e44]'
                          : s.num < activeNum
                          ? 'w-2.5 bg-[#d4af37]'
                          : 'w-2.5 bg-slate-200 hover:bg-purple-200'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
