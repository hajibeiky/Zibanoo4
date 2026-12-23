import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  AlertTriangle,
  HelpCircle,
  GitMerge,
  Clock,
  Users,
  MapPin,
  Compass,
  ArrowLeft,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  Search,
  DollarSign,
  Images,
  Sparkles,
  CalendarClock,
  Home,
  CheckCircle2,
  Quote,
  Flag,
  Layers,
  Gem,
  Network,
  LayoutGrid,
  Coins,
  GitCompare,
  ArrowRight,
  TrendingUp,
  Share2,
  UserCheck,
  Filter,
  ShieldCheck,
  ClipboardCheck,
  History,
  RefreshCcw,
  Table2,
  Mountain,
  Workflow
} from 'lucide-react';
import {
  DOSSIER_SECTIONS,
  FRICTIONS_DATA,
  EIGHT_QUESTIONS_DATA,
  INTERVIEWS_DATA,
  ROADMAP_ITEMS
} from './dossierData';
import { PHASE2_SECTIONS } from './phase2Data';
import { PHASE3_SECTIONS } from './phase3/phase3Data';
import { PHASE4_SECTIONS } from './phase4/phase4Data';
import { IdeaClassificationFlow } from './IdeaClassificationFlow';
import { TimeCostComparisonChart } from './TimeCostComparisonChart';
import { CustomerJourneyRoad } from './CustomerJourneyRoad';
import { DossierOverviewHub, AnyDossierSectionId } from './DossierOverviewHub';
import { ValueAndSurplusView } from './ValueAndSurplusView';
import { IntermediaryAnalysisView } from './IntermediaryAnalysisView';
import { BusinessModelCanvasView } from './BusinessModelCanvasView';
import { RevenueArchitectureView } from './RevenueArchitectureView';
import { CompetitorMatrixView } from './CompetitorMatrixView';
import { Phase3EconomicView } from './phase3/Phase3EconomicView';
import { Phase3DigitalPresenceView } from './phase3/Phase3DigitalPresenceView';
import { Phase3PersonasView } from './phase3/Phase3PersonasView';
import { Phase3AidaFunnelView } from './phase3/Phase3AidaFunnelView';
import { Phase3TrustPrivacyView } from './phase3/Phase3TrustPrivacyView';
import { Phase3MvpScenariosView } from './phase3/Phase3MvpScenariosView';
import { Phase4NarrativeView } from './phase4/Phase4NarrativeView';
import { Phase4EvolutionView } from './phase4/Phase4EvolutionView';
import { Phase4MatrixView } from './phase4/Phase4MatrixView';
import { Phase4RoadmapView } from './phase4/Phase4RoadmapView';
import { Phase4ArchitectureView } from './phase4/Phase4ArchitectureView';

type SectionId = AnyDossierSectionId;

const SECTION_ICONS: Record<SectionId, React.ComponentType<{ className?: string }>> = {
  frictions: AlertTriangle,
  questions: HelpCircle,
  classification: GitMerge,
  'time-cost': Clock,
  validation: Users,
  journey: MapPin,
  roadmap: Compass,
  'value-surplus': Gem,
  intermediary: Network,
  bmc: LayoutGrid,
  revenue: Coins,
  competitors: GitCompare,
  'p3-economics': TrendingUp,
  'p3-digital-map': Share2,
  'p3-personas': UserCheck,
  'p3-aida': Filter,
  'p3-trust': ShieldCheck,
  'p3-mvp': ClipboardCheck,
  'p4-narrative': History,
  'p4-evolution': RefreshCcw,
  'p4-matrix': Table2,
  'p4-roadmap': Mountain,
  'p4-architecture': Workflow
};

const ALL_SECTIONS = [
  ...DOSSIER_SECTIONS.map((s) => ({ ...s, phaseLabel: 'فاز اول' as const })),
  ...PHASE2_SECTIONS.map((s) => ({ ...s, phaseLabel: 'فاز دوم' as const })),
  ...PHASE3_SECTIONS.map((s) => ({ ...s, phaseLabel: 'فاز سوم' as const })),
  ...PHASE4_SECTIONS.map((s) => ({ ...s, phaseLabel: 'فاز چهارم' as const }))
];

const FRICTION_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'scattered-info': Search,
  'price-opacity': DollarSign,
  'portfolio-mess': Images,
  'face-simulator': Sparkles,
  'booking-friction': CalendarClock,
  'home-access': Home
};

const toPersianDigits = (val: number | string) =>
  String(val).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);

export const BusinessDossierView: React.FC<{ onGoToMVP: () => void }> = ({ onGoToMVP }) => {
  const [viewMode, setViewMode] = useState<'hub' | 'detail'>('hub');
  const [activeSection, setActiveSection] = useState<SectionId>('frictions');
  const [selectedFrictionId, setSelectedFrictionId] = useState<string>(FRICTIONS_DATA[0].id);

  // Section 2 (8 Questions): Desktop master-detail + viewed tracker, Mobile accordion
  const [activeQuestionNum, setActiveQuestionNum] = useState<number>(1);
  const [viewedQuestions, setViewedQuestions] = useState<number[]>([1]);
  const [mobileOpenQuestion, setMobileOpenQuestion] = useState<number | null>(1);

  // Section 5 (Field Interviews): Role filter + active spotlight + expandable extra note
  const [interviewFilter, setInterviewFilter] = useState<'all' | 'customer' | 'barber'>('all');
  const [selectedInterviewId, setSelectedInterviewId] = useState<string>(INTERVIEWS_DATA[0].id);
  const [expandedInterviewNote, setExpandedInterviewNote] = useState<boolean>(true);

  // Section 7 (Roadmap): Timeline selection
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<string>(ROADMAP_ITEMS[0].id);

  const shouldReduceMotion = useReducedMotion();

  const activeIndex = ALL_SECTIONS.findIndex((s) => s.id === activeSection);
  const currentMeta = ALL_SECTIONS[activeIndex] || ALL_SECTIONS[0];

  const handleSelectSection = (id: SectionId) => {
    setActiveSection(id);
    setViewMode('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHub = () => {
    setViewMode('hub');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrevSection = () => {
    if (activeIndex > 0) {
      setActiveSection(ALL_SECTIONS[activeIndex - 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNextSection = () => {
    if (activeIndex < ALL_SECTIONS.length - 1) {
      setActiveSection(ALL_SECTIONS[activeIndex + 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectQuestion = (num: number) => {
    setActiveQuestionNum(num);
    setViewedQuestions((prev) => (prev.includes(num) ? prev : [...prev, num]));
  };

  const handleToggleMobileQuestion = (num: number) => {
    setMobileOpenQuestion((prev) => (prev === num ? null : num));
    setViewedQuestions((prev) => (prev.includes(num) ? prev : [...prev, num]));
  };

  const activeQuestion =
    EIGHT_QUESTIONS_DATA.find((q) => q.num === activeQuestionNum) ||
    EIGHT_QUESTIONS_DATA[0];

  const activeFriction =
    FRICTIONS_DATA.find((f) => f.id === selectedFrictionId) || FRICTIONS_DATA[0];

  const filteredInterviews = INTERVIEWS_DATA.filter((item) =>
    interviewFilter === 'all' ? true : item.role === interviewFilter
  );

  const activeInterviewIndex = Math.max(
    0,
    filteredInterviews.findIndex((i) => i.id === selectedInterviewId)
  );
  const activeInterview =
    filteredInterviews[activeInterviewIndex] || filteredInterviews[0];

  const handleFilterInterviews = (role: 'all' | 'customer' | 'barber') => {
    setInterviewFilter(role);
    const nextList = INTERVIEWS_DATA.filter((item) =>
      role === 'all' ? true : item.role === role
    );
    if (nextList.length > 0 && !nextList.some((i) => i.id === selectedInterviewId)) {
      setSelectedInterviewId(nextList[0].id);
    }
  };

  const handlePrevInterview = () => {
    if (activeInterviewIndex > 0) {
      setSelectedInterviewId(filteredInterviews[activeInterviewIndex - 1].id);
    }
  };

  const handleNextInterview = () => {
    if (activeInterviewIndex < filteredInterviews.length - 1) {
      setSelectedInterviewId(filteredInterviews[activeInterviewIndex + 1].id);
    }
  };

  const activeMilestone =
    ROADMAP_ITEMS.find((m) => m.id === selectedMilestoneId) || ROADMAP_ITEMS[0];

  return (
    <div dir="rtl" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Executive Dossier Framing Banner */}
      <header className="rounded-3xl bg-gradient-to-l from-[#472C70] via-[#5A3E8C] to-[#2E3573] text-white p-5 sm:p-7 border border-[#39225C]/20 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#E7D8B9] font-semibold">
              <Layers className="w-4 h-4" />
              <span>پرونده تحلیلی کسب‌وکار زیبانو</span>
              <span className="text-[#D8CCEC]/60" aria-hidden="true">·</span>
              <span className="text-[#F3EEF9] tabular-nums">
                {viewMode === 'hub'
                  ? 'نمای جامع ۲۳ بخش (فاز اول، دوم، سوم و چهارم)'
                  : `${currentMeta.phaseLabel} · بخش ${currentMeta.number} از ۲۳`}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white [text-wrap:balance]">
              تحلیل مسئله، معماری ارزش، بوم کسب‌وکار، اقتصاد، MVP و ارزیابی آینده زیبانو
            </h1>
            <p className="text-xs sm:text-sm text-[#F3EEF9]/90 leading-relaxed">
              این پرونده شامل ۷ محور تحلیلی فاز اول، ۵ محور فاز دوم، ۶ محور فاز سوم و ۵ محور فاز چهارم (ارزیابی نقادانه مسیر توسعه، بازنگری سناریوها، ماتریس ۱۲ سناریو، نقشه راه آینده و نقشه معماری فنی و جریان کسب‌وکار) به صورت تعاملی است.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {viewMode === 'detail' && (
              <button
                type="button"
                onClick={handleBackToHub}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-white/15 hover:bg-white/25 text-white border border-white/20 font-semibold text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <ArrowRight className="w-4 h-4" />
                <span>معرفی پرونده (۲۳ کارت)</span>
              </button>
            )}
            <button
              type="button"
              onClick={onGoToMVP}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#E7D8B9] hover:bg-[#EFE3CA] text-[#241C33] font-bold text-xs sm:text-sm transition-colors shadow-sm cursor-pointer whitespace-nowrap"
            >
              <span>ورود به سامانه عملیاتی (MVP)</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* HUB OVERVIEW MODE (7 Phase 1 Cards + 5 Phase 2 Cards) */}
      {viewMode === 'hub' ? (
        <DossierOverviewHub onSelectSection={handleSelectSection} />
      ) : (
        <>
          {/* Mobile Compact Section Selector */}
          <div className="lg:hidden">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
              <button
                type="button"
                onClick={handleBackToHub}
                className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border border-[#D8CCEC] bg-[#F3EEF9] text-[#472C70] cursor-pointer whitespace-nowrap"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>همه کارت‌ها</span>
              </button>
              {ALL_SECTIONS.map((sec) => {
                const Icon = SECTION_ICONS[sec.id];
                const isActive = sec.id === activeSection;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => handleSelectSection(sec.id)}
                    className={`shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-[#472C70] text-white border-[#472C70] shadow-sm'
                        : 'bg-white text-[#4E4660] border-[#EAE4F2] hover:bg-[#F3EEF9]'
                    }`}
                  >
                    <Icon
                      className={`w-3.5 h-3.5 ${
                        isActive ? 'text-[#E7D8B9]' : 'text-[#5A3E8C]'
                      }`}
                    />
                    <span className="tabular-nums">{sec.number}.</span>
                    <span>{sec.shortTitle}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Layout: Sticky Sidebar TOC + Interactive Content Surface */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Desktop Sidebar Navigation */}
            <aside className="hidden lg:block lg:col-span-3 sticky top-24">
              <nav
                aria-label="فهرست بخش‌های پرونده تحلیلی"
                className="rounded-2xl border border-[#EAE4F2] bg-white p-3 space-y-1.5"
              >
                <button
                  type="button"
                  onClick={handleBackToHub}
                  className="w-full px-3 py-2 rounded-xl bg-[#F3EEF9] hover:bg-[#EAE1F7] text-[#472C70] text-xs font-bold flex items-center justify-between transition-colors cursor-pointer mb-2"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <LayoutGrid className="w-3.5 h-3.5" />
                    <span>صفحه معرفی پرونده</span>
                  </span>
                  <span className="tabular-nums text-[11px]">۲۳ کارت</span>
                </button>

                <div className="px-2.5 pt-1 pb-1 text-[11px] font-bold text-[#645B75] flex items-center justify-between">
                  <span>فاز اول (۱ تا ۷)</span>
                </div>

                {ALL_SECTIONS.slice(0, 7).map((sec) => {
                  const Icon = SECTION_ICONS[sec.id];
                  const isActive = sec.id === activeSection;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => handleSelectSection(sec.id)}
                      className={`w-full text-right px-2.5 py-2 rounded-xl flex items-center gap-2 text-xs font-semibold transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#472C70] text-white shadow-sm'
                          : 'text-[#4E4660] hover:bg-[#F3EEF9] hover:text-[#472C70]'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 tabular-nums text-[10px] font-bold ${
                          isActive
                            ? 'bg-[#E7D8B9] text-[#241C33]'
                            : 'bg-[#F3EEF9] text-[#472C70]'
                        }`}
                      >
                        {sec.number}
                      </span>
                      <span className="flex-1 truncate">{sec.shortTitle}</span>
                      <Icon
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isActive ? 'text-[#E7D8B9]' : 'text-[#8F85A3]'
                        }`}
                      />
                    </button>
                  );
                })}

                <div className="px-2.5 pt-3 pb-1 text-[11px] font-bold text-[#9C7840] border-t border-[#EAE4F2] mt-2 flex items-center justify-between">
                  <span>فاز دوم (۸ تا ۱۲)</span>
                </div>

                {ALL_SECTIONS.slice(7, 12).map((sec) => {
                  const Icon = SECTION_ICONS[sec.id];
                  const isActive = sec.id === activeSection;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => handleSelectSection(sec.id)}
                      className={`w-full text-right px-2.5 py-2 rounded-xl flex items-center gap-2 text-xs font-semibold transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#472C70] text-white shadow-sm'
                          : 'text-[#4E4660] hover:bg-[#F3EEF9] hover:text-[#472C70]'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 tabular-nums text-[10px] font-bold ${
                          isActive
                            ? 'bg-[#E7D8B9] text-[#241C33]'
                            : 'bg-[#F7F1E5] text-[#9C7840]'
                        }`}
                      >
                        {sec.number}
                      </span>
                      <span className="flex-1 truncate">{sec.shortTitle}</span>
                      <Icon
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isActive ? 'text-[#E7D8B9]' : 'text-[#8F85A3]'
                        }`}
                      />
                    </button>
                  );
                })}

                <div className="px-2.5 pt-3 pb-1 text-[11px] font-bold text-[#9C7840] border-t border-[#EAE4F2] mt-2 flex items-center justify-between">
                  <span>فاز سوم (۱۳ تا ۱۸)</span>
                </div>

                {ALL_SECTIONS.slice(12, 18).map((sec) => {
                  const Icon = SECTION_ICONS[sec.id];
                  const isActive = sec.id === activeSection;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => handleSelectSection(sec.id)}
                      className={`w-full text-right px-2.5 py-2 rounded-xl flex items-center gap-2 text-xs font-semibold transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#472C70] text-white shadow-sm'
                          : 'text-[#4E4660] hover:bg-[#F3EEF9] hover:text-[#472C70]'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 tabular-nums text-[10px] font-bold ${
                          isActive
                            ? 'bg-[#E7D8B9] text-[#241C33]'
                            : 'bg-[#F7F1E5] text-[#9C7840]'
                        }`}
                      >
                        {sec.number}
                      </span>
                      <span className="flex-1 truncate">{sec.shortTitle}</span>
                      <Icon
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isActive ? 'text-[#E7D8B9]' : 'text-[#8F85A3]'
                        }`}
                      />
                    </button>
                  );
                })}

                <div className="px-2.5 pt-3 pb-1 text-[11px] font-bold text-[#2E3573] border-t border-[#EAE4F2] mt-2 flex items-center justify-between">
                  <span>فاز چهارم (۱۹ تا ۲۳)</span>
                </div>

                {ALL_SECTIONS.slice(18).map((sec) => {
                  const Icon = SECTION_ICONS[sec.id];
                  const isActive = sec.id === activeSection;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => handleSelectSection(sec.id)}
                      className={`w-full text-right px-2.5 py-2 rounded-xl flex items-center gap-2 text-xs font-semibold transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#472C70] text-white shadow-sm'
                          : 'text-[#4E4660] hover:bg-[#F3EEF9] hover:text-[#472C70]'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 tabular-nums text-[10px] font-bold ${
                          isActive
                            ? 'bg-[#E7D8B9] text-[#241C33]'
                            : 'bg-[#EAF1F9] text-[#2E3573]'
                        }`}
                      >
                        {sec.number}
                      </span>
                      <span className="flex-1 truncate">{sec.shortTitle}</span>
                      <Icon
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isActive ? 'text-[#E7D8B9]' : 'text-[#8F85A3]'
                        }`}
                      />
                    </button>
                  );
                })}
              </nav>
            </aside>

            {/* Active Section Workspace */}
            <main className="lg:col-span-9 min-w-0">
              <div className="rounded-3xl border border-[#EAE4F2] bg-white p-5 sm:p-7 space-y-6">
                {/* Section Title Header */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 border-b border-[#EAE4F2]">
                  <div className="space-y-1">
                    <div className="text-xs font-bold text-[#9C7840] tabular-nums">
                      {currentMeta.phaseLabel} · بخش {currentMeta.number} از ۲۳
                    </div>
                    <h2 className="text-lg sm:text-xl font-extrabold text-[#241C33]">
                      {currentMeta.number}. {currentMeta.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#4E4660] leading-relaxed">
                      {currentMeta.subtitle}
                    </p>
                  </div>
                </div>

            {/* Section Content Switcher */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                {/* SECTION 1: FRICTIONS WITH GRAPHICAL CONNECTION TO SOLUTION */}
                {activeSection === 'frictions' && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
                      {FRICTIONS_DATA.map((item) => {
                        const Icon = FRICTION_ICONS[item.id] || AlertTriangle;
                        const isSelected = item.id === selectedFrictionId;

                        return (
                          <motion.button
                            key={item.id}
                            type="button"
                            onClick={() => setSelectedFrictionId(item.id)}
                            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                            className={`text-right rounded-2xl p-4 border transition-colors flex flex-col justify-between gap-3 cursor-pointer ${
                              isSelected
                                ? 'bg-[#472C70] text-white border-[#472C70] shadow-sm'
                                : 'bg-[#FAF8FB] text-[#241C33] border-[#EAE4F2] hover:border-[#5A3E8C]/35 hover:bg-[#F3EEF9]/70'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <motion.div
                                animate={
                                  isSelected && !shouldReduceMotion
                                    ? { scale: [1, 1.08, 1] }
                                    : { scale: 1 }
                                }
                                transition={{ duration: 0.25 }}
                                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                                  isSelected
                                    ? 'bg-[#E7D8B9] text-[#241C33]'
                                    : 'bg-white text-[#472C70] border border-[#EAE4F2]'
                                }`}
                              >
                                <Icon className="w-4 h-4" />
                              </motion.div>
                              <span
                                className={`text-[11px] font-bold tabular-nums ${
                                  isSelected ? 'text-[#E7D8B9]' : 'text-[#8F85A3]'
                                }`}
                              >
                                ایستگاه {item.num}
                              </span>
                            </div>

                            <div className="space-y-1">
                              <h3
                                className={`text-xs sm:text-sm font-bold leading-snug ${
                                  isSelected ? 'text-white' : 'text-[#241C33]'
                                }`}
                              >
                                {item.title}
                              </h3>
                              <p
                                className={`text-[11px] leading-relaxed line-clamp-1 ${
                                  isSelected ? 'text-[#F3EEF9]/90' : 'text-[#645B75]'
                                }`}
                              >
                                {item.shortSummary}
                              </p>
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>

                    {/* Visual Graphic Connector Line (Problem -> Zibano Solution) */}
                    <div className="flex items-center justify-center -my-3" aria-hidden="true">
                      <svg viewBox="0 0 240 28" className="w-48 h-7 overflow-visible">
                        <motion.path
                          key={`connector-${activeFriction.id}`}
                          d="M 120 0 L 120 26"
                          fill="none"
                          stroke="#C8A262"
                          strokeWidth="2.5"
                          strokeDasharray="4 4"
                          initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.3 }}
                        />
                        <circle cx="120" cy="4" r="3.5" fill="#5A3E8C" />
                        <circle cx="120" cy="24" r="4" fill="#C8A262" />
                      </svg>
                    </div>

                    {/* Synchronized Friction & Solution Surface (Clean dividers, no heavy nested boxes) */}
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeFriction.id}
                        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                        transition={{ duration: 0.18 }}
                        className="rounded-2xl border border-[#EAE4F2] bg-[#FAF8FB] p-5 sm:p-6 space-y-5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EAE4F2]">
                          <h4 className="text-sm sm:text-base font-extrabold text-[#241C33]">
                            {activeFriction.num}. {activeFriction.title}
                          </h4>
                          {activeFriction.highlight && (
                            <span className="text-[11px] font-bold text-[#9C7840] inline-flex items-center gap-1">
                              <Sparkles className="w-3.5 h-3.5" />
                              <span>نقطه تمایز کلیدی زیبانو</span>
                            </span>
                          )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
                          {/* Problem + Impact with Hairline Divider */}
                          <div className="md:col-span-7 divide-y divide-[#EAE4F2] space-y-4">
                            <div className="pb-4 space-y-1.5">
                              <div className="text-xs font-bold text-[#241C33]">
                                شرح اصطکاک در بازار سنتی
                              </div>
                              <p className="text-xs sm:text-sm text-[#4E4660] leading-relaxed">
                                {activeFriction.problemDetail}
                              </p>
                            </div>

                            <div className="pt-1 space-y-1.5">
                              <div className="text-xs font-bold text-[#9E4456]">
                                پیامد برای مشتری یا سالن
                              </div>
                              <p className="text-xs sm:text-sm text-[#7A3544] leading-relaxed">
                                {activeFriction.impact}
                              </p>
                            </div>
                          </div>

                          {/* Visual Horizontal Bridge + Solution */}
                          <div className="md:col-span-5 flex items-stretch gap-3">
                            <div className="hidden md:flex flex-col items-center justify-center shrink-0" aria-hidden="true">
                              <div className="w-6 h-[2px] bg-[#C8A262]" />
                            </div>
                            <div className="flex-1 rounded-2xl bg-gradient-to-br from-[#472C70] to-[#2E3573] text-white p-4 sm:p-5 flex flex-col justify-center space-y-2">
                              <div className="text-xs font-bold text-[#E7D8B9] inline-flex items-center gap-1.5">
                                <CheckCircle2 className="w-4 h-4" />
                                <span>پاسخ مستقیم زیبانو</span>
                              </div>
                              <p className="text-xs sm:text-sm text-[#F3EEF9] leading-relaxed">
                                {activeFriction.zibanoSolution}
                              </p>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                )}

                {/* SECTION 2: EIGHT QUESTIONS (DESKTOP SPLIT MASTER-DETAIL + MOBILE ACCORDION) */}
                {activeSection === 'questions' && (
                  <div className="space-y-5">
                    {/* Truthful Viewed Questions Progress Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EAE4F2]">
                      <span className="text-xs text-[#645B75]">
                        روی هر پرسش کلیک کنید تا استدلال و جمع‌بندی آن را ببینید.
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-bold text-[#472C70] tabular-nums">
                          پرسش‌های بررسی‌شده: {toPersianDigits(viewedQuestions.length)} از ۸
                        </span>
                        <div className="w-24 h-1.5 rounded-full bg-[#EAE4F2] overflow-hidden">
                          <motion.div
                            className="h-full w-full rounded-full bg-[#C8A262]"
                            style={{ transformOrigin: 'right center' }}
                            initial={false}
                            animate={{ scaleX: viewedQuestions.length / 8 }}
                            transition={
                              shouldReduceMotion ? { duration: 0 } : { duration: 0.25 }
                            }
                          />
                        </div>
                      </div>
                    </div>

                    {/* Desktop Master-Detail Split */}
                    <div className="hidden md:grid md:grid-cols-12 gap-5 items-start">
                      <div className="md:col-span-5 space-y-1.5">
                        {EIGHT_QUESTIONS_DATA.map((q) => {
                          const isActive = q.num === activeQuestionNum;
                          const isViewed = viewedQuestions.includes(q.num);
                          return (
                            <button
                              key={q.num}
                              type="button"
                              onClick={() => handleSelectQuestion(q.num)}
                              className={`w-full text-right px-3.5 py-3 rounded-xl border flex items-center gap-3 transition-all cursor-pointer ${
                                isActive
                                  ? 'bg-[#472C70] text-white border-[#472C70] shadow-sm'
                                  : 'bg-[#FAF8FB] text-[#241C33] border-[#EAE4F2] hover:bg-[#F3EEF9]/70'
                              }`}
                            >
                              <span
                                className={`w-6 h-6 rounded-lg flex items-center justify-center text-[11px] font-bold shrink-0 tabular-nums ${
                                  isActive
                                    ? 'bg-[#E7D8B9] text-[#241C33]'
                                    : isViewed
                                    ? 'bg-[#F3EEF9] text-[#472C70]'
                                    : 'bg-white text-[#645B75] border border-[#EAE4F2]'
                                }`}
                              >
                                {toPersianDigits(q.num)}
                              </span>
                              <span className="text-xs font-semibold leading-snug flex-1">
                                {q.title}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="md:col-span-7">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={activeQuestion.num}
                            initial={
                              shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }
                            }
                            animate={{ opacity: 1, y: 0 }}
                            exit={
                              shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }
                            }
                            transition={{ duration: 0.18 }}
                            className="rounded-2xl border border-[#EAE4F2] bg-[#FAF8FB] p-5 sm:p-6 space-y-4"
                          >
                            <div className="pb-3 border-b border-[#EAE4F2] space-y-1">
                              <div className="text-[11px] font-bold text-[#9C7840] tabular-nums">
                                پرسش {toPersianDigits(activeQuestion.num)} از ۸ ·{' '}
                                {activeQuestion.takeaway}
                              </div>
                              <h3 className="text-base font-extrabold text-[#241C33]">
                                {activeQuestion.title}
                              </h3>
                            </div>

                            <p className="text-xs sm:text-sm text-[#4E4660] leading-relaxed">
                              {activeQuestion.summary}
                            </p>

                            {activeQuestion.bullets && activeQuestion.bullets.length > 0 && (
                              <ul className="space-y-2 pt-1">
                                {activeQuestion.bullets.map((b, idx) => (
                                  <li
                                    key={idx}
                                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#4E4660] leading-relaxed"
                                  >
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#C8A262] mt-2 shrink-0" />
                                    <span>{b}</span>
                                  </li>
                                ))}
                              </ul>
                            )}

                            {activeQuestion.conclusion && (
                              <div className="pt-3 border-t border-[#EAE4F2] text-xs font-bold text-[#472C70]">
                                جمع‌بندی: {activeQuestion.conclusion}
                              </div>
                            )}
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* Mobile Accordion Layout */}
                    <div className="md:hidden space-y-2.5">
                      {EIGHT_QUESTIONS_DATA.map((q) => {
                        const isOpen = mobileOpenQuestion === q.num;
                        return (
                          <div
                            key={q.num}
                            className={`rounded-2xl border transition-colors ${
                              isOpen
                                ? 'border-[#D8CCEC] bg-[#FAF8FB]'
                                : 'border-[#EAE4F2] bg-white'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => handleToggleMobileQuestion(q.num)}
                              aria-expanded={isOpen}
                              className="w-full text-right px-4 py-3.5 flex items-center justify-between gap-3 cursor-pointer"
                            >
                              <div className="flex items-start gap-3 min-w-0">
                                <span
                                  className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 tabular-nums ${
                                    isOpen
                                      ? 'bg-[#472C70] text-[#E7D8B9]'
                                      : 'bg-[#F3EEF9] text-[#472C70]'
                                  }`}
                                >
                                  {toPersianDigits(q.num)}
                                </span>
                                <div className="min-w-0 space-y-0.5">
                                  <div className="text-xs font-bold text-[#241C33]">
                                    {q.title}
                                  </div>
                                  <div className="text-[11px] text-[#9C7840] font-medium truncate">
                                    {q.takeaway}
                                  </div>
                                </div>
                              </div>
                              <span className="shrink-0 text-[#645B75]">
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
                                  transition={{ duration: 0.2 }}
                                  className="overflow-hidden"
                                >
                                  <div className="px-4 pb-4 pt-1 pr-14 space-y-2.5 text-xs text-[#4E4660] leading-relaxed">
                                    <p>{q.summary}</p>
                                    {q.bullets && q.bullets.length > 0 && (
                                      <ul className="space-y-1.5">
                                        {q.bullets.map((b, idx) => (
                                          <li
                                            key={idx}
                                            className="flex items-start gap-2 text-xs text-[#645B75]"
                                          >
                                            <span className="w-1.5 h-1.5 rounded-full bg-[#C8A262] mt-1.5 shrink-0" />
                                            <span>{b}</span>
                                          </li>
                                        ))}
                                      </ul>
                                    )}
                                    {q.conclusion && (
                                      <div className="pt-1 text-xs font-semibold text-[#472C70]">
                                        جمع‌بندی: {q.conclusion}
                                      </div>
                                    )}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* SECTION 3: CLASSIFICATION & BOUNDARIES */}
                {activeSection === 'classification' && <IdeaClassificationFlow />}

                {/* SECTION 4: TIME & COST COMPARISON */}
                {activeSection === 'time-cost' && <TimeCostComparisonChart />}

                {/* SECTION 5: FIELD INTERVIEWS (FILTERABLE + STEPPING + EXPANDABLE INSIGHT) */}
                {activeSection === 'validation' && (
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EAE4F2]">
                      <p className="text-xs text-[#645B75]">
                        یافته‌های ۵ مصاحبه اولیه (۳ مشتری و ۲ آرایشگر) پیش از طراحی نسخه عملیاتی:
                      </p>

                      <div
                        role="tablist"
                        aria-label="فیلتر مصاحبه‌شوندگان"
                        className="inline-flex items-center p-1 rounded-xl bg-[#F3EEF9] border border-[#D8CCEC]"
                      >
                        {(
                          [
                            { id: 'all', label: 'همه (۵)' },
                            { id: 'customer', label: 'مشتریان (۳)' },
                            { id: 'barber', label: 'آرایشگران (۲)' }
                          ] as const
                        ).map((tab) => {
                          const active = interviewFilter === tab.id;
                          return (
                            <button
                              key={tab.id}
                              type="button"
                              role="tab"
                              aria-selected={active}
                              onClick={() => handleFilterInterviews(tab.id)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                                active
                                  ? 'bg-[#472C70] text-white shadow-sm'
                                  : 'text-[#645B75] hover:text-[#472C70]'
                              }`}
                            >
                              {tab.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Active Interview Spotlight with Prev/Next Stepping & Expandable Detail */}
                    {activeInterview && (
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                        {/* Compact Selector List */}
                        <div className="lg:col-span-5 space-y-2">
                          {filteredInterviews.map((rec) => {
                            const isSelected = rec.id === activeInterview.id;
                            const isBarber = rec.role === 'barber';
                            return (
                              <button
                                key={rec.id}
                                type="button"
                                onClick={() => setSelectedInterviewId(rec.id)}
                                className={`w-full text-right rounded-2xl p-3.5 border transition-all space-y-1 cursor-pointer ${
                                  isSelected
                                    ? 'bg-[#472C70] text-white border-[#472C70] shadow-sm'
                                    : 'bg-[#FAF8FB] text-[#241C33] border-[#EAE4F2] hover:bg-[#F3EEF9]/70'
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                                  <span
                                    className={
                                      isSelected
                                        ? 'text-[#E7D8B9]'
                                        : isBarber
                                        ? 'text-[#9C7840]'
                                        : 'text-[#472C70]'
                                    }
                                  >
                                    {rec.speaker}
                                  </span>
                                </div>
                                <div
                                  className={`text-xs font-semibold ${
                                    isSelected ? 'text-white' : 'text-[#4E4660]'
                                  }`}
                                >
                                  {rec.needTag}
                                </div>
                              </button>
                            );
                          })}
                        </div>

                        {/* Spotlight Quote & Expandable Analytical Note */}
                        <div className="lg:col-span-7">
                          <AnimatePresence mode="wait">
                            <motion.div
                              key={activeInterview.id}
                              initial={
                                shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }
                              }
                              animate={{ opacity: 1, y: 0 }}
                              exit={
                                shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }
                              }
                              transition={{ duration: 0.18 }}
                              className="rounded-2xl border border-[#EAE4F2] bg-[#FAF8FB] p-5 sm:p-6 space-y-4"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EAE4F2]">
                                <div className="space-y-0.5">
                                  <div className="text-xs font-bold text-[#472C70]">
                                    {activeInterview.speaker}
                                  </div>
                                  <div className="text-[11px] font-medium text-[#9C7840]">
                                    محور اصلی: {activeInterview.needTag}
                                  </div>
                                </div>

                                <div className="flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={handlePrevInterview}
                                    disabled={activeInterviewIndex === 0}
                                    aria-label="مصاحبه قبلی"
                                    className="p-2 rounded-xl border border-[#D8CCEC] bg-white text-[#472C70] hover:bg-[#F3EEF9] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                                  >
                                    <ChevronRight className="w-4 h-4" />
                                  </button>
                                  <span className="text-[11px] font-bold text-[#645B75] px-1.5 tabular-nums">
                                    {toPersianDigits(activeInterviewIndex + 1)}/
                                    {toPersianDigits(filteredInterviews.length)}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={handleNextInterview}
                                    disabled={
                                      activeInterviewIndex === filteredInterviews.length - 1
                                    }
                                    aria-label="مصاحبه بعدی"
                                    className="p-2 rounded-xl border border-[#D8CCEC] bg-white text-[#472C70] hover:bg-[#F3EEF9] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                                  >
                                    <ChevronLeft className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>

                              <blockquote className="text-xs sm:text-sm text-[#241C33] leading-relaxed flex items-start gap-2.5 bg-white rounded-xl p-4 border border-[#EAE4F2]">
                                <Quote className="w-4 h-4 text-[#C8A262] shrink-0 mt-1" />
                                <span>{activeInterview.quote}</span>
                              </blockquote>

                              {/* Expandable Supplementary Insight */}
                              <div className="pt-1">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setExpandedInterviewNote((prev) => !prev)
                                  }
                                  aria-expanded={expandedInterviewNote}
                                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5A3E8C] hover:text-[#472C70] cursor-pointer"
                                >
                                  <span>نتیجه تحلیلی مصاحبه</span>
                                  {expandedInterviewNote ? (
                                    <ChevronUp className="w-3.5 h-3.5" />
                                  ) : (
                                    <ChevronDown className="w-3.5 h-3.5" />
                                  )}
                                </button>

                                <AnimatePresence initial={false}>
                                  {expandedInterviewNote && (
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
                                      <p className="mt-2 text-xs sm:text-sm text-[#4E4660] leading-relaxed">
                                        {activeInterview.keyInsight}
                                      </p>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            </motion.div>
                          </AnimatePresence>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* SECTION 6: CUSTOMER JOURNEY 3D CURVED ROAD */}
                {activeSection === 'journey' && <CustomerJourneyRoad />}

                {/* SECTION 7: ROADMAP TIMELINE */}
                {activeSection === 'roadmap' && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    {/* Vertical Milestone Timeline */}
                    <div className="lg:col-span-7 relative pr-4 space-y-3">
                      <div
                        className="absolute right-[19px] top-4 bottom-4 w-[2px] bg-[#EAE4F2]"
                        aria-hidden="true"
                      />
                      {ROADMAP_ITEMS.map((item) => {
                        const isSelected = item.id === selectedMilestoneId;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setSelectedMilestoneId(item.id)}
                            className="relative w-full text-right flex items-start gap-4 group cursor-pointer"
                          >
                            <span
                              className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-1 transition-all tabular-nums border-2 ${
                                isSelected
                                  ? 'bg-[#472C70] text-[#E7D8B9] border-[#C8A262] scale-110 shadow-sm'
                                  : 'bg-white text-[#472C70] border-[#D8CCEC] group-hover:border-[#5A3E8C]'
                              }`}
                            >
                              {item.num}
                            </span>

                            <div
                              className={`flex-1 rounded-2xl p-4 border transition-all space-y-1 ${
                                isSelected
                                  ? 'bg-[#472C70] text-white border-[#472C70] shadow-sm'
                                  : 'bg-[#FAF8FB] text-[#241C33] border-[#EAE4F2] hover:border-[#5A3E8C]/35'
                              }`}
                            >
                              <div className="flex items-center justify-between text-[11px] font-bold">
                                <span
                                  className={
                                    isSelected ? 'text-[#E7D8B9]' : 'text-[#9C7840]'
                                  }
                                >
                                  {item.phase}
                                </span>
                                <span
                                  className={
                                    isSelected ? 'text-[#D8CCEC]' : 'text-[#8F85A3]'
                                  }
                                >
                                  برنامه آتی
                                </span>
                              </div>
                              <h4
                                className={`text-xs sm:text-sm font-bold leading-snug ${
                                  isSelected ? 'text-white' : 'text-[#241C33]'
                                }`}
                              >
                                {item.title}
                              </h4>
                              <p
                                className={`text-[11px] leading-relaxed ${
                                  isSelected ? 'text-[#F3EEF9]/90' : 'text-[#645B75]'
                                }`}
                              >
                                {item.summary}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Milestone Detail Inspector */}
                    <div className="lg:col-span-5 space-y-4">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeMilestone.id}
                          initial={
                            shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          exit={
                            shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }
                          }
                          transition={{ duration: 0.18 }}
                          className="rounded-2xl border border-[#EAE4F2] bg-white p-5 space-y-4"
                        >
                          <div className="flex items-center justify-between pb-3 border-b border-[#EAE4F2]">
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9C7840]">
                              <Flag className="w-3.5 h-3.5" />
                              <span>{activeMilestone.phase}</span>
                            </span>
                            <span className="text-[11px] font-medium text-[#645B75]">
                              در برنامه توسعه آتی
                            </span>
                          </div>

                          <div className="space-y-2">
                            <h4 className="text-base font-extrabold text-[#241C33]">
                              {activeMilestone.num}. {activeMilestone.title}
                            </h4>
                            <p className="text-xs sm:text-sm text-[#4E4660] leading-relaxed">
                              {activeMilestone.scopeDetail}
                            </p>
                          </div>
                        </motion.div>
                      </AnimatePresence>

                      <div className="rounded-2xl bg-[#F7F1E5] border border-[#E7D8B9] p-4 text-xs text-[#6D4E1D] leading-relaxed">
                        <strong className="text-[#241C33]">چشم‌انداز زیبانو:</strong>{' '}
                        تبدیل شدن به مرجع معتبر ارزیابی کیفیت، شفافیت قیمت و نوبت‌دهی خدمات مراقبت و زیبایی؛ همراه با آزمایش واقعی جریان اصلی از طریق نسخه عملیاتی فعلی (MVP).
                      </div>
                    </div>
                  </div>
                )}

                {/* SECTION 8 (PHASE 2): VALUE & CONSUMER/SUPPLIER SURPLUS */}
                {activeSection === 'value-surplus' && <ValueAndSurplusView />}

                {/* SECTION 9 (PHASE 2): INTERMEDIARY ROLE & 4 FUNCTIONS */}
                {activeSection === 'intermediary' && <IntermediaryAnalysisView />}

                {/* SECTION 10 (PHASE 2): 9-BLOCK BUSINESS MODEL CANVAS */}
                {activeSection === 'bmc' && <BusinessModelCanvasView />}

                {/* SECTION 11 (PHASE 2): REVENUE ARCHITECTURE & ECONOMIC JUSTIFICATION */}
                {activeSection === 'revenue' && <RevenueArchitectureView />}

                {/* SECTION 12 (PHASE 2): COMPETITOR MATRIX */}
                {activeSection === 'competitors' && <CompetitorMatrixView />}

                {/* SECTION 13 (PHASE 3): ECONOMIC ANALYSIS & REVENUE MODEL */}
                {activeSection === 'p3-economics' && <Phase3EconomicView />}

                {/* SECTION 14 (PHASE 3): DIGITAL PRESENCE MAP */}
                {activeSection === 'p3-digital-map' && <Phase3DigitalPresenceView />}

                {/* SECTION 15 (PHASE 3): PERSONAS */}
                {activeSection === 'p3-personas' && <Phase3PersonasView />}

                {/* SECTION 16 (PHASE 3): AIDA FUNNEL & CAC SIMULATOR */}
                {activeSection === 'p3-aida' && <Phase3AidaFunnelView />}

                {/* SECTION 17 (PHASE 3): TRUST, TRANSPARENCY & PRIVACY */}
                {activeSection === 'p3-trust' && <Phase3TrustPrivacyView />}

                {/* SECTION 18 (PHASE 3): MVP SCENARIOS & ACCEPTANCE CRITERIA */}
                {activeSection === 'p3-mvp' && <Phase3MvpScenariosView />}

                {/* SECTION 19 (PHASE 4): CRITICAL DEVELOPMENT NARRATIVE */}
                {activeSection === 'p4-narrative' && <Phase4NarrativeView />}

                {/* SECTION 20 (PHASE 4): EVOLUTION & REVISION OF SCENARIOS */}
                {activeSection === 'p4-evolution' && <Phase4EvolutionView />}

                {/* SECTION 21 (PHASE 4): FINAL 12-SCENARIO STATUS MATRIX */}
                {activeSection === 'p4-matrix' && <Phase4MatrixView />}

                {/* SECTION 22 (PHASE 4): FUTURE ROADMAP, BOTTLENECKS, RISKS & KPIS */}
                {activeSection === 'p4-roadmap' && <Phase4RoadmapView />}

                {/* SECTION 23 (PHASE 4): TECHNICAL ARCHITECTURE & BUSINESS WORKFLOW */}
                {activeSection === 'p4-architecture' && <Phase4ArchitectureView />}
              </motion.div>
            </AnimatePresence>

            {/* Footer Section Navigation */}
            <div className="pt-5 border-t border-[#EAE4F2] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handlePrevSection}
                disabled={activeIndex === 0}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border border-[#D8CCEC] bg-white text-[#472C70] hover:bg-[#F3EEF9] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
              >
                <ChevronRight className="w-4 h-4" />
                <span>بخش قبلی</span>
              </button>

              {activeIndex < ALL_SECTIONS.length - 1 ? (
                <button
                  type="button"
                  onClick={handleNextSection}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-[#472C70] text-white hover:bg-[#5A3E8C] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>بخش بعدی: {ALL_SECTIONS[activeIndex + 1].shortTitle}</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onGoToMVP}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-[#E7D8B9] text-[#241C33] hover:bg-[#EFE3CA] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>آزمایش جریان عملیاتی در MVP</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </main>
      </div>
        </>
      )}
    </div>
  );
};
