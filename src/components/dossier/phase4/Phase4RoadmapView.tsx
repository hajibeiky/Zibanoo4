import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  Flag,
  ChevronDown,
  ChevronUp,
  Database,
  Image as ImageIcon,
  Users,
  ShieldCheck,
  FileWarning,
  CalendarX2,
  AlertTriangle,
  BarChart3,
  Compass,
  Info,
  CheckCircle2
} from 'lucide-react';
import {
  MOUNTAIN_STATIONS,
  TECHNICAL_BOTTLENECKS,
  OPERATIONAL_RISKS,
  SUCCESS_KPIS,
  SUCCESS_KPIS_NOTE,
  ROADMAP_CLOSING_PARAGRAPHS,
  MountainStation,
  SuccessKpiDefinition
} from './phase4Data';

const BOTTLENECK_ICONS = [Database, ImageIcon, Users, ShieldCheck, FileWarning, CalendarX2];

const TRAIL_PATH =
  'M 145 365 C 225 360, 275 292, 395 268 C 495 248, 540 198, 628 162 C 708 130, 765 98, 830 64';

const STATION_PROGRESS: Record<MountainStation['id'], number> = {
  'mvp-base': 0.04,
  'month-3': 0.36,
  'month-6': 0.69,
  summit: 1
};

export const Phase4RoadmapView: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [selectedStationId, setSelectedStationId] =
    useState<MountainStation['id']>('month-3');
  const [openGoalGroupId, setOpenGoalGroupId] = useState<string | null>('m3-1');
  const [openBottleneckId, setOpenBottleneckId] = useState<string | null>('tb-1');
  const [openRiskId, setOpenRiskId] = useState<string | null>('rk-1');
  const [kpiCategory, setKpiCategory] = useState<
    'همه' | SuccessKpiDefinition['category']
  >('همه');

  const activeStation =
    MOUNTAIN_STATIONS.find((s) => s.id === selectedStationId) || MOUNTAIN_STATIONS[0];
  const progress = STATION_PROGRESS[selectedStationId];

  const handleSelectStation = (id: MountainStation['id']) => {
    setSelectedStationId(id);
    const st = MOUNTAIN_STATIONS.find((s) => s.id === id);
    if (st && st.groups.length > 0) {
      setOpenGoalGroupId(st.groups[0].id);
    }
  };

  const filteredKpis = SUCCESS_KPIS.filter((k) =>
    kpiCategory === 'همه' ? true : k.category === kpiCategory
  );

  return (
    <div className="space-y-9">
      {/* 4.1 & 4.2: Pseudo-3D Mountain Climbing Roadmap */}
      <section className="space-y-5">
        <div className="space-y-1">
          <div className="text-xs font-bold text-[#9C7840]">
            زیربخش‌های ۴.۱ و ۴.۲ · مسیر صعود به قله آینده زیبانو
          </div>
          <h3 className="text-base sm:text-lg font-extrabold text-[#241C33]">
            نقشه راه مرحله‌ای از MVP تا آمادگی برای رشد پایدار
          </h3>
          <p className="text-xs text-[#645B75]">
            روی هر ایستگاه روی کوه یا دکمه‌های زیر آن کلیک کنید تا اهداف دقیق آن مرحله نمایش داده شوند.
          </p>
        </div>

        {/* Pseudo-3D Layered SVG Mountain Canvas */}
        <div className="rounded-3xl border border-[#D8CCEC] bg-gradient-to-b from-[#EAF1F9] via-[#F3EEF9] to-[#FAF8FB] overflow-hidden shadow-sm">
          <div className="relative w-full" dir="ltr">
            <svg
              viewBox="0 0 960 430"
              className="w-full h-auto block select-none"
              role="img"
              aria-label="مسیر کوهستانی نقشه راه توسعه آینده زیبانو"
            >
              <defs>
                {/* Sky glow behind summit */}
                <radialGradient id="zibanoSummitGlow" cx="84%" cy="18%" r="42%">
                  <stop offset="0%" stopColor="#FFF7E6" stopOpacity="0.95" />
                  <stop offset="55%" stopColor="#E7D8B9" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#EAF1F9" stopOpacity="0" />
                </radialGradient>

                {/* Distant ridge */}
                <linearGradient id="zibanoRidgeFar" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#D8CCEC" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#EFEAF7" stopOpacity="0.55" />
                </linearGradient>

                {/* Main mountain sunlit facet */}
                <linearGradient id="zibanoFaceLight" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="35%" stopColor="#EDE5FA" />
                  <stop offset="100%" stopColor="#C9B8E6" />
                </linearGradient>

                {/* Main mountain shaded facet (indigo/purple depth) */}
                <linearGradient id="zibanoFaceShade" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6E52A0" />
                  <stop offset="55%" stopColor="#472C70" />
                  <stop offset="100%" stopColor="#2E3573" />
                </linearGradient>

                {/* Mid-slope sunlit facet */}
                <linearGradient id="zibanoMidLight" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#F8F4FC" />
                  <stop offset="100%" stopColor="#D9CCE9" />
                </linearGradient>

                {/* Mid-slope shaded facet */}
                <linearGradient id="zibanoMidShade" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#856BB3" />
                  <stop offset="100%" stopColor="#563C85" />
                </linearGradient>

                {/* Golden summit trail */}
                <linearGradient id="zibanoGoldTrail" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#B88E49" />
                  <stop offset="50%" stopColor="#C8A262" />
                  <stop offset="100%" stopColor="#F0DFB8" />
                </linearGradient>

                {/* Mist fade at base */}
                <linearGradient id="zibanoBaseMist" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FAF8FB" stopOpacity="0" />
                  <stop offset="100%" stopColor="#FAF8FB" stopOpacity="0.96" />
                </linearGradient>

                <filter id="zibanoNodeShadow" x="-40%" y="-40%" width="180%" height="180%">
                  <feDropShadow
                    dx="0"
                    dy="3"
                    stdDeviation="4"
                    floodColor="#241C33"
                    floodOpacity="0.22"
                  />
                </filter>
              </defs>

              {/* Soft ambient summit radiance */}
              <rect width="960" height="430" fill="url(#zibanoSummitGlow)" />

              {/* Subtle sky contour rings */}
              <circle
                cx="830"
                cy="64"
                r="76"
                fill="none"
                stroke="#C8A262"
                strokeOpacity="0.2"
                strokeWidth="1"
              />
              <circle
                cx="830"
                cy="64"
                r="128"
                fill="none"
                stroke="#5A3E8C"
                strokeOpacity="0.1"
                strokeWidth="1"
                strokeDasharray="4 6"
              />

              {/* Far alpine silhouette layer (atmospheric perspective) */}
              <path
                d="M 0 430 L 0 335 L 125 268 L 245 305 L 365 215 L 485 260 L 605 182 L 735 228 L 860 142 L 960 205 L 960 430 Z"
                fill="url(#zibanoRidgeFar)"
              />

              {/* Soft cloud / mist ribbon */}
              <ellipse cx="260" cy="242" rx="135" ry="14" fill="#FFFFFF" fillOpacity="0.52" />
              <ellipse cx="520" cy="186" rx="110" ry="12" fill="#FFFFFF" fillOpacity="0.45" />

              {/* Primary Hero Mountain Peak (3D faceted — summit at 830, 64) */}
              <polygon points="830,64 565,430 818,430" fill="url(#zibanoFaceLight)" />
              <polygon points="830,64 818,430 960,430 960,180" fill="url(#zibanoFaceShade)" />
              {/* Snow/light crest highlight */}
              <polygon points="830,64 780,134 806,125 824,142" fill="#FFFFFF" fillOpacity="0.92" />
              <polygon points="830,64 824,142 848,128 872,136" fill="#E7D8B9" fillOpacity="0.55" />

              {/* Secondary Peak — Station 2 Ridge (628, 162) */}
              <polygon points="628,162 385,430 618,430" fill="url(#zibanoMidLight)" />
              <polygon points="628,162 618,430 790,430" fill="url(#zibanoMidShade)" />
              {/* Facet rim highlight */}
              <polygon points="628,162 575,222 602,216 620,230" fill="#FFFFFF" fillOpacity="0.82" />

              {/* Foreground Slope — Station 1 & Base Camp (395, 268) */}
              <polygon points="395,268 100,430 388,430" fill="#FFFFFF" fillOpacity="0.94" />
              <polygon points="395,268 388,430 578,430" fill="#765CA5" fillOpacity="0.72" />

              {/* Soft left foothill */}
              <polygon points="145,365 0,430 290,430" fill="#EDE5FA" />
              <polygon points="145,365 145,430 315,430" fill="#C9B8E6" fillOpacity="0.6" />

              {/* Ambient base mist */}
              <rect y="365" width="960" height="65" fill="url(#zibanoBaseMist)" />

              {/* Soft shadow beneath dashed trail for 3D lift */}
              <path
                d={TRAIL_PATH}
                fill="none"
                stroke="#241C33"
                strokeOpacity="0.14"
                strokeWidth="7"
                strokeLinecap="round"
                transform="translate(0, 4)"
              />

              {/* Base dashed trail track */}
              <path
                d={TRAIL_PATH}
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.9"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray="10 9"
              />

              {/* Animated illuminated golden ascent path */}
              <motion.path
                d={TRAIL_PATH}
                fill="none"
                stroke="url(#zibanoGoldTrail)"
                strokeWidth="5"
                strokeLinecap="round"
                initial={false}
                animate={{ pathLength: progress }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.65, ease: [0.16, 1, 0.3, 1] }
                }
              />

              {/* Summit Flagpole */}
              <g transform="translate(830, 64)">
                <line x1="0" y1="0" x2="0" y2="-40" stroke="#472C70" strokeWidth="3" strokeLinecap="round" />
                <motion.g
                  style={{ transformOrigin: '0px -29px' }}
                  animate={shouldReduceMotion ? undefined : { rotate: [0, -3.5, 0] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <path
                    d="M 0 -38 L 30 -29 L 0 -20 Z"
                    fill="#C8A262"
                    stroke="#9C7840"
                    strokeWidth="1"
                  />
                </motion.g>
              </g>

              {/* Clickable Mountain Station Markers */}
              {MOUNTAIN_STATIONS.map((station) => {
                const isSelected = station.id === selectedStationId;
                const isSummit = station.id === 'summit';
                const labelY = isSummit ? station.svgY + 34 : station.svgY - 26;
                const labelAnchorX = station.svgX;

                return (
                  <g
                    key={station.id}
                    transform={`translate(${station.svgX}, ${station.svgY})`}
                    onClick={() => handleSelectStation(station.id)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`انتخاب ایستگاه ${station.label}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSelectStation(station.id);
                      }
                    }}
                  >
                    {/* Soft selection halo */}
                    {isSelected && (
                      <motion.circle
                        r="24"
                        fill="#C8A262"
                        fillOpacity="0.22"
                        stroke="#C8A262"
                        strokeWidth="1.5"
                        initial={shouldReduceMotion ? false : { scale: 0.85, opacity: 0.5 }}
                        animate={
                          shouldReduceMotion
                            ? { scale: 1, opacity: 0.85 }
                            : { scale: [0.95, 1.12, 0.95], opacity: [0.85, 0.45, 0.85] }
                        }
                        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                      />
                    )}

                    {/* Primary 3D stone beacon */}
                    <circle
                      r={isSelected ? 15 : 11}
                      fill={isSelected ? '#472C70' : '#FFFFFF'}
                      stroke={isSelected ? '#E7D8B9' : '#472C70'}
                      strokeWidth={isSelected ? 3.5 : 2.5}
                      filter="url(#zibanoNodeShadow)"
                    />
                    <circle
                      r={isSelected ? 5 : 4}
                      fill={isSelected ? '#E7D8B9' : '#C8A262'}
                    />

                    {/* Clean floating label card */}
                    <g transform={`translate(${labelAnchorX - station.svgX}, ${labelY - station.svgY})`}>
                      <rect
                        x="-68"
                        y="-16"
                        width="136"
                        height="26"
                        rx="13"
                        fill={isSelected ? '#472C70' : '#FFFFFF'}
                        fillOpacity="0.96"
                        stroke={isSelected ? '#C8A262' : '#D8CCEC'}
                        strokeWidth="1.2"
                      />
                      <text
                        textAnchor="middle"
                        y="2"
                        fill={isSelected ? '#FFFFFF' : '#241C33'}
                        fontSize="11.5"
                        fontWeight="700"
                        fontFamily="Vazirmatn, sans-serif"
                      >
                        {station.label}
                      </text>
                    </g>
                  </g>
                );
              })}

            </svg>

            {/* Crisp RTL HTML sky caption (never clips across browsers) */}
            <div
              dir="rtl"
              className="hidden sm:block absolute top-4 left-5 text-right pointer-events-none select-none"
            >
              <div className="text-sm font-extrabold text-[#472C70]">
                مسیر صعود به قله آینده زیبانو
              </div>
              <div className="text-[11px] font-medium text-[#645B75] mt-0.5 tabular-nums">
                MVP ← ۳ ماه نخست ← ۶ ماه نخست ← رشد پایدار
              </div>
            </div>
          </div>

          {/* Synchronized Accessible Station Buttons */}
          <div className="p-4 sm:p-5 bg-white/85 border-t border-[#EAE4F2] grid grid-cols-2 lg:grid-cols-4 gap-2.5">
            {MOUNTAIN_STATIONS.map((station) => {
              const isSelected = station.id === selectedStationId;
              return (
                <button
                  key={station.id}
                  type="button"
                  onClick={() => handleSelectStation(station.id)}
                  className={`text-right rounded-2xl border p-3.5 transition-all cursor-pointer space-y-1 ${
                    isSelected
                      ? 'bg-[#472C70] text-white border-[#472C70] shadow-sm'
                      : 'bg-white text-[#241C33] border-[#EAE4F2] hover:border-[#5A3E8C]/40 hover:bg-[#F3EEF9]/55'
                  }`}
                >
                  <div
                    className={`text-[11px] font-bold flex items-center justify-between gap-2 ${
                      isSelected ? 'text-[#E7D8B9]' : 'text-[#9C7840]'
                    }`}
                  >
                    <span>{station.altitudeLabel}</span>
                    {station.id === 'summit' && <Flag className="w-3.5 h-3.5" />}
                  </div>
                  <div className="text-xs sm:text-sm font-extrabold">{station.label}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Synchronized Station Detail Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStation.id}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -5 }}
            transition={{ duration: 0.2 }}
            className="rounded-3xl border border-[#D8CCEC] bg-white p-5 sm:p-6 space-y-5"
          >
            <div className="space-y-1.5 pb-4 border-b border-[#EAE4F2]">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9C7840]">
                <Compass className="w-4 h-4" />
                <span>{activeStation.altitudeLabel}</span>
              </div>
              <h4 className="text-base sm:text-lg font-extrabold text-[#241C33]">
                {activeStation.heading}
              </h4>
              <p className="text-xs sm:text-sm text-[#4E4660] leading-relaxed">
                {activeStation.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 items-start">
              {activeStation.groups.map((grp) => {
                const isOpen =
                  activeStation.groups.length === 1 || openGoalGroupId === grp.id;
                return (
                  <div
                    key={grp.id}
                    className={`rounded-2xl border overflow-hidden transition-colors ${
                      isOpen
                        ? 'border-[#D8CCEC] bg-[#FAF8FB]'
                        : 'border-[#EAE4F2] bg-white hover:bg-[#FAF8FB]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenGoalGroupId(
                          activeStation.groups.length === 1
                            ? grp.id
                            : isOpen
                            ? null
                            : grp.id
                        )
                      }
                      aria-expanded={isOpen}
                      className="w-full text-right p-4 flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-7 h-7 rounded-lg bg-[#472C70] text-[#E7D8B9] flex items-center justify-center text-xs font-bold shrink-0 tabular-nums">
                          {grp.order}
                        </span>
                        <span className="text-xs sm:text-sm font-extrabold text-[#241C33] truncate">
                          {grp.title}
                        </span>
                      </div>
                      {activeStation.groups.length > 1 && (
                        <span className="text-[#5A3E8C] shrink-0">
                          {isOpen ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </span>
                      )}
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={
                            shouldReduceMotion
                              ? { opacity: 1 }
                              : { opacity: 0, height: 0 }
                          }
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={
                            shouldReduceMotion
                              ? { opacity: 1 }
                              : { opacity: 0, height: 0 }
                          }
                          transition={{ duration: 0.18 }}
                          className="overflow-hidden"
                        >
                          <ul className="px-4 pb-4 pt-2 border-t border-[#EAE4F2] space-y-2">
                            {grp.items.map((item, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2 text-xs sm:text-sm text-[#4E4660] leading-relaxed"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#5A3E8C] shrink-0 mt-1" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* 4.3 Technical Bottlenecks & Scalability (6 Interactive Cards) */}
      <section className="space-y-4 pt-6 border-t border-[#EAE4F2]">
        <div className="space-y-1">
          <div className="text-xs font-bold text-[#9C7840] tabular-nums">
            زیربخش ۴.۳ · ۶ گلوگاه فنی و مقیاس‌پذیری
          </div>
          <h3 className="text-base sm:text-lg font-extrabold text-[#241C33]">
            گلوگاه‌های فنی و مقیاس‌پذیری
          </h3>
          <p className="text-xs text-[#645B75]">
            روی هر کارت کلیک کنید تا چالش احتمالی و راهکار پیشنهادی آن باز شود.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 items-start">
          {TECHNICAL_BOTTLENECKS.map((item, idx) => {
            const Icon = BOTTLENECK_ICONS[idx] || Database;
            const isOpen = openBottleneckId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-2xl border overflow-hidden transition-all ${
                  isOpen
                    ? 'border-[#5A3E8C]/45 bg-[#FAF8FB] shadow-sm'
                    : 'border-[#EAE4F2] bg-white hover:border-[#D8CCEC]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenBottleneckId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="w-full text-right p-4 flex items-center justify-between gap-3 cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-9 h-9 rounded-xl bg-[#F3EEF9] text-[#472C70] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[11px] font-bold text-[#9C7840] tabular-nums">
                        گلوگاه {item.order}
                      </div>
                      <h4 className="text-sm font-extrabold text-[#241C33] truncate">
                        {item.title}
                      </h4>
                    </div>
                  </div>
                  <span className="text-[#5A3E8C] shrink-0">
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </span>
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
                      <div className="px-4 pb-4 pt-3 border-t border-[#EAE4F2] space-y-2.5 text-xs">
                        <div>
                          <div className="font-bold text-[#645B75] mb-0.5">چالش احتمالی</div>
                          <p className="text-[#241C33] leading-relaxed">{item.challenge}</p>
                        </div>
                        <div className="rounded-xl bg-[#F3EEF9] p-3">
                          <div className="font-bold text-[#472C70] mb-0.5">راهکار پیشنهادی</div>
                          <p className="text-[#241C33] leading-relaxed">{item.solution}</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4.4 Operational Risks (6 Interactive Cards) */}
      <section className="space-y-4 pt-6 border-t border-[#EAE4F2]">
        <div className="space-y-1">
          <div className="text-xs font-bold text-[#9C7840] tabular-nums">
            زیربخش ۴.۴ · ۶ ریسک عملیاتی
          </div>
          <h3 className="text-base sm:text-lg font-extrabold text-[#241C33]">
            ریسک‌های عملیاتی آینده کسب‌وکار
          </h3>
          <p className="text-xs text-[#645B75]">
            روی هر ریسک کلیک کنید تا راهکار پیشنهادی کاهش آن نمایش داده شود.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 items-start">
          {OPERATIONAL_RISKS.map((risk) => {
            const isOpen = openRiskId === risk.id;
            return (
              <div
                key={risk.id}
                className={`rounded-2xl border overflow-hidden transition-all ${
                  isOpen
                    ? 'border-[#C8A262] bg-[#F7F1E5]/55 shadow-sm'
                    : 'border-[#EAE4F2] bg-white hover:border-[#E7D8B9]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenRiskId(isOpen ? null : risk.id)}
                  aria-expanded={isOpen}
                  className="w-full text-right p-4 space-y-2 cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#9C7840] tabular-nums">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>ریسک {risk.order}</span>
                    </span>
                    <span className="text-[#9C7840] shrink-0">
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </span>
                  </div>
                  <h4 className="text-sm font-extrabold text-[#241C33] leading-snug">
                    {risk.title}
                  </h4>
                  <p className="text-xs text-[#4E4660] leading-relaxed">
                    {risk.description}
                  </p>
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
                      <div className="px-4 pb-4 pt-3 border-t border-[#E7D8B9]/80 bg-white/75 space-y-1 text-xs">
                        <div className="font-bold text-[#472C70]">راهکار کاهش ریسک</div>
                        <p className="text-[#4E4660] leading-relaxed">{risk.mitigation}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4.5 Proposed Success KPIs (ZERO fabricated numbers/percentages/charts) */}
      <section className="space-y-4 pt-6 border-t border-[#EAE4F2]">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1">
            <div className="text-xs font-bold text-[#9C7840] tabular-nums">
              زیربخش ۴.۵ · ۹ شاخص آینده (بدون عدد ساختگی)
            </div>
            <h3 className="text-base sm:text-lg font-extrabold text-[#241C33]">
              شاخص‌های پیشنهادی ارزیابی موفقیت
            </h3>
            <p className="text-xs text-[#645B75]">
              معیارهایی که پس از جمع‌آوری داده‌های واقعی، مبنای سنجش عملکرد نقشه راه خواهند بود.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="فیلتر دسته‌بندی شاخص‌ها"
            className="inline-flex flex-wrap items-center p-1 rounded-xl bg-[#F3EEF9] border border-[#D8CCEC]"
          >
            {(['همه', 'بازار', 'رزرو', 'شبیه‌ساز', 'مالی و رضایت'] as const).map((cat) => {
              const active = kpiCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setKpiCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#472C70] text-white shadow-sm'
                      : 'text-[#645B75] hover:text-[#472C70]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {filteredKpis.map((kpi) => (
            <div
              key={kpi.id}
              className="rounded-2xl border border-[#EAE4F2] bg-[#FAF8FB] p-4 space-y-2.5 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                <span className="text-[#9C7840] tabular-nums">
                  شاخص {kpi.order} · {kpi.category}
                </span>
                <BarChart3 className="w-4 h-4 text-[#5A3E8C]" />
              </div>
              <div className="text-xs sm:text-sm font-extrabold text-[#241C33] leading-snug">
                {kpi.label}
              </div>
              <div className="pt-2 border-t border-[#EAE4F2] text-[11px] font-medium text-[#645B75]">
                وضعیت: در انتظار جمع‌آوری داده واقعی
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-[#E7D8B9] bg-[#F7F1E5] p-4 text-xs sm:text-sm text-[#6D4E1D] leading-relaxed flex items-start gap-2.5">
          <Info className="w-4 h-4 text-[#9C7840] shrink-0 mt-0.5" />
          <span>{SUCCESS_KPIS_NOTE}</span>
        </div>
      </section>

      {/* 4.6 Roadmap Closing */}
      <section className="rounded-3xl bg-gradient-to-l from-[#472C70] via-[#5A3E8C] to-[#2E3573] text-white p-6 sm:p-7 space-y-3">
        <div className="text-xs font-bold text-[#E7D8B9] flex items-center gap-2">
          <Flag className="w-4 h-4" />
          <span>زیربخش ۴.۶ · جمع‌بندی نقشه راه</span>
        </div>
        {ROADMAP_CLOSING_PARAGRAPHS.map((paragraph, idx) => (
          <p key={idx} className="text-xs sm:text-sm text-[#F3EEF9] leading-relaxed">
            {paragraph}
          </p>
        ))}
      </section>
    </div>
  );
};
