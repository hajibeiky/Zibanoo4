import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  Handshake,
  Activity,
  Database,
  Gift,
  HeartHandshake,
  Truck,
  Users,
  Receipt,
  Coins,
  CheckCircle2
} from 'lucide-react';
import { BMC_BLOCKS, BmcBlockItem } from './phase2Data';

const BMC_ICONS: Record<BmcBlockItem['id'], React.ComponentType<{ className?: string }>> = {
  partners: Handshake,
  activities: Activity,
  resources: Database,
  'value-prop': Gift,
  relationships: HeartHandshake,
  channels: Truck,
  segments: Users,
  costs: Receipt,
  revenue: Coins
};

type FocusGroup = 'all' | BmcBlockItem['group'];

export const BusinessModelCanvasView: React.FC = () => {
  const [selectedId, setSelectedId] = useState<BmcBlockItem['id']>('value-prop');
  const [focusGroup, setFocusGroup] = useState<FocusGroup>('all');
  const shouldReduceMotion = useReducedMotion();

  const getBlock = (id: BmcBlockItem['id']) =>
    BMC_BLOCKS.find((b) => b.id === id) || BMC_BLOCKS[0];

  const selectedBlock = getBlock(selectedId);

  const renderBlockCard = (
    id: BmcBlockItem['id'],
    extraClass = '',
    isTall = false
  ) => {
    const block = getBlock(id);
    const Icon = BMC_ICONS[id];
    const isSelected = selectedId === id;
    const isDimmed = focusGroup !== 'all' && block.group !== focusGroup;

    return (
      <button
        key={id}
        type="button"
        onClick={() => setSelectedId(id)}
        className={`text-right rounded-2xl p-3.5 border transition-all flex flex-col justify-between gap-2.5 cursor-pointer ${
          isTall ? 'h-full min-h-[210px]' : 'h-full min-h-[125px]'
        } ${
          isSelected
            ? 'bg-[#472C70] text-white border-[#472C70] shadow-md'
            : id === 'value-prop'
            ? 'bg-gradient-to-b from-[#F3EEF9] to-[#FAF8FB] text-[#241C33] border-[#D8CCEC] hover:border-[#472C70]/50'
            : 'bg-white text-[#241C33] border-[#EAE4F2] hover:bg-[#FAF8FB] hover:border-[#5A3E8C]/40'
        } ${isDimmed && !isSelected ? 'opacity-45' : 'opacity-100'} ${extraClass}`}
      >
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span
              className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                isSelected
                  ? 'bg-[#E7D8B9] text-[#241C33]'
                  : 'bg-[#F3EEF9] text-[#472C70]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
            </span>
            <span
              className={`text-[10px] font-bold tabular-nums ${
                isSelected ? 'text-[#E7D8B9]' : 'text-[#9C7840]'
              }`}
            >
              {block.num}. {block.englishTitle}
            </span>
          </div>

          <h4 className={`text-xs sm:text-sm font-extrabold ${isSelected ? 'text-white' : 'text-[#241C33]'}`}>
            {block.title}
          </h4>

          <ul className="space-y-1.5">
            {block.shortBullets.map((bullet, idx) => (
              <li
                key={idx}
                className={`text-[11px] leading-relaxed flex items-start gap-1.5 ${
                  isSelected ? 'text-[#F3EEF9]/95' : 'text-[#4E4660]'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${
                    isSelected ? 'bg-[#E7D8B9]' : 'bg-[#C8A262]'
                  }`}
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        <div
          className={`text-[10px] font-semibold pt-1 border-t ${
            isSelected
              ? 'text-[#E7D8B9] border-white/15'
              : 'text-[#5A3E8C] border-[#EAE4F2]'
          }`}
        >
          {isSelected ? 'در حال نمایش جزئیات ↓' : 'کلیک برای توضیح تکمیلی'}
        </div>
      </button>
    );
  };

  return (
    <div className="space-y-5">
      {/* Top Focus Filter Bar (No bloated text; clean perspective highlighting) */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EAE4F2]">
        <div className="text-xs text-[#645B75]">
          چیدمان استاندارد ۹ بلوک بوم کسب‌وکار (مطابق الگوی مرجع) — روی هر خانه کلیک کنید:
        </div>

        <div
          role="tablist"
          aria-label="فیلتر تمرکز بلوک‌های بوم"
          className="inline-flex items-center p-1 rounded-xl bg-[#F3EEF9] border border-[#D8CCEC] overflow-x-auto max-w-full"
        >
          {(
            [
              { id: 'all', label: 'همه ۹ بخش' },
              { id: 'frontstage', label: 'مشتری و بازار' },
              { id: 'value', label: 'ارزش پیشنهادی' },
              { id: 'backstage', label: 'زیرساخت و شرکا' },
              { id: 'finance', label: 'مالی و درآمد' }
            ] as const
          ).map((tab) => {
            const active = focusGroup === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFocusGroup(tab.id)}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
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

      {/* Authentic 9-Block BMC Canvas Layout Matching RTL Reference Image */}
      <div className="rounded-2xl border border-[#EAE4F2] bg-[#FAF8FB] p-3 sm:p-4 space-y-3">
        {/* Upper 5 Columns (In RTL grid: Col 1=Segments[Right] -> Col 2=Rel/Channels -> Col 3=ValueProp[Center] -> Col 4=Activities/Resources -> Col 5=Partners[Left]) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3 items-stretch">
          {/* Col 1 (Rightmost in RTL): Customer Segments */}
          <div>{renderBlockCard('segments', '', true)}</div>

          {/* Col 2: Top Customer Relationships + Bottom Channels */}
          <div className="grid grid-rows-2 gap-3">
            {renderBlockCard('relationships')}
            {renderBlockCard('channels')}
          </div>

          {/* Col 3 (Center): Value Proposition */}
          <div>{renderBlockCard('value-prop', '', true)}</div>

          {/* Col 4: Top Key Activities + Bottom Key Resources */}
          <div className="grid grid-rows-2 gap-3">
            {renderBlockCard('activities')}
            {renderBlockCard('resources')}
          </div>

          {/* Col 5 (Leftmost in RTL): Key Partners */}
          <div className="md:col-span-2 lg:col-span-1">
            {renderBlockCard('partners', '', true)}
          </div>
        </div>

        {/* Lower Financial Row: Right = Revenue Streams (under Customer/Value) | Left = Cost Structure (under Infrastructure) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {renderBlockCard('revenue')}
          {renderBlockCard('costs')}
        </div>
      </div>

      {/* Interactive Selected Block Detail Drawer */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedBlock.id}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
          className="rounded-2xl border border-[#D8CCEC] bg-white p-5 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EAE4F2]">
            <div className="space-y-0.5">
              <div className="text-[11px] font-bold text-[#9C7840]">
                بلوک {selectedBlock.num} از ۹ · {selectedBlock.englishTitle}
              </div>
              <h4 className="text-base font-extrabold text-[#241C33]">
                {selectedBlock.title} — {selectedBlock.coreQuestion}
              </h4>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#472C70]">
              <CheckCircle2 className="w-4 h-4 text-[#C8A262]" />
              <span>مطابق بوم فاز دوم</span>
            </span>
          </div>

          <p className="text-xs sm:text-sm text-[#4E4660] leading-relaxed">
            {selectedBlock.detailSummary}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
