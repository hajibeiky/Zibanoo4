import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  CheckCircle2,
  FlaskConical,
  MinusCircle,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  Info,
  ShieldAlert
} from 'lucide-react';
import {
  MATRIX_PURPOSE_TEXT,
  MATRIX_SCENARIOS,
  MATRIX_VALIDATION_NOTE,
  MATRIX_STATUS_DEFINITIONS,
  CURRENT_VERSION_LIMITATIONS,
  MatrixScenarioStatus
} from './phase4Data';

const STATUS_META: Record<
  MatrixScenarioStatus,
  {
    color: string;
    softBg: string;
    border: string;
    Icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  }
> = {
  'پیاده‌سازی کامل': {
    color: '#472C70',
    softBg: '#F3EEF9',
    border: '#C5B4E3',
    Icon: CheckCircle2
  },
  'داده‌های شبیه‌سازی‌شده': {
    color: '#9C7840',
    softBg: '#F7F1E5',
    border: '#E7D8B9',
    Icon: FlaskConical
  },
  'خارج از محدوده فعلی': {
    color: '#645B75',
    softBg: '#F4F2F7',
    border: '#DDD7E6',
    Icon: MinusCircle
  }
};

type MatrixFilter = 'all' | MatrixScenarioStatus;

export const Phase4MatrixView: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [statusFilter, setStatusFilter] = useState<MatrixFilter>('all');
  const [expandedRowNum, setExpandedRowNum] = useState<number | null>(11);
  const [showDefinitions, setShowDefinitions] = useState<boolean>(true);
  const [showLimitations, setShowLimitations] = useState<boolean>(true);

  const countFull = MATRIX_SCENARIOS.filter((s) => s.status === 'پیاده‌سازی کامل').length;
  const countMock = MATRIX_SCENARIOS.filter(
    (s) => s.status === 'داده‌های شبیه‌سازی‌شده'
  ).length;
  const countOut = MATRIX_SCENARIOS.filter(
    (s) => s.status === 'خارج از محدوده فعلی'
  ).length;

  const filteredScenarios = MATRIX_SCENARIOS.filter((row) =>
    statusFilter === 'all' ? true : row.status === statusFilter
  );

  const toPersian = (n: number) => String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);

  return (
    <div className="space-y-7">
      {/* 3.1 Purpose + Clear Status Legend */}
      <section className="space-y-4">
        <div className="space-y-1">
          <div className="text-xs font-bold text-[#9C7840]">
            زیربخش ۳.۱ · هدف از ماتریس
          </div>
          <p className="text-xs sm:text-sm text-[#4E4660] leading-relaxed">
            {MATRIX_PURPOSE_TEXT}
          </p>
        </div>

        {/* Summary & Legend Strip (no hue-only signaling: icon + text + count) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {MATRIX_STATUS_DEFINITIONS.map((def) => {
            const meta = STATUS_META[def.status];
            const Icon = meta.Icon;
            const count =
              def.status === 'پیاده‌سازی کامل'
                ? countFull
                : def.status === 'داده‌های شبیه‌سازی‌شده'
                ? countMock
                : countOut;
            return (
              <div
                key={def.status}
                className="rounded-2xl border p-4 flex items-center justify-between gap-3"
                style={{
                  borderColor: meta.border,
                  backgroundColor: meta.softBg
                }}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Icon
                    className="w-5 h-5 shrink-0"
                    style={{ color: meta.color } as React.CSSProperties}
                  />
                  <span
                    className="text-xs sm:text-sm font-extrabold truncate"
                    style={{ color: meta.color }}
                  >
                    {def.status}
                  </span>
                </div>
                <span
                  className="text-lg font-extrabold tabular-nums shrink-0"
                  style={{ color: meta.color }}
                >
                  {toPersian(count)}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3.2 Final 12-Scenario Status Table */}
      <section className="space-y-4 pt-5 border-t border-[#EAE4F2]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs font-bold text-[#9C7840] tabular-nums">
              زیربخش ۳.۲ · ۱۲ سناریوی اصلی کسب‌وکار
            </div>
            <h3 className="text-base sm:text-lg font-extrabold text-[#241C33]">
              جدول وضعیت سناریوها
            </h3>
          </div>

          {/* Interactive Status Filter */}
          <div
            role="tablist"
            aria-label="فیلتر وضعیت سناریوها"
            className="inline-flex flex-wrap items-center p-1 rounded-xl bg-[#F3EEF9] border border-[#D8CCEC]"
          >
            {(
              [
                { id: 'all', label: `همه (${toPersian(MATRIX_SCENARIOS.length)})` },
                { id: 'پیاده‌سازی کامل', label: `پیاده‌سازی کامل (${toPersian(countFull)})` },
                {
                  id: 'داده‌های شبیه‌سازی‌شده',
                  label: `شبیه‌سازی‌شده (${toPersian(countMock)})`
                },
                { id: 'خارج از محدوده فعلی', label: `خارج از محدوده (${toPersian(countOut)})` }
              ] as const
            ).map((tab) => {
              const active = statusFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStatusFilter(tab.id)}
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

        {/* Desktop Table */}
        <div className="hidden md:block rounded-2xl border border-[#EAE4F2] bg-white overflow-hidden">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-[#FAF8FB] border-b border-[#EAE4F2] text-xs font-bold text-[#472C70]">
                <th className="py-3.5 px-4 w-16">شماره</th>
                <th className="py-3.5 px-4">نام سناریوی کسب‌وکار</th>
                <th className="py-3.5 px-4 w-56">وضعیت سناریو</th>
                <th className="py-3.5 px-4 w-44 text-center">توضیحات تکمیلی</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE4F2] text-xs sm:text-sm">
              {filteredScenarios.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-8 px-4 text-center text-xs text-[#645B75]">
                    هیچ سناریویی با وضعیت انتخاب‌شده در جدول ثبت نشده است.
                  </td>
                </tr>
              ) : (
                filteredScenarios.map((row) => {
                  const meta = STATUS_META[row.status];
                  const Icon = meta.Icon;
                  const isOpen = expandedRowNum === row.numericOrder;
                  return (
                    <React.Fragment key={row.numericOrder}>
                      <tr
                        onClick={() =>
                          setExpandedRowNum(isOpen ? null : row.numericOrder)
                        }
                        className={`transition-colors cursor-pointer ${
                          isOpen ? 'bg-[#F3EEF9]/45' : 'hover:bg-[#FAF8FB]'
                        }`}
                      >
                        <td className="py-3.5 px-4 font-bold text-[#645B75] tabular-nums">
                          {row.number}
                        </td>
                        <td className="py-3.5 px-4 font-bold text-[#241C33]">
                          {row.name}
                        </td>
                        <td className="py-3.5 px-4">
                          <span
                            className="inline-flex items-center gap-1.5 text-xs font-bold whitespace-nowrap"
                            style={{ color: meta.color }}
                          >
                            <Icon className="w-4 h-4 shrink-0" />
                            <span>{row.status}</span>
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-center">
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#5A3E8C] hover:text-[#472C70] cursor-pointer whitespace-nowrap"
                          >
                            <span>{isOpen ? 'بستن' : 'مشاهده'}</span>
                            {isOpen ? (
                              <ChevronUp className="w-3.5 h-3.5" />
                            ) : (
                              <ChevronDown className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </td>
                      </tr>
                      {isOpen && (
                        <tr className="bg-[#FAF8FB]">
                          <td colSpan={4} className="px-6 py-4 space-y-2.5">
                            <p className="text-xs sm:text-sm text-[#4E4660] leading-relaxed">
                              <strong className="text-[#241C33]">توضیح تکمیلی: </strong>
                              {row.extraNote}
                            </p>
                            {row.codeCheckNote && (
                              <div className="rounded-xl border border-[#E7D8B9] bg-[#F7F1E5] p-3 text-xs text-[#6D4E1D] leading-relaxed flex items-start gap-2">
                                <AlertTriangle className="w-4 h-4 text-[#9C7840] shrink-0 mt-0.5" />
                                <span>{row.codeCheckNote}</span>
                              </div>
                            )}
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-2.5">
          {filteredScenarios.length === 0 ? (
            <div className="rounded-2xl border border-[#EAE4F2] bg-white p-6 text-center text-xs text-[#645B75]">
              هیچ سناریویی با وضعیت انتخاب‌شده در جدول ثبت نشده است.
            </div>
          ) : (
            filteredScenarios.map((row) => {
              const meta = STATUS_META[row.status];
              const Icon = meta.Icon;
              const isOpen = expandedRowNum === row.numericOrder;
              return (
                <div
                  key={row.numericOrder}
                  className="rounded-2xl border border-[#EAE4F2] bg-white overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedRowNum(isOpen ? null : row.numericOrder)}
                    aria-expanded={isOpen}
                    className="w-full text-right p-4 space-y-2 cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="inline-flex items-center gap-1.5 text-[11px] font-bold"
                        style={{ color: meta.color }}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{row.status}</span>
                      </span>
                      <span className="text-[11px] font-bold text-[#645B75] tabular-nums">
                        شماره {row.number}
                      </span>
                    </div>
                    <div className="text-sm font-extrabold text-[#241C33]">{row.name}</div>
                    <div className="inline-flex items-center gap-1 text-[11px] font-bold text-[#5A3E8C]">
                      <span>{isOpen ? 'بستن توضیحات' : 'مشاهده توضیحات تکمیلی'}</span>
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
                        <div className="px-4 pb-4 pt-3 border-t border-[#EAE4F2] bg-[#FAF8FB] space-y-2.5 text-xs text-[#4E4660] leading-relaxed">
                          <p>{row.extraNote}</p>
                          {row.codeCheckNote && (
                            <div className="rounded-xl border border-[#E7D8B9] bg-[#F7F1E5] p-3 text-[#6D4E1D] leading-relaxed">
                              {row.codeCheckNote}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          )}
        </div>

        {/* Exact PDF Validation Note */}
        <div className="rounded-2xl border border-[#E7D8B9] bg-[#F7F1E5]/85 p-4 text-xs sm:text-sm text-[#6D4E1D] leading-relaxed flex items-start gap-2.5">
          <Info className="w-4 h-4 text-[#9C7840] shrink-0 mt-0.5" />
          <span>{MATRIX_VALIDATION_NOTE}</span>
        </div>
      </section>

      {/* 3.3 Collapsible Status Definitions */}
      <section className="rounded-2xl border border-[#EAE4F2] bg-white overflow-hidden">
        <button
          type="button"
          onClick={() => setShowDefinitions((prev) => !prev)}
          aria-expanded={showDefinitions}
          className="w-full px-5 py-4 flex items-center justify-between gap-3 text-right cursor-pointer hover:bg-[#FAF8FB] transition-colors"
        >
          <div className="space-y-0.5">
            <div className="text-[11px] font-bold text-[#9C7840]">زیربخش ۳.۳</div>
            <h3 className="text-sm sm:text-base font-extrabold text-[#241C33]">
              تعریف وضعیت سناریوها
            </h3>
          </div>
          <span className="text-[#5A3E8C]">
            {showDefinitions ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </span>
        </button>

        <AnimatePresence initial={false}>
          {showDefinitions && (
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="px-5 pb-5 pt-1 grid grid-cols-1 md:grid-cols-3 gap-3.5 border-t border-[#EAE4F2]">
                {MATRIX_STATUS_DEFINITIONS.map((def) => {
                  const meta = STATUS_META[def.status];
                  const Icon = meta.Icon;
                  return (
                    <div
                      key={def.status}
                      className="rounded-2xl border p-4 space-y-2 mt-3"
                      style={{
                        borderColor: meta.border,
                        backgroundColor: meta.softBg
                      }}
                    >
                      <div
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold"
                        style={{ color: meta.color }}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{def.status}</span>
                      </div>
                      <p className="text-xs text-[#4E4660] leading-relaxed">
                        {def.definition}
                      </p>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* 3.4 Collapsible Current Version Limitations */}
      <section className="rounded-2xl border border-[#D8CCEC] bg-[#FAF8FB] overflow-hidden">
        <button
          type="button"
          onClick={() => setShowLimitations((prev) => !prev)}
          aria-expanded={showLimitations}
          className="w-full px-5 py-4 flex items-center justify-between gap-3 text-right cursor-pointer hover:bg-[#F3EEF9]/70 transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-[#472C70] text-[#E7D8B9] flex items-center justify-center shrink-0">
              <ShieldAlert className="w-4 h-4" />
            </span>
            <div className="space-y-0.5">
              <div className="text-[11px] font-bold text-[#9C7840]">زیربخش ۳.۴</div>
              <h3 className="text-sm sm:text-base font-extrabold text-[#241C33]">
                محدودیت‌های نسخه فعلی
              </h3>
            </div>
          </div>
          <span className="text-[#5A3E8C]">
            {showLimitations ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </span>
        </button>

        <AnimatePresence initial={false}>
          {showLimitations && (
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="px-5 pb-5 pt-4 border-t border-[#D8CCEC]/70 space-y-2.5 text-xs sm:text-sm text-[#4E4660] leading-relaxed">
                {CURRENT_VERSION_LIMITATIONS.map((txt, idx) => (
                  <p key={idx}>{txt}</p>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
};
