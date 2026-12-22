import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  Coins,
  Crown,
  Percent,
  Megaphone,
  ChevronDown,
  ChevronUp,
  Cpu,
  TrendingUp,
  Scale,
  Info,
  CheckCircle2,
  Users
} from 'lucide-react';
import {
  AI_QUOTA_AND_COST_FACTS,
  MARKET_BENCHMARKS,
  PHASE3_REVENUE_PATHS,
  SUBSCRIPTION_PLANS,
  Phase3RevenuePath
} from './phase3Data';

const toPersian = (val: number | string) =>
  String(val).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);

const formatPersianNumber = (n: number) => toPersian(Math.round(n).toLocaleString('en-US'));

const AnimatedCounter: React.FC<{ value: number; suffix?: string; decimals?: number }> = ({
  value,
  suffix = '',
  decimals = 0
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState<number>(shouldReduceMotion ? value : 0);

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplay(value);
      return;
    }
    const duration = 550;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value, shouldReduceMotion]);

  const formatted =
    decimals > 0
      ? toPersian(display.toFixed(decimals))
      : formatPersianNumber(display);

  return (
    <span className="tabular-nums">
      {formatted}
      {suffix ? ` ${suffix}` : ''}
    </span>
  );
};

const REVENUE_ICONS: Record<Phase3RevenuePath['id'], React.ComponentType<{ className?: string }>> = {
  subscription: Crown,
  commission: Percent,
  advertising: Megaphone
};

export const Phase3EconomicView: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [selectedRevenueId, setSelectedRevenueId] =
    useState<Phase3RevenuePath['id']>('subscription');
  const [expandedPlanId, setExpandedPlanId] = useState<string>('pro');
  const [calcStep, setCalcStep] = useState<1 | 2 | 3>(1);

  const activeRevenue =
    PHASE3_REVENUE_PATHS.find((r) => r.id === selectedRevenueId) || PHASE3_REVENUE_PATHS[0];

  const maxBenchmark = 2999; // نوبارا max
  const subBarRatio = Math.round(
    (AI_QUOTA_AND_COST_FACTS.scenarioSubscriptionRevenueToman /
      AI_QUOTA_AND_COST_FACTS.scenarioCombinedPotentialToman) *
      100
  );
  const commBarRatio = 100 - subBarRatio;

  return (
    <div className="space-y-8">
      {/* 1. Intro Purpose */}
      <div className="rounded-2xl bg-[#FAF8FB] border border-[#EAE4F2] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9C7840]">
            <Coins className="w-4 h-4" />
            <span>هدف تحلیل اقتصادی زیبانو</span>
          </div>
          <p className="text-xs sm:text-sm text-[#4E4660] leading-relaxed">
            بررسی چگونگی درآمدزایی زیبانو، تعیین قیمت پیشنهادی خدمات، برآورد هزینه‌ها و ارزیابی امکان‌پذیری اقتصادی سامانه؛ مدلی که هم برای سالن‌ها مقرون‌به‌صرفه باشد و هم امکان توسعه و نگهداری پلتفرم را فراهم کند.
          </p>
        </div>
        <div className="shrink-0 grid grid-cols-2 gap-3 text-center">
          <div className="px-4 py-2.5 rounded-xl bg-white border border-[#EAE4F2]">
            <div className="text-base sm:text-lg font-black text-[#472C70]">
              <AnimatedCounter value={499} />
            </div>
            <div className="text-[11px] text-[#645B75]">هزار ت / پلن حرفه‌ای</div>
          </div>
          <div className="px-4 py-2.5 rounded-xl bg-white border border-[#EAE4F2]">
            <div className="text-base sm:text-lg font-black text-[#9C7840]">
              <AnimatedCounter value={21} suffix="سالن" />
            </div>
            <div className="text-[11px] text-[#645B75]">نقطه سربه‌سر نمونه</div>
          </div>
        </div>
      </div>

      {/* 2. Three Interactive Revenue Path Cards */}
      <section className="space-y-4">
        <div className="space-y-0.5">
          <h3 className="text-sm sm:text-base font-extrabold text-[#241C33]">
            سه مسیر اصلی مدل درآمدی زیبانو
          </h3>
          <p className="text-xs text-[#645B75]">
            روی هر کارت کلیک کنید تا توضیح کامل، کاربرد و زمان اجرایی شدن آن را ببینید.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {PHASE3_REVENUE_PATHS.map((item) => {
            const Icon = REVENUE_ICONS[item.id];
            const isSelected = item.id === selectedRevenueId;
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setSelectedRevenueId(item.id)}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
                className={`text-right rounded-2xl p-4 sm:p-5 border transition-all flex flex-col justify-between gap-3 cursor-pointer ${
                  isSelected
                    ? 'bg-[#472C70] text-white border-[#472C70] shadow-sm'
                    : 'bg-white text-[#241C33] border-[#EAE4F2] hover:border-[#5A3E8C]/40 hover:bg-[#FAF8FB]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      isSelected
                        ? 'bg-[#E7D8B9] text-[#241C33]'
                        : 'bg-[#F3EEF9] text-[#472C70]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <span
                    className={`text-[11px] font-bold ${
                      isSelected
                        ? 'text-[#E7D8B9]'
                        : item.isPrimaryNow
                        ? 'text-[#472C70]'
                        : 'text-[#8F85A3]'
                    }`}
                  >
                    {item.stageLabel}
                  </span>
                </div>
                <div className="space-y-1">
                  <h4
                    className={`text-sm font-extrabold ${
                      isSelected ? 'text-white' : 'text-[#241C33]'
                    }`}
                  >
                    {item.title}
                  </h4>
                  <p
                    className={`text-xs leading-relaxed ${
                      isSelected ? 'text-[#F3EEF9]/90' : 'text-[#645B75]'
                    }`}
                  >
                    {item.shortDesc}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeRevenue.id}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="rounded-2xl border border-[#D8CCEC] bg-[#F3EEF9]/45 p-5 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs"
          >
            <div className="md:col-span-1 space-y-1">
              <div className="font-bold text-[#472C70]">شرح مسیر</div>
              <p className="text-[#4E4660] leading-relaxed">{activeRevenue.detail}</p>
            </div>
            <div className="space-y-1">
              <div className="font-bold text-[#2E3573]">کاربرد اقتصادی</div>
              <p className="text-[#4E4660] leading-relaxed">{activeRevenue.application}</p>
            </div>
            <div className="space-y-1">
              <div className="font-bold text-[#9C7840]">وضعیت و پیش‌نیاز</div>
              <p className="text-[#4E4660] leading-relaxed">{activeRevenue.prerequisite}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* 3. Subscription Plans Comparison */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div className="space-y-0.5">
            <h3 className="text-sm sm:text-base font-extrabold text-[#241C33]">
              پلن‌های پیشنهادی اشتراک سالن‌ها
            </h3>
            <p className="text-xs text-[#645B75]">
              قیمت‌های اولیه پیشنهادی زیبانو هستند و پس از دریافت بازخورد سالن‌ها قابل اصلاح خواهند بود.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
          {SUBSCRIPTION_PLANS.map((plan) => {
            const isExpanded = expandedPlanId === plan.id;
            return (
              <div
                key={plan.id}
                className={`rounded-2xl border p-5 flex flex-col justify-between transition-all ${
                  plan.highlight
                    ? 'border-[#472C70] bg-gradient-to-b from-[#F3EEF9]/70 to-white shadow-sm'
                    : 'border-[#EAE4F2] bg-white'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-base font-extrabold text-[#241C33]">پلن {plan.name}</h4>
                    {plan.highlight && (
                      <span className="text-[11px] font-bold text-[#9C7840]">مبنای محاسبات</span>
                    )}
                  </div>

                  <div className="text-lg font-black text-[#472C70] tabular-nums">
                    {plan.priceText}
                  </div>
                  <p className="text-xs text-[#4E4660] leading-relaxed">{plan.summary}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#EAE4F2] space-y-2.5">
                  <button
                    type="button"
                    onClick={() => setExpandedPlanId(isExpanded ? '' : plan.id)}
                    aria-expanded={isExpanded}
                    className="w-full flex items-center justify-between text-xs font-bold text-[#472C70] hover:text-[#241C33] cursor-pointer"
                  >
                    <span>جزئیات و فلسفه قیمت‌گذاری</span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.18 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-1 space-y-2 text-xs text-[#4E4660]">
                          <p className="text-[#645B75] leading-relaxed">{plan.purpose}</p>
                          <ul className="space-y-1.5">
                            {plan.details.map((d, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#9C7840] shrink-0 mt-0.5" />
                                <span>{d}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Market Benchmark Table */}
      <section className="space-y-3">
        <div className="space-y-0.5">
          <h3 className="text-sm sm:text-base font-extrabold text-[#241C33]">
            تعرفه سامانه‌های بررسی‌شده در بازار (محدوده مرجع)
          </h3>
          <p className="text-xs text-[#645B75]">
            این قیمت‌ها صرفاً برای شناخت محدوده بازار در زمان بررسی هستند و به معنای هم‌سطح بودن امکانات یا رقیب مستقیم بودن نیستند.
          </p>
        </div>

        <div className="rounded-2xl border border-[#EAE4F2] bg-white overflow-x-auto">
          <table className="w-full text-right text-xs min-w-[460px]">
            <thead className="bg-[#FAF8FB] text-[#4E4660] border-b border-[#EAE4F2]">
              <tr>
                <th className="py-3 px-4 font-bold">نام سامانه</th>
                <th className="py-3 px-4 font-bold">تعرفه مشاهده‌شده</th>
                <th className="py-3 px-4 font-bold w-48">بازه نسبی قیمت</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE4F2]">
              {MARKET_BENCHMARKS.map((row) => {
                const startPct = Math.round((row.minThousand / maxBenchmark) * 100);
                const widthPct = Math.max(
                  6,
                  Math.round(((row.maxThousand - row.minThousand) / maxBenchmark) * 100)
                );
                return (
                  <tr key={row.id} className="hover:bg-[#FAF8FB]/70 transition-colors">
                    <td className="py-3 px-4 font-bold text-[#241C33]">{row.platform}</td>
                    <td className="py-3 px-4 text-[#4E4660] tabular-nums">{row.tariffText}</td>
                    <td className="py-3 px-4">
                      <div className="w-full h-2.5 rounded-full bg-[#F3EEF9] relative overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#5A3E8C]"
                          style={{
                            position: 'absolute',
                            right: `${Math.min(startPct, 92)}%`,
                            width: `${widthPct}%`
                          }}
                        />
                      </div>
                    </td>
                  </tr>
                );
              })}
              <tr className="bg-[#F3EEF9]/65 font-bold">
                <td className="py-3 px-4 text-[#472C70]">پیشنهاد حرفه‌ای زیبانو</td>
                <td className="py-3 px-4 text-[#472C70] tabular-nums">۴۹۹ هزار تومان در ماه</td>
                <td className="py-3 px-4">
                  <div className="w-full h-2.5 rounded-full bg-white relative overflow-hidden border border-[#D8CCEC]">
                    <div
                      className="h-full rounded-full bg-[#C8A262]"
                      style={{ position: 'absolute', right: '16%', width: '8%' }}
                    />
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 5 & 6. AI Quota & Cost Breakdown */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
        {/* Quota Card */}
        <div className="rounded-2xl border border-[#EAE4F2] bg-white p-5 space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-[#F3EEF9] text-[#472C70] flex items-center justify-center shrink-0">
              <Users className="w-4 h-4" />
            </span>
            <div>
              <h3 className="text-sm font-extrabold text-[#241C33]">
                مدل سهمیه‌بندی شبیه‌ساز هوشمند مو
              </h3>
              <p className="text-[11px] text-[#645B75]">
                محاسبه مستقل برای هر مشتری (مصرف یک مشتری سهمیه دیگری را کم نمی‌کند)
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="rounded-xl bg-[#FAF8FB] border border-[#EAE4F2] p-3">
              <div className="text-lg font-black text-[#472C70]">
                <AnimatedCounter value={AI_QUOTA_AND_COST_FACTS.maxCustomersPerSalonMonthly} />
              </div>
              <div className="text-[10px] sm:text-[11px] text-[#645B75] mt-0.5">
                مشتری تحت پوشش / سالن
              </div>
            </div>
            <div className="rounded-xl bg-[#FAF8FB] border border-[#EAE4F2] p-3">
              <div className="text-lg font-black text-[#2E3573]">
                <AnimatedCounter value={AI_QUOTA_AND_COST_FACTS.maxOutputsPerCustomerMonthly} />
              </div>
              <div className="text-[10px] sm:text-[11px] text-[#645B75] mt-0.5">
                خروجی موفق / مشتری
              </div>
            </div>
            <div className="rounded-xl bg-[#F7F1E5] border border-[#E7D8B9] p-3">
              <div className="text-lg font-black text-[#9C7840]">
                <AnimatedCounter value={AI_QUOTA_AND_COST_FACTS.maxOutputsPerSalonMonthly} />
              </div>
              <div className="text-[10px] sm:text-[11px] text-[#6D4E1D] mt-0.5">
                سقف خروجی موفق / ماه
              </div>
            </div>
          </div>

          <div className="space-y-1.5 text-xs text-[#4E4660] leading-relaxed">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#472C70] shrink-0 mt-0.5" />
              <span>کسر سهمیه فقط پس از تولید موفق تصویر انجام می‌شود؛ خطای فنی سهمیه کم نمی‌کند.</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#472C70] shrink-0 mt-0.5" />
              <span>هر مشتری سهمیه باقیمانده خود را می‌بیند و پس از پایان، پیام اطلاع‌رسانی دریافت می‌کند.</span>
            </div>
          </div>
        </div>

        {/* AI Processing Cost Card */}
        <div className="rounded-2xl border border-[#EAE4F2] bg-white p-5 space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-[#EAF0F9] text-[#2E3573] flex items-center justify-center shrink-0">
              <Cpu className="w-4 h-4" />
            </span>
            <div>
              <h3 className="text-sm font-extrabold text-[#241C33]">
                برآورد هزینه پردازش ({AI_QUOTA_AND_COST_FACTS.modelLabel})
              </h3>
              <p className="text-[11px] text-[#645B75]">
                بر بستر {AI_QUOTA_AND_COST_FACTS.providerLabel} · وابسته به ابعاد تصویر ورودی و خروجی
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-[#FAF8FB] border border-[#EAE4F2] p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-[#4E4660]">
              فرض نمونه: ۲ تصویر ورودی ({AI_QUOTA_AND_COST_FACTS.sampleInputDims}) + ۱ تصویر خروجی
            </span>
            <span className="font-black text-[#2E3573] tabular-nums" dir="ltr">
              $0.00162 / req
            </span>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-gradient-to-l from-[#2E3573] to-[#472C70] text-white p-4">
            <div className="space-y-0.5">
              <div className="text-[11px] text-[#E7D8B9]">هزینه نمونه ۴۰ درخواست در ماه</div>
              <div className="text-xs text-white/85">معادل سقف ماهانه یک سالن با استفاده کامل</div>
            </div>
            <div className="text-xl font-black text-[#E7D8B9] tabular-nums" dir="ltr">
              ≈ $<AnimatedCounter value={0.0648} decimals={4} />
            </div>
          </div>

          <p className="text-[11px] text-[#645B75] leading-relaxed flex items-start gap-1.5">
            <Info className="w-3.5 h-3.5 text-[#9C7840] shrink-0 mt-0.5" />
            <span>
              سهمیه رایگان روزانه Cloudflare همیشگی و تضمین‌شده نیست و در صورت عبور، هزینه مصرف مازاد محاسبه می‌شود. این ارقام برآورد نمونه هستند.
            </span>
          </p>
        </div>
      </section>

      {/* 7. 30-Salon Scenario & Break-Even Step-by-Step */}
      <section className="rounded-2xl border border-[#D8CCEC] bg-[#FAF8FB] p-5 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9C7840]">
              <TrendingUp className="w-4 h-4" />
              <span>محاسبه مرحله‌ای امکان‌سنجی اقتصادی (سناریوی فرضی)</span>
            </div>
            <h3 className="text-sm sm:text-base font-extrabold text-[#241C33]">
              سناریوی ۳۰ سالن و نقطه سربه‌سر
            </h3>
          </div>

          <div
            role="tablist"
            aria-label="مراحل محاسبه اقتصادی"
            className="inline-flex items-center p-1 rounded-xl bg-white border border-[#D8CCEC]"
          >
            {(
              [
                { id: 1, label: '۱. اشتراک ۳۰ سالن' },
                { id: 2, label: '۲. ظرفیت کمیسیون آتی' },
                { id: 3, label: '۳. نقطه سربه‌سر' }
              ] as const
            ).map((step) => (
              <button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={calcStep === step.id}
                onClick={() => setCalcStep(step.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  calcStep === step.id
                    ? 'bg-[#472C70] text-white'
                    : 'text-[#645B75] hover:text-[#472C70]'
                }`}
              >
                {step.label}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {calcStep === 1 && (
            <motion.div
              key="step1"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
            >
              <div className="md:col-span-7 space-y-2 text-xs sm:text-sm text-[#4E4660] leading-relaxed">
                <div className="font-bold text-[#241C33]">
                  درآمد قابل اتکای نسخه اولیه (فقط اشتراک ماهانه):
                </div>
                <div className="rounded-xl bg-white border border-[#EAE4F2] p-4 flex flex-wrap items-center gap-2 font-bold text-[#472C70] tabular-nums">
                  <span>۳۰ سالن</span>
                  <span>×</span>
                  <span>۴۹۹٬۰۰۰ تومان</span>
                  <span>=</span>
                  <span className="text-base text-[#241C33]">۱۴٬۹۷۰٬۰۰۰ تومان / ماه</span>
                </div>
                <p className="text-xs text-[#645B75]">
                  چون دریافت آنلاین و سازوکار قطعی وصول کمیسیون هنوز در نسخه اولیه فعال نیست، مبنای قابل اتکای این مثال همان درآمد اشتراک است.
                </p>
              </div>

              <div className="md:col-span-5 rounded-xl bg-white border border-[#EAE4F2] p-4 text-center space-y-1">
                <div className="text-[11px] font-bold text-[#645B75]">درآمد اشتراک ماهانه (فرضی)</div>
                <div className="text-2xl font-black text-[#472C70]">
                  <AnimatedCounter value={14.97} decimals={2} suffix="میلیون تومان" />
                </div>
                <div className="text-[11px] text-[#9C7840]">مبنای قابل اتکا در نسخه اولیه</div>
              </div>
            </motion.div>
          )}

          {calcStep === 2 && (
            <motion.div
              key="step2"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="rounded-xl bg-white border border-[#EAE4F2] p-3.5 space-y-1">
                  <div className="text-[#645B75]">ارزش کل رزروهای نمونه</div>
                  <div className="text-base font-black text-[#241C33] tabular-nums">
                    ۳۰۰ میلیون تومان
                  </div>
                  <div className="text-[11px] text-[#8F85A3]">۳۰ سالن × ۲۰ رزرو × ۵۰۰ هزار ت</div>
                </div>
                <div className="rounded-xl bg-white border border-[#EAE4F2] p-3.5 space-y-1">
                  <div className="text-[#645B75]">کمیسیون فرضی ۵٪ در آینده</div>
                  <div className="text-base font-black text-[#9C7840] tabular-nums">
                    ۱۵ میلیون تومان
                  </div>
                  <div className="text-[11px] text-[#8F85A3]">مشروط به زیرساخت وصول مطمئن</div>
                </div>
                <div className="rounded-xl bg-[#472C70] text-white p-3.5 space-y-1">
                  <div className="text-[#E7D8B9]">مجموع بالقوه (اشتراک + کمیسیون)</div>
                  <div className="text-base font-black text-white tabular-nums">
                    ۲۹٬۹۷۰٬۰۰۰ تومان
                  </div>
                  <div className="text-[11px] text-[#F3EEF9]/80">صرفاً نمایش روش محاسبه</div>
                </div>
              </div>

              {/* Stacked Composition Bar */}
              <div className="space-y-2">
                <div className="w-full h-5 rounded-full overflow-hidden flex border border-[#D8CCEC]">
                  <div
                    className="h-full bg-[#472C70] text-white text-[10px] font-bold flex items-center justify-center tabular-nums"
                    style={{ width: `${subBarRatio}%` }}
                  >
                    اشتراک ({toPersian(subBarRatio)}٪)
                  </div>
                  <div
                    className="h-full bg-[#C8A262] text-[#241C33] text-[10px] font-bold flex items-center justify-center tabular-nums"
                    style={{ width: `${commBarRatio}%` }}
                  >
                    کمیسیون آتی ({toPersian(commBarRatio)}٪)
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {calcStep === 3 && (
            <motion.div
              key="step3"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
            >
              <div className="md:col-span-7 space-y-3 text-xs">
                <div className="flex items-center gap-2 font-bold text-[#241C33]">
                  <Scale className="w-4 h-4 text-[#472C70]" />
                  <span>محاسبه نقطه سربه‌سر بر اساس هزینه ثابت فرضی ماهانه:</span>
                </div>
                <div className="rounded-xl bg-white border border-[#EAE4F2] p-4 flex flex-wrap items-center gap-2 font-bold text-[#472C70] tabular-nums">
                  <span>۱۰٬۰۰۰٬۰۰۰ تومان</span>
                  <span>÷</span>
                  <span>۴۹۹٬۰۰۰ تومان</span>
                  <span>≈</span>
                  <span className="text-base text-[#241C33]">۲۰.۰۴ ≈ ۲۱ سالن</span>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px] font-semibold text-[#4E4660]">
                    <span>۰ سالن</span>
                    <span className="text-[#9C7840]">آستانه پوشش هزینه ثابت: ۲۱ سالن</span>
                    <span>۳۰ سالن</span>
                  </div>
                  <div className="relative h-4 rounded-full bg-[#EAE4F2] overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-l from-[#472C70] to-[#5A3E8C] rounded-full"
                      style={{ width: '70%' }}
                    />
                    <div
                      className="absolute top-0 bottom-0 w-0.5 bg-[#C8A262]"
                      style={{ right: '70%' }}
                    />
                  </div>
                </div>
              </div>

              <div className="md:col-span-5 rounded-xl bg-[#F7F1E5] border border-[#E7D8B9] p-4 text-xs text-[#6D4E1D] leading-relaxed">
                <strong>توضیح مهم:</strong> این عدد یک مثال اولیه است. برای محاسبه نقطه سربه‌سر واقعی باید هزینه‌های متغیر مانند پردازش هوش مصنوعی، پیامک و سایر هزینه‌های عملیاتی نیز لحاظ شوند.
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Explicit Disclaimer */}
      <div className="rounded-xl border border-[#EAE4F2] bg-white px-4 py-3 text-xs text-[#645B75] leading-relaxed flex items-start gap-2">
        <Info className="w-4 h-4 text-[#9C7840] shrink-0 mt-0.5" />
        <span>
          جمع‌بندی: زیبانو با ترکیب درآمد اشتراک، قابلیت‌های اختصاصی و توسعه تدریجی خدمات می‌تواند یک مدل درآمدی قابل توسعه ایجاد کند. قیمت‌های پیشنهادی، تعداد مشتریان، سهمیه شبیه‌ساز و سناریوهای مالی این بخش فرض‌های اولیه طراحی هستند و به‌عنوان درآمد واقعی یا عملکرد قطعی سامانه معرفی نمی‌شوند.
        </span>
      </div>
    </div>
  );
};
