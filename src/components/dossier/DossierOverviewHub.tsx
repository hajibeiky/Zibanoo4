import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  AlertTriangle,
  HelpCircle,
  GitMerge,
  Clock,
  Users,
  MapPin,
  Compass,
  Gem,
  Network,
  LayoutGrid,
  Coins,
  GitCompare,
  ArrowLeft,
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
import { DOSSIER_SECTIONS, DossierSectionMeta } from './dossierData';
import { PHASE2_SECTIONS, Phase2SectionId } from './phase2Data';
import { PHASE3_SECTIONS, Phase3SectionId } from './phase3/phase3Data';
import { PHASE4_SECTIONS, Phase4SectionId } from './phase4/phase4Data';

export type AnyDossierSectionId =
  | DossierSectionMeta['id']
  | Phase2SectionId
  | Phase3SectionId
  | Phase4SectionId;

interface DossierOverviewHubProps {
  onSelectSection: (id: AnyDossierSectionId) => void;
}

const PHASE1_ICONS: Record<DossierSectionMeta['id'], React.ComponentType<{ className?: string }>> = {
  frictions: AlertTriangle,
  questions: HelpCircle,
  classification: GitMerge,
  'time-cost': Clock,
  validation: Users,
  journey: MapPin,
  roadmap: Compass
};

const PHASE2_ICONS: Record<Phase2SectionId, React.ComponentType<{ className?: string }>> = {
  'value-surplus': Gem,
  intermediary: Network,
  bmc: LayoutGrid,
  revenue: Coins,
  competitors: GitCompare
};

const PHASE3_ICONS: Record<Phase3SectionId, React.ComponentType<{ className?: string }>> = {
  'p3-economics': TrendingUp,
  'p3-digital-map': Share2,
  'p3-personas': UserCheck,
  'p3-aida': Filter,
  'p3-trust': ShieldCheck,
  'p3-mvp': ClipboardCheck
};

const PHASE4_ICONS: Record<Phase4SectionId, React.ComponentType<{ className?: string }>> = {
  'p4-narrative': History,
  'p4-evolution': RefreshCcw,
  'p4-matrix': Table2,
  'p4-roadmap': Mountain,
  'p4-architecture': Workflow
};

export const DossierOverviewHub: React.FC<DossierOverviewHubProps> = ({
  onSelectSection
}) => {
  const [phaseFilter, setPhaseFilter] = useState<
    'all' | 'phase1' | 'phase2' | 'phase3' | 'phase4'
  >('all');
  const shouldReduceMotion = useReducedMotion();

  const showPhase1 = phaseFilter === 'all' || phaseFilter === 'phase1';
  const showPhase2 = phaseFilter === 'all' || phaseFilter === 'phase2';
  const showPhase3 = phaseFilter === 'all' || phaseFilter === 'phase3';
  const showPhase4 = phaseFilter === 'all' || phaseFilter === 'phase4';

  return (
    <div className="space-y-8">
      {/* Phase Filter Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EAE4F2]">
        <div className="text-xs sm:text-sm text-[#4E4660]">
          برای مشاهده تعاملی هر مبحث، یکی از <strong className="text-[#241C33]">۷ کارت فاز اول</strong>، <strong className="text-[#472C70]">۵ کارت فاز دوم</strong>، <strong className="text-[#9C7840]">۶ کارت فاز سوم</strong> یا <strong className="text-[#2E3573]">۵ کارت فاز چهارم</strong> را انتخاب کنید.
        </div>

        <div
          role="tablist"
          aria-label="فیلتر فازهای پرونده"
          className="inline-flex flex-wrap items-center p-1 rounded-xl bg-[#F3EEF9] border border-[#D8CCEC]"
        >
          {(
            [
              { id: 'all', label: 'همه محورها (۲۳)' },
              { id: 'phase4', label: 'فاز چهارم (۵)' },
              { id: 'phase3', label: 'فاز سوم (۶)' },
              { id: 'phase2', label: 'فاز دوم (۵)' },
              { id: 'phase1', label: 'فاز اول (۷)' }
            ] as const
          ).map((tab) => {
            const active = phaseFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setPhaseFilter(tab.id)}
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

      {/* PHASE 4 GROUP (5 CARDS) */}
      {showPhase4 && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="space-y-0.5">
              <div className="text-xs font-bold text-[#9C7840]">
                فاز چهارم درس تجارت الکترونیکی · ارزیابی مسیر توسعه و نقشه راه آینده
              </div>
              <h2 className="text-base sm:text-lg font-extrabold text-[#241C33]">
                فاز چهارم: ارزیابی مسیر توسعه و نقشه راه آینده کسب‌وکار زیبانو
              </h2>
            </div>
            <span className="text-xs text-[#645B75] tabular-nums">بخش‌های ۱۹ تا ۲۳</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PHASE4_SECTIONS.map((sec, idx) => {
              const Icon = PHASE4_ICONS[sec.id];
              const isFeaturedArchitecture = sec.id === 'p4-architecture';
              return (
                <motion.button
                  key={sec.id}
                  type="button"
                  onClick={() => onSelectSection(sec.id)}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, delay: idx * 0.04 }}
                  className={`group text-right rounded-2xl border p-5 hover:border-[#472C70] hover:shadow-md transition-all flex flex-col justify-between gap-4 cursor-pointer ${
                    isFeaturedArchitecture
                      ? 'md:col-span-2 border-[#C8A262]/60 bg-gradient-to-l from-[#F7F1E5]/70 via-white to-[#EAF1F9]/75'
                      : 'border-[#D8CCEC] bg-gradient-to-br from-white via-[#FAF8FB] to-[#EAF1F9]/55'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2E3573] via-[#472C70] to-[#9C7840] text-white flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="text-[11px] font-bold text-[#2E3573] tabular-nums">
                        فاز چهارم · بخش {sec.number}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-sm sm:text-base font-extrabold text-[#241C33] group-hover:text-[#472C70] transition-colors">
                        {sec.number}. {sec.title}
                      </h3>
                      <p className="text-xs text-[#4E4660] leading-relaxed">
                        {sec.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#D8CCEC]/80 flex items-center justify-between text-xs font-bold">
                    <span className="text-[#9C7840] tabular-nums">{sec.keyStat}</span>
                    <span className="inline-flex items-center gap-1 text-[#472C70] group-hover:-translate-x-0.5 transition-transform">
                      <span>مشاهده تعاملی</span>
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </section>
      )}

      {/* PHASE 3 GROUP (6 CARDS) */}
      {showPhase3 && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="space-y-0.5">
              <div className="text-xs font-bold text-[#9C7840]">
                فاز سوم درس تجارت الکترونیکی · ۶ بخش تحلیلی و معیارهای پذیرش MVP
              </div>
              <h2 className="text-base sm:text-lg font-extrabold text-[#241C33]">
                تحلیل اقتصادی، حضور دیجیتال، پرسوناها، قیف AIDA، اعتماد و سناریوهای MVP
              </h2>
            </div>
            <span className="text-xs text-[#645B75] tabular-nums">بخش‌های ۱۳ تا ۱۸</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {PHASE3_SECTIONS.map((sec, idx) => {
              const Icon = PHASE3_ICONS[sec.id];
              return (
                <motion.button
                  key={sec.id}
                  type="button"
                  onClick={() => onSelectSection(sec.id)}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, delay: idx * 0.04 }}
                  className="group text-right rounded-2xl border border-[#E7D8B9] bg-gradient-to-br from-white via-white to-[#F7F1E5]/65 p-5 hover:border-[#9C7840] hover:shadow-md transition-all flex flex-col justify-between gap-4 cursor-pointer"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#472C70] to-[#9C7840] text-[#FAF8FB] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="text-[11px] font-bold text-[#9C7840] tabular-nums">
                        فاز سوم · بخش {sec.number}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-sm sm:text-base font-extrabold text-[#241C33] group-hover:text-[#472C70] transition-colors">
                        {sec.number}. {sec.title}
                      </h3>
                      <p className="text-xs text-[#4E4660] leading-relaxed">
                        {sec.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#E7D8B9]/70 flex items-center justify-between text-xs font-bold">
                    <span className="text-[#6D4E1D] tabular-nums">{sec.keyStat}</span>
                    <span className="inline-flex items-center gap-1 text-[#472C70] group-hover:-translate-x-0.5 transition-transform">
                      <span>مشاهده تعاملی</span>
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </section>
      )}

      {/* PHASE 2 GROUP (5 CARDS) — Highlighted cleanly */}
      {showPhase2 && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="space-y-0.5">
              <div className="text-xs font-bold text-[#9C7840]">
                فاز دوم درس تجارت الکترونیکی · ۵ بخش تحلیلی جدید
              </div>
              <h2 className="text-base sm:text-lg font-extrabold text-[#241C33]">
                معماری ارزش، واسطه‌گری، بوم کسب‌وکار، جریان درآمدی و تحلیل رقبا
              </h2>
            </div>
            <span className="text-xs text-[#645B75] tabular-nums">بخش‌های ۸ تا ۱۲</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {PHASE2_SECTIONS.map((sec, idx) => {
              const Icon = PHASE2_ICONS[sec.id];
              return (
                <motion.button
                  key={sec.id}
                  type="button"
                  onClick={() => onSelectSection(sec.id)}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, delay: idx * 0.04 }}
                  className="group text-right rounded-2xl border border-[#D8CCEC] bg-gradient-to-br from-white via-white to-[#F3EEF9]/70 p-5 hover:border-[#472C70] hover:shadow-md transition-all flex flex-col justify-between gap-4 cursor-pointer"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#472C70] to-[#2E3573] text-[#E7D8B9] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="text-[11px] font-bold text-[#9C7840] tabular-nums">
                        فاز دوم · بخش {sec.number}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-sm sm:text-base font-extrabold text-[#241C33] group-hover:text-[#472C70] transition-colors">
                        {sec.number}. {sec.title}
                      </h3>
                      <p className="text-xs text-[#4E4660] leading-relaxed">
                        {sec.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#EAE4F2] flex items-center justify-between text-xs font-bold">
                    <span className="text-[#2E3573] tabular-nums">{sec.keyStat}</span>
                    <span className="inline-flex items-center gap-1 text-[#472C70] group-hover:-translate-x-0.5 transition-transform">
                      <span>مشاهده تعاملی</span>
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </section>
      )}

      {/* PHASE 1 GROUP (7 CARDS) — Preserved 100% */}
      {showPhase1 && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="space-y-0.5">
              <div className="text-xs font-bold text-[#5A3E8C]">
                فاز اول درس تجارت الکترونیکی · ۷ بخش کامل و حفظ‌شده
              </div>
              <h2 className="text-base sm:text-lg font-extrabold text-[#241C33]">
                تحلیل اصطکاک‌ها، هشت پرسش، مرزبندی فرایند، اعتبارسنجی و سفر کاربر
              </h2>
            </div>
            <span className="text-xs text-[#645B75] tabular-nums">بخش‌های ۱ تا ۷</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
            {DOSSIER_SECTIONS.map((sec, idx) => {
              const Icon = PHASE1_ICONS[sec.id];
              return (
                <motion.button
                  key={sec.id}
                  type="button"
                  onClick={() => onSelectSection(sec.id)}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: idx * 0.03 }}
                  className="group text-right rounded-2xl border border-[#EAE4F2] bg-white p-4 hover:border-[#5A3E8C] hover:bg-[#FAF8FB] transition-all flex flex-col justify-between gap-3.5 cursor-pointer"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="w-9 h-9 rounded-xl bg-[#F3EEF9] text-[#472C70] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="text-[11px] font-bold text-[#645B75] tabular-nums">
                        فاز اول · بخش {sec.number}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-xs sm:text-sm font-extrabold text-[#241C33] group-hover:text-[#472C70] transition-colors">
                        {sec.number}. {sec.title}
                      </h3>
                      <p className="text-[11px] text-[#645B75] leading-relaxed line-clamp-2">
                        {sec.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-[#EAE4F2] flex items-center justify-between text-[11px] font-bold text-[#472C70]">
                    <span>ورود به بخش</span>
                    <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
