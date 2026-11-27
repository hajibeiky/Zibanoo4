import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  Network,
  TrendingUp,
  Layers,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  ArrowLeftRight
} from 'lucide-react';
import {
  INTERMEDIARY_DEFINITION,
  INTERMEDIARY_FUNCTIONS,
  INTERMEDIARY_ELIMINATION_TEST
} from './phase2Data';

const FUNCTION_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  contacts: Network,
  scale: TrendingUp,
  expertise: Layers,
  risk: ShieldCheck
};

export const IntermediaryAnalysisView: React.FC = () => {
  const [selectedFuncId, setSelectedFuncId] = useState<string>(INTERMEDIARY_FUNCTIONS[0].id);
  const [eliminationMode, setEliminationMode] = useState<'with' | 'without'>('with');
  const shouldReduceMotion = useReducedMotion();

  const activeFunc =
    INTERMEDIARY_FUNCTIONS.find((f) => f.id === selectedFuncId) || INTERMEDIARY_FUNCTIONS[0];

  return (
    <div className="space-y-6">
      {/* 1. Core Definition Banner + Simple Hub Visual */}
      <div className="rounded-2xl border border-[#EAE4F2] bg-gradient-to-l from-[#F3EEF9] via-[#FAF8FB] to-[#EAF1F9] p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-7 space-y-1.5">
          <div className="text-xs font-bold text-[#9C7840]">
            جایگاه پلتفرم در زنجیره خدمات زیبایی
          </div>
          <h3 className="text-base font-extrabold text-[#241C33]">
            {INTERMEDIARY_DEFINITION.headline}
          </h3>
          <p className="text-xs sm:text-sm text-[#4E4660] leading-relaxed">
            {INTERMEDIARY_DEFINITION.summary}
          </p>
        </div>

        {/* Visual Two-Sided Hub Diagram */}
        <div className="lg:col-span-5 flex items-center justify-between gap-2 bg-white rounded-2xl border border-[#EAE4F2] p-3.5">
          <div className="text-center flex-1">
            <div className="text-xs font-bold text-[#472C70]">مشتریان</div>
            <div className="text-[11px] text-[#645B75] mt-0.5">بانوان و آقایان</div>
          </div>

          <div className="flex flex-col items-center shrink-0 px-2">
            <div className="px-3 py-1.5 rounded-xl bg-gradient-to-l from-[#472C70] to-[#2E3573] text-white text-xs font-extrabold shadow-sm">
              زیبانو
            </div>
            <div className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#9C7840] mt-1">
              <ArrowLeftRight className="w-3 h-3" />
              <span>واسطه الکترونیکی</span>
            </div>
          </div>

          <div className="text-center flex-1">
            <div className="text-xs font-bold text-[#2E3573]">سالن‌ها</div>
            <div className="text-[11px] text-[#645B75] mt-0.5">آرایشگران متخصص</div>
          </div>
        </div>
      </div>

      {/* 2. Four Core Functions (Interactive Compact Grid + Synchronized Inspector) */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-extrabold text-[#241C33]">
            چهار کارکرد اصلی واسطه‌گری زیبانو
          </h4>
          <span className="text-xs text-[#645B75]">
            روی هر کارکرد کلیک کنید تا مقایسه وضعیت سنتی و سازوکار زیبانو را ببینید
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {INTERMEDIARY_FUNCTIONS.map((fn) => {
            const Icon = FUNCTION_ICONS[fn.id] || Network;
            const isSelected = fn.id === selectedFuncId;
            return (
              <button
                key={fn.id}
                type="button"
                onClick={() => setSelectedFuncId(fn.id)}
                className={`text-right rounded-2xl p-4 border transition-all flex flex-col justify-between gap-3 cursor-pointer ${
                  isSelected
                    ? 'bg-[#472C70] text-white border-[#472C70] shadow-sm'
                    : 'bg-[#FAF8FB] text-[#241C33] border-[#EAE4F2] hover:bg-[#F3EEF9]/70'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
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
                    بند {fn.letter} · {fn.metricTag}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className={`text-xs sm:text-sm font-bold leading-snug ${isSelected ? 'text-white' : 'text-[#241C33]'}`}>
                    {fn.title}
                  </div>
                  <p className={`text-[11px] leading-relaxed ${isSelected ? 'text-[#F3EEF9]/90' : 'text-[#645B75]'}`}>
                    {fn.shortBenefit}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeFunc.id}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="rounded-2xl border border-[#EAE4F2] bg-white p-5 grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <div className="rounded-xl bg-[#F9EBEE]/70 border border-[#F2D5DC] p-4 space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9E4456]">
                <AlertCircle className="w-3.5 h-3.5 text-[#B76E79]" />
                <span>چالش پیش از ورود واسطه</span>
              </div>
              <p className="text-xs sm:text-sm text-[#7A3544] leading-relaxed">
                {activeFunc.traditionalFriction}
              </p>
            </div>

            <div className="rounded-xl bg-gradient-to-br from-[#472C70] to-[#2E3573] text-white p-4 space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E7D8B9]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>راهکار عملیاتی زیبانو</span>
              </div>
              <p className="text-xs sm:text-sm text-[#F3EEF9] leading-relaxed">
                {activeFunc.zibanoMechanism}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 3. Interactive "Value-Adding vs Redundant Intermediary" Elimination Test */}
      <div className="rounded-2xl border border-[#EAE4F2] bg-[#FAF8FB] p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#EAE4F2]">
          <div className="space-y-1">
            <div className="text-xs font-bold text-[#9C7840]">آزمون علمی واسطه‌گری</div>
            <p className="text-xs sm:text-sm font-bold text-[#241C33]">
              {INTERMEDIARY_ELIMINATION_TEST.criterion}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="شبیه‌سازی حذف واسطه"
            className="inline-flex items-center p-1 rounded-xl bg-white border border-[#D8CCEC] shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={eliminationMode === 'with'}
              onClick={() => setEliminationMode('with')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                eliminationMode === 'with'
                  ? 'bg-[#472C70] text-white shadow-sm'
                  : 'text-[#645B75] hover:text-[#472C70]'
              }`}
            >
              با حضور زیبانو
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={eliminationMode === 'without'}
              onClick={() => setEliminationMode('without')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                eliminationMode === 'without'
                  ? 'bg-[#9E4456] text-white shadow-sm'
                  : 'text-[#645B75] hover:text-[#9E4456]'
              }`}
            >
              اگر زیبانو حذف شود
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={eliminationMode}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className={`rounded-xl p-4 border ${
              eliminationMode === 'with'
                ? 'bg-white border-[#D8CCEC]'
                : 'bg-[#F9EBEE] border-[#F2D5DC]'
            }`}
          >
            {eliminationMode === 'with' ? (
              <div className="space-y-2">
                <div className="text-xs font-extrabold text-[#472C70] inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#9C7840]" />
                  <span>نتیجه آزمون: زیبانو یک واسطه ارزش‌آفرین است (نه دلال زائد)</span>
                </div>
                {INTERMEDIARY_ELIMINATION_TEST.withZibano.map((line, i) => (
                  <p key={i} className="text-xs sm:text-sm text-[#4E4660] leading-relaxed">
                    {line}
                  </p>
                ))}
              </div>
            ) : (
              <div className="space-y-2">
                <div className="text-xs font-extrabold text-[#9E4456] inline-flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 text-[#B76E79]" />
                  <span>آسیب مستقیم به هر دو طرف در صورت حذف زیبانو:</span>
                </div>
                <ul className="space-y-1.5">
                  {INTERMEDIARY_ELIMINATION_TEST.withoutZibano.map((line, i) => (
                    <li key={i} className="text-xs sm:text-sm text-[#7A3544] leading-relaxed flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B76E79] mt-2 shrink-0" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
