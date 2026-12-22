import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  Monitor,
  Smartphone,
  Instagram,
  MessageCircle,
  MessageSquareText,
  Target,
  Users,
  Sparkles,
  Share2,
  ArrowLeftRight
} from 'lucide-react';
import { DIGITAL_CHANNELS, DigitalChannelNode } from './phase3Data';

const CHANNEL_ICONS: Record<DigitalChannelNode['id'], React.ComponentType<{ className?: string }>> = {
  desktop: Monitor,
  mobile: Smartphone,
  instagram: Instagram,
  messengers: MessageCircle,
  sms: MessageSquareText
};

// Positions on 680x440 radial SVG canvas for clean zero-overlap spacing
const NODE_COORDS: Record<DigitalChannelNode['id'], { x: number; y: number; pctLeft: string; pctTop: string }> = {
  desktop: { x: 145, y: 105, pctLeft: '21%', pctTop: '24%' },
  mobile: { x: 535, y: 105, pctLeft: '79%', pctTop: '24%' },
  instagram: { x: 105, y: 275, pctLeft: '15%', pctTop: '62%' },
  messengers: { x: 575, y: 275, pctLeft: '85%', pctTop: '62%' },
  sms: { x: 340, y: 382, pctLeft: '50%', pctTop: '87%' }
};

export const Phase3DigitalPresenceView: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<DigitalChannelNode['id']>('desktop');

  const activeChannel =
    DIGITAL_CHANNELS.find((c) => c.id === selectedId) || DIGITAL_CHANNELS[0];
  const ActiveIcon = CHANNEL_ICONS[activeChannel.id];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs sm:text-sm text-[#4E4660] max-w-2xl leading-relaxed">
          زیبانو بر پایه رفتار مخاطب هدف، حضوری چندکاناله با نقش‌های مکمل طراحی کرده است. روی هر شاخه کلیک کنید تا نقش، مخاطب و مزیت آن کانال نمایش داده شود.
        </p>
      </div>

      {/* DESKTOP & TABLET: True Radial Connected Hub Diagram */}
      <div className="hidden md:block relative w-full max-w-3xl mx-auto rounded-3xl border border-[#EAE4F2] bg-gradient-to-b from-[#FAF8FB] via-white to-[#F3EEF9]/40 overflow-hidden">
        <div className="relative w-full aspect-[680/440]">
          {/* SVG Connecting Branches */}
          <svg
            viewBox="0 0 680 440"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            {/* Subtle orbital guide rings */}
            <circle
              cx="340"
              cy="220"
              r="142"
              fill="none"
              stroke="#EAE4F2"
              strokeWidth="1.2"
              strokeDasharray="4 6"
            />
            <circle
              cx="340"
              cy="220"
              r="210"
              fill="none"
              stroke="#F3EEF9"
              strokeWidth="1.2"
            />

            {/* Curves from center hub (340, 220) to each node */}
            {DIGITAL_CHANNELS.map((ch) => {
              const target = NODE_COORDS[ch.id];
              const isSelected = ch.id === selectedId;
              const midX = (340 + target.x) / 2;
              const midY = (220 + target.y) / 2 - (ch.id === 'sms' ? 0 : 18);
              const d = `M 340 220 Q ${midX} ${midY} ${target.x} ${target.y}`;
              return (
                <g key={ch.id}>
                  <path
                    d={d}
                    fill="none"
                    stroke={isSelected ? ch.accentHex : '#D8CCEC'}
                    strokeWidth={isSelected ? 3.5 : 1.75}
                    strokeDasharray={isSelected ? undefined : '5 5'}
                    opacity={isSelected ? 0.95 : 0.75}
                  />
                  {isSelected && !shouldReduceMotion && (
                    <circle r="4.5" fill={ch.accentHex}>
                      <animateMotion dur="2s" repeatCount="indefinite" path={d} />
                    </circle>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Center Core Node: ZIBANO Digital Presence */}
          <div
            className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center text-center w-36 h-36 rounded-full bg-gradient-to-br from-[#472C70] via-[#5A3E8C] to-[#2E3573] text-white shadow-lg border-4 border-white"
            style={{ left: '50%', top: '50%' }}
          >
            <Share2 className="w-5 h-5 text-[#E7D8B9] mb-1" />
            <span className="text-sm font-black tracking-tight">زیبانو</span>
            <span className="text-[10px] text-[#F3EEF9]/90 mt-0.5 leading-snug px-3">
              حضور دیجیتال یکپارچه
            </span>
          </div>

          {/* 5 Interactive Orbital Channel Nodes */}
          {DIGITAL_CHANNELS.map((ch) => {
            const Icon = CHANNEL_ICONS[ch.id];
            const pos = NODE_COORDS[ch.id];
            const isSelected = ch.id === selectedId;
            return (
              <motion.button
                key={ch.id}
                type="button"
                onClick={() => setSelectedId(ch.id)}
                whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                style={{
                  left: pos.pctLeft,
                  top: pos.pctTop,
                  borderColor: isSelected ? ch.accentHex : '#EAE4F2',
                  backgroundColor: isSelected ? ch.softBgHex : '#FFFFFF'
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 w-[166px] rounded-2xl border-2 p-3 text-right flex items-center gap-2.5 shadow-sm transition-shadow cursor-pointer"
              >
                <span
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-white"
                  style={{ backgroundColor: ch.accentHex }}
                >
                  <Icon className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-extrabold text-[#241C33] truncate">{ch.title}</div>
                  <div className="text-[10px] text-[#645B75] truncate">{ch.behaviorTag}</div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* MOBILE: Clean Center Hub + Non-overlapping Connected Branches */}
      <div className="md:hidden space-y-3">
        <div className="rounded-2xl bg-gradient-to-l from-[#472C70] to-[#2E3573] text-white p-4 text-center space-y-1">
          <div className="inline-flex items-center justify-center gap-1.5 text-sm font-black">
            <Share2 className="w-4 h-4 text-[#E7D8B9]" />
            <span>حضور دیجیتال زیبانو</span>
          </div>
          <p className="text-[11px] text-[#F3EEF9]/85">
            انتخاب هر کانال برای مشاهده نقش آن در اکوسیستم
          </p>
        </div>

        <div className="grid grid-cols-1 gap-2">
          {DIGITAL_CHANNELS.map((ch) => {
            const Icon = CHANNEL_ICONS[ch.id];
            const isSelected = ch.id === selectedId;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => setSelectedId(ch.id)}
                style={{
                  borderColor: isSelected ? ch.accentHex : '#EAE4F2',
                  backgroundColor: isSelected ? ch.softBgHex : '#FFFFFF'
                }}
                className="w-full rounded-2xl border p-3.5 text-right flex items-center justify-between gap-3 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-white"
                    style={{ backgroundColor: ch.accentHex }}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-[#241C33]">{ch.title}</div>
                    <div className="text-[11px] text-[#645B75] truncate">{ch.roleTitle}</div>
                  </div>
                </div>
                <span className="text-[11px] font-bold shrink-0" style={{ color: ch.accentHex }}>
                  {isSelected ? 'فعال' : 'مشاهده'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Synchronized Detail Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeChannel.id}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="rounded-2xl border bg-white p-5 sm:p-6 space-y-4"
          style={{ borderColor: `${activeChannel.accentHex}44` }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EAE4F2]">
            <div className="flex items-center gap-3">
              <span
                className="w-11 h-11 rounded-2xl flex items-center justify-center text-white shrink-0"
                style={{ backgroundColor: activeChannel.accentHex }}
              >
                <ActiveIcon className="w-5 h-5" />
              </span>
              <div>
                <h4 className="text-base font-extrabold text-[#241C33]">
                  {activeChannel.title} — {activeChannel.roleTitle}
                </h4>
                <div className="text-xs text-[#645B75]">{activeChannel.behaviorTag}</div>
              </div>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#4E4660] leading-relaxed">
            {activeChannel.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div className="rounded-xl bg-[#FAF8FB] border border-[#EAE4F2] p-3.5 space-y-1">
              <div className="font-bold text-[#241C33] flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5 text-[#472C70]" />
                <span>کاربرد اصلی</span>
              </div>
              <p className="text-[#4E4660] leading-relaxed">{activeChannel.usage}</p>
            </div>
            <div className="rounded-xl bg-[#FAF8FB] border border-[#EAE4F2] p-3.5 space-y-1">
              <div className="font-bold text-[#241C33] flex items-center gap-1.5">
                <ArrowLeftRight className="w-3.5 h-3.5 text-[#2E3573]" />
                <span>نقش در ارتباط</span>
              </div>
              <p className="text-[#4E4660] leading-relaxed">{activeChannel.relationshipRole}</p>
            </div>
            <div className="rounded-xl bg-[#FAF8FB] border border-[#EAE4F2] p-3.5 space-y-1">
              <div className="font-bold text-[#241C33] flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#B76E79]" />
                <span>مخاطبان اصلی</span>
              </div>
              <p className="text-[#4E4660] leading-relaxed">{activeChannel.audience}</p>
            </div>
            <div className="rounded-xl bg-[#F7F1E5]/70 border border-[#E7D8B9] p-3.5 space-y-1">
              <div className="font-bold text-[#6D4E1D] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#9C7840]" />
                <span>مزیت برای زیبانو</span>
              </div>
              <p className="text-[#6D4E1D] leading-relaxed">{activeChannel.advantage}</p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Design Rationale Summary */}
      <div className="rounded-2xl bg-[#F3EEF9]/65 border border-[#D8CCEC] p-4 text-xs text-[#472C70] leading-relaxed">
        <strong>منطق طراحی چندکاناله:</strong> هر کانال با یک نقش رفتاری مشخص تعریف شده است — دسکتاپ برای تصمیم عمیق، موبایل برای اقدام سریع، اینستاگرام برای کشف، پیام‌رسان‌ها برای گفت‌وگو و پیامک برای اطلاع‌رسانی مطمئن. این تفکیک از تمرکز بر یک کانال جلوگیری می‌کند.
      </div>
    </div>
  );
};
