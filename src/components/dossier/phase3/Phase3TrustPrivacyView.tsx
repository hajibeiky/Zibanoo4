import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  Handshake,
  ReceiptText,
  ShieldCheck,
  CheckCircle2,
  Eye,
  Lock,
  Info
} from 'lucide-react';
import { TRUST_PILLARS, TrustPillarItem } from './phase3Data';

const PILLAR_ICONS: Record<TrustPillarItem['id'], React.ComponentType<{ className?: string }>> = {
  trust: Handshake,
  transparency: ReceiptText,
  privacy: ShieldCheck
};

export const Phase3TrustPrivacyView: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<TrustPillarItem['id']>('trust');

  const activePillar = TRUST_PILLARS.find((p) => p.id === selectedId) || TRUST_PILLARS[0];
  const ActiveIcon = PILLAR_ICONS[activePillar.id];

  return (
    <div className="space-y-6">
      <p className="text-xs sm:text-sm text-[#4E4660] leading-relaxed">
        اعتماد کاربران یکی از عوامل کلیدی موفقیت زیبانو است. روی هر محور کلیک کنید تا قواعد فعلی، تفکیک شفاف امکانات نسخه اولیه از برنامه آینده و نکات حریم خصوصی را ببینید.
      </p>

      {/* 3 Interactive Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
        {TRUST_PILLARS.map((pillar) => {
          const Icon = PILLAR_ICONS[pillar.id];
          const isSelected = pillar.id === selectedId;
          return (
            <motion.button
              key={pillar.id}
              type="button"
              onClick={() => setSelectedId(pillar.id)}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
              style={{
                borderColor: isSelected ? pillar.accentHex : '#EAE4F2',
                backgroundColor: isSelected ? pillar.softBgHex : '#FFFFFF'
              }}
              className={`text-right rounded-2xl border-2 p-5 transition-all flex flex-col justify-between gap-3 cursor-pointer ${
                isSelected ? 'shadow-sm' : 'hover:bg-[#FAF8FB]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="w-11 h-11 rounded-2xl flex items-center justify-center text-white shrink-0"
                  style={{ backgroundColor: pillar.accentHex }}
                >
                  <Icon className="w-5 h-5" />
                </span>
                <span className="text-[11px] font-bold" style={{ color: pillar.accentHex }}>
                  {isSelected ? 'انتخاب‌شده' : 'مشاهده جزئیات'}
                </span>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-extrabold text-[#241C33] leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-xs text-[#645B75] leading-relaxed">{pillar.shortDesc}</p>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Synchronized Detail Surface */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activePillar.id}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -5 }}
          transition={{ duration: 0.18 }}
          className="rounded-3xl border bg-white p-5 sm:p-6 space-y-5"
          style={{ borderColor: `${activePillar.accentHex}44` }}
        >
          <div className="flex items-center gap-3 pb-4 border-b border-[#EAE4F2]">
            <span
              className="w-11 h-11 rounded-2xl flex items-center justify-center text-white shrink-0"
              style={{ backgroundColor: activePillar.accentHex }}
            >
              <ActiveIcon className="w-5 h-5" />
            </span>
            <div>
              <h4 className="text-base font-extrabold text-[#241C33]">{activePillar.title}</h4>
              <p className="text-xs text-[#645B75] mt-0.5">{activePillar.summary}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activePillar.groups.map((grp, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-[#FAF8FB] border border-[#EAE4F2] p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#EAE4F2]">
                  <span className="text-xs sm:text-sm font-extrabold text-[#241C33]">
                    {grp.heading}
                  </span>
                  {grp.badge && (
                    <span
                      className="text-[11px] font-bold"
                      style={{ color: activePillar.accentHex }}
                    >
                      {grp.badge}
                    </span>
                  )}
                </div>

                <ul className="space-y-2">
                  {grp.points.map((pt, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs text-[#4E4660] leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-3.5 h-3.5 shrink-0 mt-0.5"
                        style={{ color: activePillar.accentHex }}
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {activePillar.note && (
            <div className="rounded-xl bg-[#F7F1E5] border border-[#E7D8B9] p-3.5 text-xs text-[#6D4E1D] leading-relaxed flex items-start gap-2">
              <Info className="w-4 h-4 text-[#9C7840] shrink-0 mt-0.5" />
              <span>{activePillar.note}</span>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Visual Closing Triad: شفافیت · اعتماد · حفاظت از اطلاعات */}
      <div className="rounded-3xl bg-gradient-to-l from-[#472C70] via-[#5A3E8C] to-[#2E3573] text-white p-5 sm:p-6 space-y-4">
        <div className="text-center space-y-1">
          <div className="text-xs font-bold text-[#E7D8B9]">جمع‌بندی اصول حاکمیت داده زیبانو</div>
          <p className="text-xs text-[#F3EEF9]/85">
            انتخاب مطمئن مشتری و مدیریت منظم سالن بر سه اصل استوار است:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
          <div className="rounded-2xl bg-white/10 border border-white/15 p-4 space-y-1.5">
            <Eye className="w-5 h-5 text-[#E7D8B9] mx-auto" />
            <div className="text-sm font-extrabold">شفافیت</div>
            <p className="text-[11px] text-[#F3EEF9]/85">
              اطلاعات روشن، قیمت مشخص و اعلام صریح پرداخت در محل
            </p>
          </div>
          <div className="rounded-2xl bg-white/10 border border-white/15 p-4 space-y-1.5">
            <Handshake className="w-5 h-5 text-[#E7D8B9] mx-auto" />
            <div className="text-sm font-extrabold">اعتماد</div>
            <p className="text-[11px] text-[#F3EEF9]/85">
              کد رهگیری، پنل اختصاصی و نمایش محدودیت واقعی ابزارها
            </p>
          </div>
          <div className="rounded-2xl bg-white/10 border border-white/15 p-4 space-y-1.5">
            <Lock className="w-5 h-5 text-[#E7D8B9] mx-auto" />
            <div className="text-sm font-extrabold">حفاظت از اطلاعات</div>
            <p className="text-[11px] text-[#F3EEF9]/85">
              محدودسازی دسترسی، حفظ حریم تصاویر و کلیدهای امن سمت سرور
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
