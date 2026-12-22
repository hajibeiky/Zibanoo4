import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  User,
  Target,
  Tv,
  AlertTriangle,
  CheckCircle2,
  MapPin,
  Briefcase,
  Smartphone,
  Cpu,
  Quote
} from 'lucide-react';
import saraPortrait from '../../../assets/images/persona_sara_customer_1797969101327.jpg';
import amirPortrait from '../../../assets/images/persona_amir_customer_1797969101311.jpg';
import maryamPortrait from '../../../assets/images/persona_maryam_owner_1797969101343.jpg';
import { PERSONAS_DATA, PersonaItem } from './phase3Data';

const PERSONA_AVATARS: Record<PersonaItem['id'], string> = {
  sara: saraPortrait,
  amir: amirPortrait,
  maryam: maryamPortrait
};

type PersonaTabId = 'needs' | 'goals' | 'habits' | 'challenges' | 'solution';

const PERSONA_TABS: { id: PersonaTabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'needs', label: 'نیازها و رفتارها', icon: User },
  { id: 'goals', label: 'هدف‌ها', icon: Target },
  { id: 'habits', label: 'عادات محتوا', icon: Tv },
  { id: 'challenges', label: 'چالش‌ها', icon: AlertTriangle },
  { id: 'solution', label: 'راهکار زیبانو', icon: CheckCircle2 }
];

export const Phase3PersonasView: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<PersonaItem['id']>('sara');
  const [activeTab, setActiveTab] = useState<PersonaTabId>('needs');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const activePersona = PERSONAS_DATA.find((p) => p.id === selectedId) || PERSONAS_DATA[0];

  const handleSelectPersona = (id: PersonaItem['id']) => {
    setSelectedId(id);
    setActiveTab('needs');
  };

  return (
    <div className="space-y-6">
      <p className="text-xs sm:text-sm text-[#4E4660] leading-relaxed">
        سه پرسونای اصلی زیبانو نماینده دو سمت بازار (مشتریان زن و مرد، و صاحبان سالن زیبایی) هستند. روی هر کارت کلیک کنید تا جزئیات نیازها، اهداف، عادات مصرف محتوا و راهکار زیبانو را ببینید.
      </p>

      {/* 3 Coordinated Profile Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
        {PERSONAS_DATA.map((persona) => {
          const isSelected = persona.id === selectedId;
          const imgFailed = brokenImages[persona.id];
          return (
            <motion.button
              key={persona.id}
              type="button"
              onClick={() => handleSelectPersona(persona.id)}
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
              style={{
                borderColor: isSelected ? persona.accentHex : '#EAE4F2',
                backgroundColor: isSelected ? persona.softBgHex : '#FFFFFF'
              }}
              className={`text-right rounded-2xl border-2 p-4 transition-all flex flex-col gap-3.5 cursor-pointer ${
                isSelected ? 'shadow-md' : 'hover:shadow-sm'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div className="w-16 h-16 rounded-2xl overflow-hidden border border-[#EAE4F2] bg-[#FAF8FB] shrink-0 flex items-center justify-center">
                  {imgFailed ? (
                    <User className="w-7 h-7" style={{ color: persona.accentHex }} />
                  ) : (
                    <img
                      src={PERSONA_AVATARS[persona.id]}
                      alt={`پرتره ${persona.name}، ${persona.roleTitle}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [persona.id]: true }))
                      }
                      className="w-full h-full object-cover object-top"
                    />
                  )}
                </div>

                <div className="min-w-0 space-y-0.5">
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-extrabold text-[#241C33]">{persona.name}</h3>
                    <span className="text-xs text-[#645B75] tabular-nums">{persona.age}</span>
                  </div>
                  <div className="text-xs font-bold" style={{ color: persona.accentHex }}>
                    {persona.roleTitle}
                  </div>
                  <div className="text-[11px] text-[#645B75] truncate">
                    {persona.job} · {persona.city}
                  </div>
                </div>
              </div>

              <p className="text-xs text-[#4E4660] leading-relaxed line-clamp-2 flex-1">
                «{persona.quoteLine}»
              </p>

              <div
                className="pt-2.5 border-t border-[#241C33]/10 flex items-center justify-between text-[11px] font-bold"
                style={{ color: persona.accentHex }}
              >
                <span>نقش: {persona.userType}</span>
                <span>{isSelected ? 'در حال نمایش' : 'مشاهده جزئیات'}</span>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Interactive Tabbed Persona Detail Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activePersona.id}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="rounded-3xl border bg-white overflow-hidden"
          style={{ borderColor: `${activePersona.accentHex}44` }}
        >
          {/* Persona Header Strip */}
          <div
            className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4 border-b border-[#EAE4F2]"
            style={{ backgroundColor: activePersona.softBgHex }}
          >
            <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-white shadow-sm shrink-0 bg-[#FAF8FB] flex items-center justify-center">
              {brokenImages[activePersona.id] ? (
                <User className="w-8 h-8" style={{ color: activePersona.accentHex }} />
              ) : (
                <img
                  src={PERSONA_AVATARS[activePersona.id]}
                  alt={`تصویر ${activePersona.name}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              )}
            </div>

            <div className="space-y-2 flex-1 min-w-0">
              <div className="flex flex-wrap items-baseline gap-2">
                <h4 className="text-lg font-extrabold text-[#241C33]">
                  {activePersona.name} — {activePersona.roleTitle}
                </h4>
                <span className="text-xs text-[#645B75] tabular-nums">({activePersona.age})</span>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#4E4660]">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" style={{ color: activePersona.accentHex }} />
                  <span>{activePersona.city}</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <Briefcase className="w-3.5 h-3.5" style={{ color: activePersona.accentHex }} />
                  <span>{activePersona.job}</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <Cpu className="w-3.5 h-3.5" style={{ color: activePersona.accentHex }} />
                  <span>آشنایی با فناوری: {activePersona.techLiteracy}</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <Smartphone className="w-3.5 h-3.5" style={{ color: activePersona.accentHex }} />
                  <span>ابزار: {activePersona.channels}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Tabs Navigation */}
          <div className="px-4 sm:px-6 pt-4 border-b border-[#EAE4F2] overflow-x-auto scrollbar-none">
            <div className="flex items-center gap-1 min-w-max pb-3" role="tablist">
              {PERSONA_TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    style={
                      isActive
                        ? { backgroundColor: activePersona.accentHex, color: '#FFFFFF' }
                        : undefined
                    }
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                      isActive ? 'shadow-xs' : 'text-[#645B75] hover:bg-[#FAF8FB] hover:text-[#241C33]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Panel Content */}
          <div className="p-5 sm:p-6 min-h-[140px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activePersona.id}-${activeTab}`}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
              >
                {activeTab === 'needs' && (
                  <div className="space-y-3">
                    <blockquote className="rounded-2xl bg-[#FAF8FB] border border-[#EAE4F2] p-4 flex items-start gap-2.5 text-xs sm:text-sm text-[#241C33] font-medium leading-relaxed">
                      <Quote
                        className="w-4 h-4 shrink-0 mt-1"
                        style={{ color: activePersona.accentHex }}
                      />
                      <span>{activePersona.needsAndBehavior}</span>
                    </blockquote>
                  </div>
                )}

                {activeTab === 'goals' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activePersona.goals.map((g, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl bg-[#FAF8FB] border border-[#EAE4F2] p-3.5 flex items-start gap-2.5 text-xs sm:text-sm text-[#241C33]"
                      >
                        <Target
                          className="w-4 h-4 shrink-0 mt-0.5"
                          style={{ color: activePersona.accentHex }}
                        />
                        <span>{g}</span>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'habits' && (
                  <div className="rounded-2xl bg-[#FAF8FB] border border-[#EAE4F2] p-4 flex items-start gap-3 text-xs sm:text-sm text-[#4E4660] leading-relaxed">
                    <Tv
                      className="w-5 h-5 shrink-0 mt-0.5"
                      style={{ color: activePersona.accentHex }}
                    />
                    <p>{activePersona.contentHabits}</p>
                  </div>
                )}

                {activeTab === 'challenges' && (
                  <div className="space-y-2.5">
                    {activePersona.challenges.map((ch, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl bg-rose-50/70 border border-rose-200/80 p-3.5 flex items-start gap-2.5 text-xs sm:text-sm text-rose-900"
                      >
                        <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                        <span>{ch}</span>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'solution' && (
                  <div
                    className="rounded-2xl p-5 text-white space-y-2"
                    style={{
                      background: `linear-gradient(135deg, ${activePersona.accentHex}, #241C33)`
                    }}
                  >
                    <div className="flex items-center gap-2 text-xs font-bold text-[#E7D8B9]">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>پاسخ مستقیم زیبانو به نیازهای {activePersona.name}</span>
                    </div>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#F3EEF9]">
                      {activePersona.zibanoSolution}
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Closing Visual Summary of the 3 User Groups */}
      <div className="rounded-2xl bg-[#FAF8FB] border border-[#EAE4F2] p-5 space-y-3">
        <h4 className="text-xs sm:text-sm font-extrabold text-[#241C33]">
          جمع‌بندی سه گروه اصلی کاربران زیبانو
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl bg-white border border-[#EAE4F2] p-3.5 space-y-1">
            <div className="font-bold text-[#B76E79]">مشتری زن</div>
            <p className="text-[#4E4660] leading-relaxed">
              به دنبال بررسی نمونه‌کارها، مقایسه خدمات و اطمینان بیشتر پیش از انتخاب است.
            </p>
          </div>
          <div className="rounded-xl bg-white border border-[#EAE4F2] p-3.5 space-y-1">
            <div className="font-bold text-[#2E3573]">مشتری مرد</div>
            <p className="text-[#4E4660] leading-relaxed">
              به دنبال پیدا کردن سریع آرایشگاه، اطلاع از قیمت و رزرو آسان است.
            </p>
          </div>
          <div className="rounded-xl bg-white border border-[#EAE4F2] p-3.5 space-y-1">
            <div className="font-bold text-[#472C70]">مدیر سالن</div>
            <p className="text-[#4E4660] leading-relaxed">
              به دنبال معرفی خدمات، جذب مشتری و مدیریت بهتر رزروهاست.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
