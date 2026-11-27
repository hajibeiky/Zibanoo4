import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Sparkles,
  Table2,
  GitCompare
} from 'lucide-react';
import {
  COMPETITORS_LIST,
  COMPETITOR_MATRIX_ROWS,
  CompetitorInfo,
  SupportLevel
} from './phase2Data';

const StatusPillText: React.FC<{ status: SupportLevel; text: string; isZibano?: boolean }> = ({
  status,
  text,
  isZibano
}) => {
  const icon =
    status === 'yes' ? (
      <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${isZibano ? 'text-[#472C70]' : 'text-[#2E3573]'}`} />
    ) : status === 'partial' ? (
      <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-[#9C7840]" />
    ) : (
      <XCircle className="w-3.5 h-3.5 shrink-0 text-[#B76E79]" />
    );

  const textColor =
    status === 'yes'
      ? isZibano
        ? 'text-[#472C70] font-bold'
        : 'text-[#241C33] font-semibold'
      : status === 'partial'
      ? 'text-[#6D4E1D]'
      : 'text-[#9E4456]';

  return (
    <div className={`inline-flex items-start gap-1.5 text-xs leading-relaxed ${textColor}`}>
      <span className="mt-0.5">{icon}</span>
      <span>{text}</span>
    </div>
  );
};

export const CompetitorMatrixView: React.FC = () => {
  const [viewMode, setViewMode] = useState<'spotlight' | 'matrix'>('spotlight');
  const [onlyDifferentiators, setOnlyDifferentiators] = useState<boolean>(false);
  const [selectedCompetitorId, setSelectedCompetitorId] =
    useState<Exclude<CompetitorInfo['id'], 'zibanoo'>>('sandaly');

  const shouldReduceMotion = useReducedMotion();

  const rivals = COMPETITORS_LIST.filter((c) => !c.isZibano);
  const activeRival = rivals.find((r) => r.id === selectedCompetitorId) || rivals[0];

  const visibleRows = onlyDifferentiators
    ? COMPETITOR_MATRIX_ROWS.filter((r) => r.isDifferentiator)
    : COMPETITOR_MATRIX_ROWS;

  return (
    <div className="space-y-6">
      {/* 1. Top Controls: View Mode + Differentiator Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EAE4F2]">
        <div
          role="tablist"
          aria-label="نحوه نمایش تحلیل رقبا"
          className="inline-flex items-center p-1 rounded-xl bg-[#F3EEF9] border border-[#D8CCEC]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'spotlight'}
            onClick={() => setViewMode('spotlight')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              viewMode === 'spotlight'
                ? 'bg-[#472C70] text-white shadow-sm'
                : 'text-[#645B75] hover:text-[#472C70]'
            }`}
          >
            <GitCompare className="w-3.5 h-3.5" />
            <span>مقایسه روبه‌رو با زیبانو</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'matrix'}
            onClick={() => setViewMode('matrix')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              viewMode === 'matrix'
                ? 'bg-[#472C70] text-white shadow-sm'
                : 'text-[#645B75] hover:text-[#472C70]'
            }`}
          >
            <Table2 className="w-3.5 h-3.5" />
            <span>ماتریس کامل (۶ رقیب × ۸ معیار)</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setOnlyDifferentiators((prev) => !prev)}
          aria-pressed={onlyDifferentiators}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
            onlyDifferentiators
              ? 'bg-[#E7D8B9] text-[#241C33] border-[#C8A262]'
              : 'bg-white text-[#472C70] border-[#D8CCEC] hover:bg-[#F3EEF9]'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{onlyDifferentiators ? 'نمایش همه ۸ معیار' : 'فقط ۴ تمایز متمایز زیبانو'}</span>
        </button>
      </div>

      {/* 2. Mode A: Interactive 1-on-1 Rival Spotlight vs ZIBANO */}
      {viewMode === 'spotlight' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-[#645B75] ml-1">انتخاب رقیب:</span>
            {rivals.map((rival) => {
              const active = rival.id === selectedCompetitorId;
              return (
                <button
                  key={rival.id}
                  type="button"
                  onClick={() =>
                    setSelectedCompetitorId(rival.id as Exclude<CompetitorInfo['id'], 'zibanoo'>)
                  }
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#2E3573] text-white border-[#2E3573] shadow-sm'
                      : 'bg-[#FAF8FB] text-[#241C33] border-[#EAE4F2] hover:bg-[#F3EEF9]'
                  }`}
                >
                  {rival.name}
                  {rival.englishName ? ` (${rival.englishName})` : ''}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeRival.id}-${onlyDifferentiators}`}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="rounded-2xl border border-[#EAE4F2] bg-white overflow-hidden"
            >
              {/* Comparison Header */}
              <div className="grid grid-cols-12 bg-[#FAF8FB] border-b border-[#EAE4F2] p-4 text-xs font-extrabold">
                <div className="col-span-4 text-[#645B75]">معیار / قابلیت</div>
                <div className="col-span-4 text-[#472C70]">زیبانو (Zibanoo)</div>
                <div className="col-span-4 text-[#2E3573]">
                  {activeRival.name}
                  {activeRival.englishName ? ` (${activeRival.englishName})` : ''}
                </div>
              </div>

              {/* Rows */}
              <div className="divide-y divide-[#EAE4F2]">
                {visibleRows.map((row) => {
                  const zVal = row.values.zibanoo;
                  const rVal = row.values[activeRival.id];
                  return (
                    <div
                      key={row.id}
                      className={`grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 p-4 items-start ${
                        row.isDifferentiator ? 'bg-[#F3EEF9]/30' : 'bg-white'
                      }`}
                    >
                      <div className="md:col-span-4 text-xs font-bold text-[#241C33] flex items-center gap-1.5">
                        {row.isDifferentiator && (
                          <Sparkles className="w-3.5 h-3.5 text-[#9C7840] shrink-0" />
                        )}
                        <span>{row.criterion}</span>
                      </div>

                      <div className="md:col-span-4">
                        <StatusPillText status={zVal.status} text={zVal.text} isZibano />
                      </div>

                      <div className="md:col-span-4">
                        <StatusPillText status={rVal.status} text={rVal.text} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {/* 3. Mode B: Full 6-Competitor Matrix Table */}
      {viewMode === 'matrix' && (
        <div className="rounded-2xl border border-[#EAE4F2] bg-white overflow-x-auto">
          <table className="w-full min-w-[820px] text-right border-collapse">
            <thead>
              <tr className="bg-[#FAF8FB] border-b border-[#EAE4F2] text-xs font-extrabold">
                <th className="p-3.5 text-[#645B75] w-44">معیار / قابلیت</th>
                {COMPETITORS_LIST.map((comp) => (
                  <th
                    key={comp.id}
                    className={`p-3.5 ${
                      comp.isZibano
                        ? 'bg-[#472C70] text-white'
                        : 'text-[#241C33]'
                    }`}
                  >
                    <div>{comp.name}</div>
                    {comp.englishName && (
                      <div
                        className={`text-[10px] font-medium ${
                          comp.isZibano ? 'text-[#E7D8B9]' : 'text-[#645B75]'
                        }`}
                      >
                        {comp.englishName}
                      </div>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE4F2]">
              {visibleRows.map((row) => (
                <tr key={row.id} className="hover:bg-[#FAF8FB]/70 transition-colors">
                  <td className="p-3.5 text-xs font-bold text-[#241C33] align-top">
                    <div className="flex items-start gap-1.5">
                      {row.isDifferentiator && (
                        <Sparkles className="w-3.5 h-3.5 text-[#9C7840] shrink-0 mt-0.5" />
                      )}
                      <span>{row.criterion}</span>
                    </div>
                  </td>
                  {COMPETITORS_LIST.map((comp) => {
                    const cell = row.values[comp.id];
                    return (
                      <td
                        key={comp.id}
                        className={`p-3.5 align-top ${
                          comp.isZibano ? 'bg-[#F3EEF9]/45' : ''
                        }`}
                      >
                        <StatusPillText
                          status={cell.status}
                          text={cell.text}
                          isZibano={comp.isZibano}
                        />
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* 4. Concise Competitive Moat Summary */}
      <div className="rounded-2xl bg-gradient-to-l from-[#472C70] to-[#2E3573] text-white p-5 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-1">
          <div className="text-xs font-bold text-[#E7D8B9]">۱. شبیه‌ساز زیبایی چهره</div>
          <p className="text-xs text-[#F3EEF9]/90 leading-relaxed">
            تنها پلتفرم دارای پیش‌نمایش مدل روی چهره مشتری پیش از رزرو برای حذف تردید انتخاب.
          </p>
        </div>
        <div className="space-y-1">
          <div className="text-xs font-bold text-[#E7D8B9]">۲. تجربه دوگانه بانوان و آقایان</div>
          <p className="text-xs text-[#F3EEF9]/90 leading-relaxed">
            تفکیک کامل فضا و تم رنگی پویا (رز لطیف / سرمه‌ای) متناسب با نیاز هر کاربر.
          </p>
        </div>
        <div className="space-y-1">
          <div className="text-xs font-bold text-[#E7D8B9]">۳. خدمات در محل + پیشنهاد عادت</div>
          <p className="text-xs text-[#F3EEF9]/90 leading-relaxed">
            پوشش همزمان سالن و اعزام به منزل همراه با نقشه مسافت و پیشنهاد هوشمند نوبت بعدی.
          </p>
        </div>
      </div>
    </div>
  );
};
