import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  RotateCcw,
  BookOpen,
  X,
  CheckCircle2,
  BarChart3,
  SlidersHorizontal,
  Info,
  ArrowLeft,
  Store
} from 'lucide-react';
import {
  AIDA_STAGES,
  DEFAULT_FUNNEL_INPUTS,
  INBOUND_ARTICLE,
  AidaStageItem
} from './phase3Data';

const toPersian = (val: number | string) =>
  String(val).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);

const formatPersianInt = (n: number) => toPersian(Math.round(n).toLocaleString('en-US'));

const formatPersianToman = (n: number) => {
  const rounded = Math.round(n);
  if (Math.abs(rounded) >= 1_000_000) {
    const absM = Math.abs(rounded) / 1_000_000;
    const label = absM % 1 === 0 ? absM.toFixed(0) : absM.toFixed(2);
    return `${rounded < 0 ? '-' : ''}${toPersian(label)} میلیون تومان`;
  }
  return `${toPersian(rounded.toLocaleString('en-US'))} تومان`;
};

// 3D volumetric funnel frustum geometry (center x = 230 in 460x400 viewBox)
const FUNNEL_GEOMETRY: {
  id: AidaStageItem['id'];
  yTop: number;
  yBot: number;
  rTop: number;
  rBot: number;
  ryTop: number;
  ryBot: number;
}[] = [
  { id: 'awareness', yTop: 42, yBot: 118, rTop: 204, rBot: 162, ryTop: 26, ryBot: 21 },
  { id: 'interest', yTop: 132, yBot: 204, rTop: 156, rBot: 122, ryTop: 20, ryBot: 16 },
  { id: 'desire', yTop: 218, yBot: 288, rTop: 116, rBot: 86, ryTop: 15, ryBot: 12 },
  { id: 'action', yTop: 302, yBot: 368, rTop: 82, rBot: 58, ryTop: 11, ryBot: 9 }
];

export const Phase3AidaFunnelView: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [selectedStageId, setSelectedStageId] = useState<AidaStageItem['id']>('awareness');
  const [articleOpen, setArticleOpen] = useState<boolean>(false);

  // Real interactive funnel simulator state initialized strictly to PDF defaults
  const [visitors, setVisitors] = useState<number>(DEFAULT_FUNNEL_INPUTS.visitors);
  const [rateAI, setRateAI] = useState<number>(DEFAULT_FUNNEL_INPUTS.awarenessToInterestRate);
  const [rateID, setRateID] = useState<number>(DEFAULT_FUNNEL_INPUTS.interestToDesireRate);
  const [rateDA, setRateDA] = useState<number>(DEFAULT_FUNNEL_INPUTS.desireToActionRate);
  const [budgetToman, setBudgetToman] = useState<number>(
    DEFAULT_FUNNEL_INPUTS.marketingBudgetToman
  );
  const [marginPerAction, setMarginPerAction] = useState<number>(
    DEFAULT_FUNNEL_INPUTS.assumedMarginPerActionToman
  );

  const metrics = useMemo(() => {
    const safeVisitors = Math.max(0, visitors);
    const interested = Math.round(safeVisitors * (rateAI / 100));
    const desired = Math.round(interested * (rateID / 100));
    const actions = Math.round(desired * (rateDA / 100));
    const overallConversionPct =
      safeVisitors > 0 ? (actions / safeVisitors) * 100 : 0;
    const cacPerAction = actions > 0 ? Math.round(budgetToman / actions) : 0;
    const grossMarginTotal = actions * marginPerAction;
    const netAfterBudget = grossMarginTotal - budgetToman;
    const marginAfterCacPerAction =
      actions > 0 ? Math.round(marginPerAction - cacPerAction) : 0;

    return {
      visitors: safeVisitors,
      interested,
      desired,
      actions,
      overallConversionPct,
      cacPerAction,
      grossMarginTotal,
      netAfterBudget,
      marginAfterCacPerAction
    };
  }, [visitors, rateAI, rateID, rateDA, budgetToman, marginPerAction]);

  const handleReset = () => {
    setVisitors(DEFAULT_FUNNEL_INPUTS.visitors);
    setRateAI(DEFAULT_FUNNEL_INPUTS.awarenessToInterestRate);
    setRateID(DEFAULT_FUNNEL_INPUTS.interestToDesireRate);
    setRateDA(DEFAULT_FUNNEL_INPUTS.desireToActionRate);
    setBudgetToman(DEFAULT_FUNNEL_INPUTS.marketingBudgetToman);
    setMarginPerAction(DEFAULT_FUNNEL_INPUTS.assumedMarginPerActionToman);
  };

  const activeStage = AIDA_STAGES.find((s) => s.id === selectedStageId) || AIDA_STAGES[0];

  const getStageValue = (id: AidaStageItem['id']) => {
    switch (id) {
      case 'awareness':
        return `${formatPersianInt(metrics.visitors)} نفر`;
      case 'interest':
        return `${formatPersianInt(metrics.interested)} نفر`;
      case 'desire':
        return `${formatPersianInt(metrics.desired)} نفر`;
      case 'action':
        return `${formatPersianInt(metrics.actions)} مورد`;
    }
  };

  const getStageConversionLabel = (id: AidaStageItem['id']) => {
    switch (id) {
      case 'awareness':
        return '۱۰۰٪ پایه';
      case 'interest':
        return `${toPersian(rateAI)}٪ از آگاهی`;
      case 'desire':
        return `${toPersian(rateID)}٪ از علاقه`;
      case 'action':
        return `${toPersian(rateDA)}٪ از اشتیاق`;
    }
  };

  const getCompactSvgMetric = (id: AidaStageItem['id']) => {
    switch (id) {
      case 'awareness':
        return `${formatPersianInt(metrics.visitors)} نفر · ۱۰۰٪`;
      case 'interest':
        return `${formatPersianInt(metrics.interested)} نفر · ${toPersian(rateAI)}٪`;
      case 'desire':
        return `${formatPersianInt(metrics.desired)} نفر · ${toPersian(rateID)}٪`;
      case 'action':
        return `${formatPersianInt(metrics.actions)} مورد · ${toPersian(rateDA)}٪`;
    }
  };

  return (
    <div className="space-y-8">
      {/* Intro */}
      <p className="text-xs sm:text-sm text-[#4E4660] leading-relaxed">
        قیف بازاریابی زیبانو مسیر آشنایی دو گروه اصلی کاربران (مشتریان و صاحبان سالن) را از اولین بازدید تا اقدام نهایی نشان می‌دهد. روی هر لایه سه‌بعدی کلیک کنید تا اقدامات و معیارهای سنجش همان مرحله نمایش داده شود.
      </p>

      {/* Top Split: Interactive 3D Funnel SVG + Selected Stage Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* 3D Layered Perspective Funnel */}
        <div className="lg:col-span-6 rounded-3xl border border-[#EAE4F2] bg-gradient-to-b from-[#FAF8FB] via-white to-[#F3EEF9]/40 p-4 sm:p-5 flex flex-col items-center">
          <div className="w-full flex items-center justify-between text-xs text-[#645B75] pb-2">
            <span className="font-bold text-[#241C33]">قیف سه‌بعدی تعاملی AIDA</span>
            <span className="tabular-nums font-bold text-[#472C70]">
              تبدیل کل: {toPersian(metrics.overallConversionPct.toFixed(2))}٪
            </span>
          </div>

          <svg
            viewBox="0 0 460 398"
            className="w-full max-w-[440px] h-auto select-none"
            role="img"
            aria-label="قیف بازاریابی سه‌بعدی AIDA زیبانو"
          >
            <defs>
              {AIDA_STAGES.map((st) => (
                <linearGradient
                  key={`grad-${st.id}`}
                  id={`zib-funnel-grad-${st.id}`}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor={st.bottomColor} />
                  <stop offset="32%" stopColor={st.topColor} />
                  <stop offset="68%" stopColor={st.midColor} />
                  <stop offset="100%" stopColor={st.bottomColor} />
                </linearGradient>
              ))}
              <filter id="zib-funnel-shadow" x="-15%" y="-15%" width="130%" height="140%">
                <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#241C33" floodOpacity="0.16" />
              </filter>
            </defs>

            {/* Ambient floor ellipse under bottom spout */}
            <ellipse cx="230" cy="382" rx="76" ry="9" fill="#472C70" opacity="0.1" />

            {/* Render from bottom to top for realistic 3D stacking overlap */}
            {[...FUNNEL_GEOMETRY].reverse().map((geo) => {
              const st = AIDA_STAGES.find((s) => s.id === geo.id)!;
              const isSelected = st.id === selectedStageId;
              const cx = 230;

              const bodyPath = [
                `M ${cx - geo.rTop} ${geo.yTop}`,
                `A ${geo.rTop} ${geo.ryTop} 0 0 0 ${cx + geo.rTop} ${geo.yTop}`,
                `L ${cx + geo.rBot} ${geo.yBot}`,
                `A ${geo.rBot} ${geo.ryBot} 0 0 1 ${cx - geo.rBot} ${geo.yBot}`,
                'Z'
              ].join(' ');

              const textY = geo.yTop + (geo.yBot - geo.yTop) * 0.56;

              return (
                <g
                  key={geo.id}
                  onClick={() => setSelectedStageId(st.id)}
                  style={{
                    cursor: 'pointer',
                    transform: isSelected && !shouldReduceMotion ? 'translateY(-3px)' : 'translateY(0px)',
                    transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease',
                    opacity: selectedStageId === st.id ? 1 : 0.88
                  }}
                  filter="url(#zib-funnel-shadow)"
                >
                  {/* Volumetric Cone Body */}
                  <path
                    d={bodyPath}
                    fill={`url(#zib-funnel-grad-${st.id})`}
                    stroke={isSelected ? '#E7D8B9' : 'rgba(255,255,255,0.35)'}
                    strokeWidth={isSelected ? 2.4 : 1}
                  />

                  {/* Specular Vertical Highlight Strip for 3D cylindrical glass/metallic sheen */}
                  <path
                    d={`M ${cx - geo.rTop * 0.58} ${geo.yTop + 8} L ${cx - geo.rBot * 0.58} ${geo.yBot - 2} L ${cx - geo.rBot * 0.35} ${geo.yBot} L ${cx - geo.rTop * 0.35} ${geo.yTop + 10} Z`}
                    fill="#FFFFFF"
                    opacity={isSelected ? 0.19 : 0.11}
                  />

                  {/* Top 3D Rim Ellipse */}
                  <ellipse
                    cx={cx}
                    cy={geo.yTop}
                    rx={geo.rTop}
                    ry={geo.ryTop}
                    fill={st.rimColor}
                    opacity={0.95}
                    stroke={isSelected ? '#FFFFFF' : 'rgba(255,255,255,0.45)'}
                    strokeWidth={isSelected ? 2 : 0.8}
                  />

                  {/* Inner Hollow Depth Ellipse */}
                  <ellipse
                    cx={cx}
                    cy={geo.yTop + 1}
                    rx={geo.rTop * 0.89}
                    ry={geo.ryTop * 0.72}
                    fill={st.bottomColor}
                    opacity={0.32}
                  />

                  {/* Stage Label & Live Count */}
                  <text
                    x={cx}
                    y={textY - 3}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize={st.id === 'action' ? 11.5 : st.id === 'desire' ? 13 : 14.5}
                    fontWeight="800"
                  >
                    {st.persianName} ({st.englishName})
                  </text>
                  <text
                    x={cx}
                    y={textY + 14}
                    textAnchor="middle"
                    fill="#F7F1E5"
                    fontSize={st.id === 'action' ? 10.5 : 11.5}
                    fontWeight="700"
                  >
                    {getCompactSvgMetric(st.id)}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Compact Stage Quick-Select Pills (interactive buttons) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 w-full mt-3">
            {AIDA_STAGES.map((st) => {
              const isSelected = st.id === selectedStageId;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setSelectedStageId(st.id)}
                  style={
                    isSelected
                      ? { backgroundColor: st.bottomColor, borderColor: st.bottomColor, color: '#FFFFFF' }
                      : undefined
                  }
                  className={`px-2 py-2 rounded-xl border text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'shadow-xs'
                      : 'bg-white border-[#EAE4F2] text-[#4E4660] hover:bg-[#FAF8FB]'
                  }`}
                >
                  {st.number}. {st.persianName}
                </button>
              );
            })}
          </div>
        </div>

        {/* Synchronized Stage Details */}
        <div className="lg:col-span-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.id}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -5 }}
              transition={{ duration: 0.18 }}
              className="rounded-3xl border bg-white p-5 sm:p-6 space-y-5"
              style={{ borderColor: `${activeStage.bottomColor}44` }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#EAE4F2]">
                <div>
                  <div
                    className="text-xs font-bold"
                    style={{ color: activeStage.bottomColor }}
                  >
                    مرحله {activeStage.number} از ۴ · {activeStage.englishName}
                  </div>
                  <h4 className="text-lg font-extrabold text-[#241C33]">
                    {activeStage.persianName} ({getStageValue(activeStage.id)})
                  </h4>
                </div>
                <span className="text-xs font-bold text-[#9C7840] tabular-nums">
                  {getStageConversionLabel(activeStage.id)}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-[#4E4660] leading-relaxed">
                {activeStage.summary}
              </p>

              <div className="space-y-2">
                <div className="text-xs font-bold text-[#241C33]">
                  اقدامات و ابزارهای ارتباطی (سمت مشتری):
                </div>
                <ul className="space-y-2">
                  {activeStage.actions.map((act, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs text-[#4E4660] leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-3.5 h-3.5 shrink-0 mt-0.5"
                        style={{ color: activeStage.bottomColor }}
                      />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {activeStage.ownerActions && activeStage.ownerActions.length > 0 && (
                <div className="rounded-2xl bg-[#FAF8FB] border border-[#EAE4F2] p-3.5 space-y-2">
                  <div className="text-xs font-bold text-[#472C70] flex items-center gap-1.5">
                    <Store className="w-3.5 h-3.5" />
                    <span>سمت صاحبان سالن:</span>
                  </div>
                  <ul className="space-y-1.5">
                    {activeStage.ownerActions.map((act, i) => (
                      <li key={i} className="text-xs text-[#4E4660] leading-relaxed flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C8A262] mt-1.5 shrink-0" />
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="rounded-2xl bg-[#F3EEF9]/65 border border-[#D8CCEC] p-3.5 space-y-1.5">
                <div className="text-xs font-bold text-[#472C70] flex items-center gap-1.5">
                  <BarChart3 className="w-3.5 h-3.5" />
                  <span>معیارهای سنجش این مرحله</span>
                </div>
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-[#4E4660]">
                  {activeStage.metrics.map((m, i) => (
                    <span key={i}>• {m}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Real Interactive CAC & Margin Funnel Simulator */}
      <section className="rounded-3xl border border-[#D8CCEC] bg-[#FAF8FB] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EAE4F2]">
          <div className="space-y-0.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9C7840]">
              <SlidersHorizontal className="w-4 h-4" />
              <span>شبیه‌ساز تعاملی قیف بازاریابی و CAC</span>
            </div>
            <h3 className="text-sm sm:text-base font-extrabold text-[#241C33]">
              تغییر ورودی‌ها و محاسبه آنی خروجی قیف
            </h3>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#D8CCEC] hover:bg-[#F3EEF9] text-xs font-bold text-[#472C70] transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>بازگشت به مقادیر اولیه</span>
          </button>
        </div>

        {/* Inputs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
          <div className="rounded-2xl bg-white border border-[#EAE4F2] p-3.5 space-y-2">
            <div className="flex justify-between font-bold text-[#241C33]">
              <label htmlFor="funnel-visitors">بازدیدکنندگان اولیه</label>
              <span className="text-[#472C70] tabular-nums">{formatPersianInt(visitors)} نفر</span>
            </div>
            <input
              id="funnel-visitors"
              type="range"
              min={1000}
              max={60000}
              step={500}
              value={visitors}
              onChange={(e) => setVisitors(Number(e.target.value))}
              className="w-full accent-[#472C70] cursor-pointer"
            />
          </div>

          <div className="rounded-2xl bg-white border border-[#EAE4F2] p-3.5 space-y-2">
            <div className="flex justify-between font-bold text-[#241C33]">
              <label htmlFor="funnel-ai">تبدیل آگاهی ← علاقه</label>
              <span className="text-[#2E3573] tabular-nums">{toPersian(rateAI)}٪</span>
            </div>
            <input
              id="funnel-ai"
              type="range"
              min={5}
              max={95}
              step={1}
              value={rateAI}
              onChange={(e) => setRateAI(Number(e.target.value))}
              className="w-full accent-[#2E3573] cursor-pointer"
            />
          </div>

          <div className="rounded-2xl bg-white border border-[#EAE4F2] p-3.5 space-y-2">
            <div className="flex justify-between font-bold text-[#241C33]">
              <label htmlFor="funnel-id">تبدیل علاقه ← اشتیاق</label>
              <span className="text-[#B76E79] tabular-nums">{toPersian(rateID)}٪</span>
            </div>
            <input
              id="funnel-id"
              type="range"
              min={5}
              max={95}
              step={1}
              value={rateID}
              onChange={(e) => setRateID(Number(e.target.value))}
              className="w-full accent-[#B76E79] cursor-pointer"
            />
          </div>

          <div className="rounded-2xl bg-white border border-[#EAE4F2] p-3.5 space-y-2">
            <div className="flex justify-between font-bold text-[#241C33]">
              <label htmlFor="funnel-da">تبدیل اشتیاق ← اقدام</label>
              <span className="text-[#9C7840] tabular-nums">{toPersian(rateDA)}٪</span>
            </div>
            <input
              id="funnel-da"
              type="range"
              min={2}
              max={80}
              step={1}
              value={rateDA}
              onChange={(e) => setRateDA(Number(e.target.value))}
              className="w-full accent-[#C8A262] cursor-pointer"
            />
          </div>

          <div className="rounded-2xl bg-white border border-[#EAE4F2] p-3.5 space-y-2">
            <div className="flex justify-between font-bold text-[#241C33]">
              <label htmlFor="funnel-budget">بودجه بازاریابی ماهانه</label>
              <span className="text-[#472C70] tabular-nums">{formatPersianToman(budgetToman)}</span>
            </div>
            <input
              id="funnel-budget"
              type="range"
              min={1000000}
              max={50000000}
              step={1000000}
              value={budgetToman}
              onChange={(e) => setBudgetToman(Number(e.target.value))}
              className="w-full accent-[#472C70] cursor-pointer"
            />
          </div>

          <div className="rounded-2xl bg-white border border-[#EAE4F2] p-3.5 space-y-2">
            <div className="flex justify-between font-bold text-[#241C33]">
              <label htmlFor="funnel-margin">حاشیه سود فرضی هر اقدام</label>
              <span className="text-[#2E3573] tabular-nums">{formatPersianToman(marginPerAction)}</span>
            </div>
            <input
              id="funnel-margin"
              type="range"
              min={50000}
              max={600000}
              step={10000}
              value={marginPerAction}
              onChange={(e) => setMarginPerAction(Number(e.target.value))}
              className="w-full accent-[#2E3573] cursor-pointer"
            />
          </div>
        </div>

        {/* Live Calculated Output KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
          <div className="rounded-2xl bg-white border border-[#EAE4F2] p-3.5 space-y-1">
            <div className="text-[11px] text-[#645B75]">افراد علاقه‌مند</div>
            <div className="text-base sm:text-lg font-black text-[#2E3573] tabular-nums">
              {formatPersianInt(metrics.interested)}
            </div>
          </div>
          <div className="rounded-2xl bg-white border border-[#EAE4F2] p-3.5 space-y-1">
            <div className="text-[11px] text-[#645B75]">افراد دارای اشتیاق</div>
            <div className="text-base sm:text-lg font-black text-[#B76E79] tabular-nums">
              {formatPersianInt(metrics.desired)}
            </div>
          </div>
          <div className="rounded-2xl bg-white border border-[#EAE4F2] p-3.5 space-y-1">
            <div className="text-[11px] text-[#645B75]">اقدامات نهایی</div>
            <div className="text-base sm:text-lg font-black text-[#9C7840] tabular-nums">
              {formatPersianInt(metrics.actions)}
            </div>
          </div>
          <div className="rounded-2xl bg-[#472C70] text-white p-3.5 space-y-1">
            <div className="text-[11px] text-[#E7D8B9]">نرخ تبدیل کل قیف</div>
            <div className="text-base sm:text-lg font-black text-white tabular-nums">
              {toPersian(metrics.overallConversionPct.toFixed(2))}٪
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
          <div className="rounded-2xl bg-white border border-[#EAE4F2] p-3.5 space-y-1">
            <div className="text-[#645B75]">CAC هر اقدام نهایی</div>
            <div className="text-base font-black text-[#472C70] tabular-nums">
              {metrics.actions > 0 ? `${formatPersianInt(metrics.cacPerAction)} تومان` : '—'}
            </div>
          </div>
          <div className="rounded-2xl bg-white border border-[#EAE4F2] p-3.5 space-y-1">
            <div className="text-[#645B75]">حاشیه سود کل پیش از کسر بودجه</div>
            <div className="text-base font-black text-[#241C33] tabular-nums">
              {formatPersianInt(metrics.grossMarginTotal)} تومان
            </div>
          </div>
          <div
            className={`rounded-2xl border p-3.5 space-y-1 ${
              metrics.netAfterBudget >= 0
                ? 'bg-[#F7F1E5] border-[#E7D8B9]'
                : 'bg-rose-50 border-rose-200'
            }`}
          >
            <div className="text-[#6D4E1D]">باقی‌مانده پس از کسر بودجه</div>
            <div
              className={`text-base font-black tabular-nums ${
                metrics.netAfterBudget >= 0 ? 'text-[#6D4E1D]' : 'text-rose-700'
              }`}
            >
              {formatPersianInt(metrics.netAfterBudget)} تومان
            </div>
          </div>
          <div className="rounded-2xl bg-white border border-[#EAE4F2] p-3.5 space-y-1">
            <div className="text-[#645B75]">حاشیه سود پس از CAC هر اقدام</div>
            <div className="text-base font-black text-[#2E3573] tabular-nums">
              {metrics.actions > 0
                ? `${formatPersianInt(metrics.marginAfterCacPerAction)} تومان`
                : '—'}
            </div>
          </div>
        </div>

        {/* Crucial Clarifying Note about CAC */}
        <div className="rounded-xl bg-white border border-[#EAE4F2] px-4 py-3 text-xs text-[#645B75] leading-relaxed flex items-start gap-2">
          <Info className="w-4 h-4 text-[#9C7840] shrink-0 mt-0.5" />
          <span>
            <strong>توضیح مهم درباره CAC:</strong> در این محاسبه، CAC برابر است با «بودجه بازاریابی ÷ تعداد اقدامات نهایی» و نشان‌دهنده هزینه جذب <strong>هر اقدام نهایی</strong> است؛ بنابراین نباید بدون توضیح به‌عنوان هزینه قطعی جذب یک مشتری واقعی یا یک سالن پرداخت‌کننده معرفی شود.
          </span>
        </div>
      </section>

      {/* Inbound Content Article Card */}
      <button
        type="button"
        onClick={() => setArticleOpen(true)}
        className="w-full text-right rounded-2xl border border-[#D8CCEC] bg-gradient-to-l from-[#472C70] via-[#5A3E8C] to-[#2E3573] text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-md transition-all cursor-pointer group"
      >
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-[#E7D8B9]">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{INBOUND_ARTICLE.category}</span>
            <span aria-hidden="true">·</span>
            <span>{INBOUND_ARTICLE.readingTime}</span>
          </div>
          <h4 className="text-base sm:text-lg font-extrabold text-white">
            «{INBOUND_ARTICLE.title}»
          </h4>
          <p className="text-xs text-[#F3EEF9]/85 max-w-2xl leading-relaxed">
            {INBOUND_ARTICLE.summary}
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#E7D8B9] text-[#241C33] text-xs font-bold shrink-0 group-hover:-translate-x-0.5 transition-transform whitespace-nowrap">
          <span>مطالعه ۵ سؤال</span>
          <ArrowLeft className="w-4 h-4" />
        </span>
      </button>

      {/* Inbound Article Modal */}
      <AnimatePresence>
        {articleOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#241C33]/50 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setArticleOpen(false)}
          >
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-white border border-[#EAE4F2] shadow-2xl"
            >
              <div className="bg-gradient-to-l from-[#472C70] to-[#2E3573] text-white p-5 sm:p-6 flex items-start justify-between gap-4 sticky top-0">
                <div className="space-y-1">
                  <div className="text-[11px] font-bold text-[#E7D8B9]">
                    {INBOUND_ARTICLE.category}
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold leading-snug">
                    {INBOUND_ARTICLE.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setArticleOpen(false)}
                  aria-label="بستن مقاله"
                  className="p-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 sm:p-6 space-y-4">
                <p className="text-xs sm:text-sm text-[#4E4660] leading-relaxed">
                  {INBOUND_ARTICLE.summary}
                </p>

                <div className="space-y-3">
                  {INBOUND_ARTICLE.questions.map((q) => (
                    <div
                      key={q.num}
                      className="rounded-2xl bg-[#FAF8FB] border border-[#EAE4F2] p-4 space-y-1"
                    >
                      <div className="text-xs sm:text-sm font-extrabold text-[#472C70]">
                        {q.num}. {q.title}
                      </div>
                      <p className="text-xs text-[#4E4660] leading-relaxed">{q.body}</p>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setArticleOpen(false)}
                    className="px-5 py-2.5 rounded-xl bg-[#472C70] hover:bg-[#5A3E8C] text-white text-xs font-bold cursor-pointer"
                  >
                    بستن راهنما
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
