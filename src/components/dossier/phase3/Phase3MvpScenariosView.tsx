import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  ChevronDown,
  ChevronUp,
  AlertCircle,
  CheckCircle2,
  ClipboardCheck,
  Search,
  ShieldCheck,
  Info
} from 'lucide-react';
import {
  MVP_SCENARIOS,
  SUPPLEMENTAL_SIMULATOR_SCENARIO,
  SEO_STRATEGY_DATA,
  QUALITY_POLICY_DATA,
  MvpScenarioItem
} from './phase3Data';

const ScenarioCard: React.FC<{
  item: MvpScenarioItem;
  isOpen: boolean;
  onToggle: () => void;
}> = ({ item, isOpen, onToggle }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      className={`rounded-2xl border transition-colors overflow-hidden ${
        isOpen
          ? item.isSupplemental
            ? 'border-[#C8A262] bg-[#F7F1E5]/35'
            : 'border-[#472C70]/50 bg-[#FAF8FB]'
          : 'border-[#EAE4F2] bg-white hover:bg-[#FAF8FB]/60'
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full text-right p-4 sm:p-5 flex items-center justify-between gap-3 cursor-pointer"
      >
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 min-w-0">
          <span
            className={`text-xs font-black tabular-nums ${
              item.isSupplemental ? 'text-[#9C7840]' : 'text-[#472C70]'
            }`}
            dir="ltr"
          >
            {item.code}
          </span>
          <span className="text-xs sm:text-sm font-extrabold text-[#241C33]">
            {item.title}
          </span>
          <span className="text-[11px] text-[#645B75]">نقش: {item.role}</span>
        </div>

        <div className="flex items-center gap-2 shrink-0 text-[#645B75]">
          <span className="hidden sm:inline text-[11px] font-semibold text-[#9C7840]">
            {isOpen ? 'بستن' : 'مشاهده جزئیات'}
          </span>
          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 sm:px-5 pb-5 pt-1 space-y-4 border-t border-[#EAE4F2]">
              <div className="pt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="text-[#4E4660]">
                  <strong className="text-[#241C33]">هدف تجاری:</strong> {item.businessGoal}
                </div>
                <span className="text-[11px] font-bold text-[#472C70]">
                  {item.implementationStatus}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl bg-white border border-[#EAE4F2] p-3.5 space-y-2">
                  <div className="font-bold text-[#2E3573] flex items-center gap-1.5">
                    <ClipboardCheck className="w-3.5 h-3.5" />
                    <span>پیش‌شرط‌ها</span>
                  </div>
                  <ul className="space-y-1.5 text-[#4E4660]">
                    {item.preconditions.map((pre, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2E3573] mt-1.5 shrink-0" />
                        <span>{pre}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-white border border-[#EAE4F2] p-3.5 space-y-2">
                  <div className="font-bold text-[#9E4456] flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>خطاهای مرزی</span>
                  </div>
                  <ul className="space-y-1.5 text-[#4E4660]">
                    {item.edgeErrors.map((err, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#B76E79] mt-1.5 shrink-0" />
                        <span>{err}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Given - When - Then Visual Blocks */}
              <div className="space-y-2">
                <div className="text-xs font-extrabold text-[#241C33]">
                  معیارهای پذیرش (Given – When – Then)
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
                  <div className="rounded-xl bg-[#EAF0F9]/75 border border-[#D3E0F2] p-3.5 space-y-1">
                    <div className="font-black text-[#2E3573]" dir="ltr">
                      Given (شرایط اولیه)
                    </div>
                    <p className="text-[#241C33] leading-relaxed">{item.given}</p>
                  </div>
                  <div className="rounded-xl bg-[#F3EEF9] border border-[#D8CCEC] p-3.5 space-y-1">
                    <div className="font-black text-[#472C70]" dir="ltr">
                      When (اقدام کاربر)
                    </div>
                    <p className="text-[#241C33] leading-relaxed">{item.when}</p>
                  </div>
                  <div className="rounded-xl bg-[#F7F1E5] border border-[#E7D8B9] p-3.5 space-y-1">
                    <div className="font-black text-[#9C7840]" dir="ltr">
                      Then (نتیجه مورد انتظار)
                    </div>
                    <p className="text-[#241C33] leading-relaxed">{item.then}</p>
                  </div>
                </div>
              </div>

              {item.note && (
                <div className="rounded-xl bg-white border border-[#E7D8B9] px-3.5 py-2.5 text-[11px] text-[#6D4E1D] leading-relaxed flex items-start gap-2">
                  <Info className="w-3.5 h-3.5 text-[#9C7840] shrink-0 mt-0.5" />
                  <span>{item.note}</span>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const Phase3MvpScenariosView: React.FC = () => {
  const [openId, setOpenId] = useState<string>('mvp-01');
  const [supplementTab, setSupplementTab] = useState<'none' | 'seo' | 'policy'>('none');

  const toggleCard = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <div className="space-y-6">
      <p className="text-xs sm:text-sm text-[#4E4660] leading-relaxed">
        شناسنامه پنج سناریوی مصوب نسخه اولیه زیبانو (ZIB-MVP-01 تا ZIB-MVP-05) به‌صورت کارت‌های بازشونده طراحی شده تا هر سناریو، پیش‌شرط، خطای مرزی و معیار پذیرش Given-When-Then آن به‌سادگی قابل بررسی و ارزیابی باشد.
      </p>

      {/* Primary 5 PDF Scenarios */}
      <div className="space-y-3">
        {MVP_SCENARIOS.map((sc) => (
          <ScenarioCard
            key={sc.id}
            item={sc}
            isOpen={openId === sc.id}
            onToggle={() => toggleCard(sc.id)}
          />
        ))}
      </div>

      {/* Supplemental Operational Scenario: AI Hair Simulator Quota */}
      <div className="pt-2 space-y-2">
        <div className="text-xs font-bold text-[#9C7840]">
          سناریوی اجرایی مکمل (مرتبط با بخش سهمیه‌بندی شبیه‌ساز هوشمند مو)
        </div>
        <ScenarioCard
          item={SUPPLEMENTAL_SIMULATOR_SCENARIO}
          isOpen={openId === SUPPLEMENTAL_SIMULATOR_SCENARIO.id}
          onToggle={() => toggleCard(SUPPLEMENTAL_SIMULATOR_SCENARIO.id)}
        />
      </div>

      {/* Supplemental Deliverables: SEO Strategy & Quality/Cancellation Policy */}
      <section className="pt-4 border-t border-[#EAE4F2] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <h3 className="text-sm font-extrabold text-[#241C33]">
              مستندات تکمیلی فاز سوم (مستقل از ۶ بخش اصلی)
            </h3>
            <p className="text-xs text-[#645B75]">
              برای مطالعه سند راهبردی SEO یا سیاست‌های کیفیت و لغو نوبت (بدون پرداخت آنلاین) کلیک کنید.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSupplementTab((prev) => (prev === 'seo' ? 'none' : 'seo'))}
              className={`px-3.5 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                supplementTab === 'seo'
                  ? 'bg-[#472C70] text-white border-[#472C70]'
                  : 'bg-white text-[#472C70] border-[#D8CCEC] hover:bg-[#F3EEF9]'
              }`}
            >
              <Search className="w-3.5 h-3.5" />
              <span>سند راهبردی SEO</span>
            </button>
            <button
              type="button"
              onClick={() => setSupplementTab((prev) => (prev === 'policy' ? 'none' : 'policy'))}
              className={`px-3.5 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                supplementTab === 'policy'
                  ? 'bg-[#472C70] text-white border-[#472C70]'
                  : 'bg-white text-[#472C70] border-[#D8CCEC] hover:bg-[#F3EEF9]'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>سیاست کیفیت و لغو نوبت</span>
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {supplementTab === 'seo' && (
            <motion.div
              key="seo-panel"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="rounded-2xl border border-[#D8CCEC] bg-[#FAF8FB] p-5 space-y-4 text-xs"
            >
              <p className="text-[#4E4660] leading-relaxed">{SEO_STRATEGY_DATA.summary}</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {SEO_STRATEGY_DATA.keywordGroups.map((kg) => (
                  <div key={kg.group} className="rounded-xl bg-white border border-[#EAE4F2] p-3.5 space-y-2">
                    <div className="font-bold text-[#472C70]">{kg.group}</div>
                    <ul className="space-y-1 text-[#4E4660]">
                      {kg.keywords.map((kw) => (
                        <li key={kw}>• {kw}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="rounded-xl bg-white border border-[#EAE4F2] p-3.5 space-y-2">
                  <div className="font-bold text-[#2E3573]">ساختار صفحات فرود</div>
                  <div className="space-y-1.5 text-[#4E4660]">
                    {SEO_STRATEGY_DATA.landingPages.map((lp) => (
                      <div key={lp.path}>
                        <strong className="text-[#241C33]">{lp.path}:</strong> {lp.goal}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-xl bg-white border border-[#EAE4F2] p-3.5 space-y-2">
                  <div className="font-bold text-[#9C7840]">پیشنهادهای بهینه‌سازی</div>
                  <ul className="space-y-1.5 text-[#4E4660]">
                    {SEO_STRATEGY_DATA.recommendations.map((rec, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#9C7840] shrink-0 mt-0.5" />
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}

          {supplementTab === 'policy' && (
            <motion.div
              key="policy-panel"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="rounded-2xl border border-[#E7D8B9] bg-[#F7F1E5]/45 p-5 space-y-4 text-xs"
            >
              <p className="text-[#6D4E1D] leading-relaxed">{QUALITY_POLICY_DATA.summary}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {QUALITY_POLICY_DATA.clauses.map((cl) => (
                  <div key={cl.title} className="rounded-xl bg-white border border-[#E7D8B9] p-4 space-y-1.5">
                    <div className="font-extrabold text-[#241C33]">{cl.title}</div>
                    <p className="text-[#4E4660] leading-relaxed">{cl.body}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
};
