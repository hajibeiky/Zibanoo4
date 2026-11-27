import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  GitMerge,
  Globe,
  Store,
  ShieldCheck,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import {
  ONLINE_PROCESS_NODES,
  OFFLINE_PROCESS_NODES,
  ProcessNode
} from './dossierData';

type BranchFilter = 'all' | 'online' | 'offline';

export const IdeaClassificationFlow: React.FC = () => {
  const [branchFilter, setBranchFilter] = useState<BranchFilter>('all');
  const [selectedNodeId, setSelectedNodeId] = useState<string>(ONLINE_PROCESS_NODES[0].id);
  const shouldReduceMotion = useReducedMotion();

  const allNodes: Array<ProcessNode & { branch: 'online' | 'offline' }> = [
    ...ONLINE_PROCESS_NODES.map((n) => ({ ...n, branch: 'online' as const })),
    ...OFFLINE_PROCESS_NODES.map((n) => ({ ...n, branch: 'offline' as const }))
  ];

  const selectedNode =
    allNodes.find((n) => n.id === selectedNodeId) || allNodes[0];

  const handleFilterChange = (next: BranchFilter) => {
    setBranchFilter(next);
    if (next === 'online' && selectedNode.branch !== 'online') {
      setSelectedNodeId(ONLINE_PROCESS_NODES[0].id);
    } else if (next === 'offline' && selectedNode.branch !== 'offline') {
      setSelectedNodeId(OFFLINE_PROCESS_NODES[0].id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Filter Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EAE4F2]">
        <div className="text-xs text-[#645B75]">
          روی هر شاخه یا گره کلیک کنید تا نقش آن در مرزبندی آنلاین و حضوری نمایش داده شود.
        </div>

        <div
          role="tablist"
          aria-label="فیلتر شاخه‌های فرایند"
          className="inline-flex items-center p-1 rounded-xl bg-[#F3EEF9] border border-[#D8CCEC]"
        >
          {(
            [
              { id: 'all', label: 'نمای کامل ترکیبی' },
              { id: 'online', label: 'فقط برخط (۶)' },
              { id: 'offline', label: 'فقط برون‌خط (۴)' }
            ] as const
          ).map((tab) => {
            const active = branchFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleFilterChange(tab.id)}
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

      {/* Central Combined Hub + Branching Connectors */}
      <div className="rounded-2xl border border-[#EAE4F2] bg-[#FAF8FB] p-4 sm:p-6 space-y-5">
        {/* Root Hub Node */}
        <div className="max-w-xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-gradient-to-l from-[#472C70] to-[#2E3573] text-white shadow-sm">
            <GitMerge className="w-4 h-4 text-[#E7D8B9]" />
            <span className="text-xs sm:text-sm font-bold">
              زیبانو · ایده ترکیبی (Combined Idea)
            </span>
          </div>
          <p className="text-xs text-[#645B75] mt-2 leading-relaxed">
            هم‌افزایی هوشمند میان انتخاب شفاف در فضای وب و اجرای تخصصی خدمات زیبایی در دنیای واقعی
          </p>
        </div>

        {/* Animated SVG Branch Connectors (Desktop) */}
        <div className="hidden md:block w-full max-w-2xl mx-auto h-10 -my-1" aria-hidden="true">
          <svg viewBox="0 0 600 48" className="w-full h-full overflow-visible">
            <motion.path
              d="M 300 0 C 300 24, 455 18, 455 46"
              fill="none"
              stroke={branchFilter === 'offline' ? '#E5DFF0' : '#5A3E8C'}
              strokeWidth="2.5"
              strokeDasharray="5 4"
              initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            />
            <motion.path
              d="M 300 0 C 300 24, 145 18, 145 46"
              fill="none"
              stroke={branchFilter === 'online' ? '#E5DFF0' : '#C8A262'}
              strokeWidth="2.5"
              strokeDasharray="5 4"
              initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.45, ease: 'easeOut', delay: 0.08 }}
            />
            <circle cx="300" cy="4" r="4.5" fill="#C8A262" />
          </svg>
        </div>

        {/* Two Branch Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Online Branch */}
          <div
            className={`rounded-2xl border p-4 transition-opacity ${
              branchFilter === 'offline'
                ? 'opacity-45 bg-white/60 border-[#EAE4F2]'
                : 'bg-white border-[#D8CCEC]'
            }`}
          >
            <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#EAE4F2]">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#F3EEF9] text-[#472C70] flex items-center justify-center">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#241C33]">
                    فرایندهای برخط (آنلاین)
                  </h4>
                  <span className="text-[11px] text-[#645B75]">
                    درون سامانه زیبانو
                  </span>
                </div>
              </div>
              <span className="text-[11px] font-bold text-[#472C70] tabular-nums">
                ۶ گام
              </span>
            </div>

            <div className="space-y-2">
              {ONLINE_PROCESS_NODES.map((node, idx) => {
                const isSelected = selectedNodeId === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`w-full text-right px-3 py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-between gap-2 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#472C70] text-white border-[#472C70] shadow-sm'
                        : 'bg-[#FAF8FB] text-[#241C33] border-[#EAE4F2] hover:bg-[#F3EEF9]'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className={`w-5 h-5 rounded-full text-[10px] flex items-center justify-center tabular-nums ${
                          isSelected
                            ? 'bg-[#E7D8B9] text-[#241C33] font-bold'
                            : 'bg-white text-[#472C70] border border-[#D8CCEC]'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span>{node.label}</span>
                    </span>
                    {isSelected && <Sparkles className="w-3.5 h-3.5 text-[#E7D8B9] shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Offline Branch */}
          <div
            className={`rounded-2xl border p-4 transition-opacity ${
              branchFilter === 'online'
                ? 'opacity-45 bg-white/60 border-[#EAE4F2]'
                : 'bg-white border-[#E7D8B9]'
            }`}
          >
            <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#F2E9D6]">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#F7F1E5] text-[#8C6A36] flex items-center justify-center">
                  <Store className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#241C33]">
                    فرایندهای برون‌خط (فیزیکی)
                  </h4>
                  <span className="text-[11px] text-[#645B75]">
                    در سالن یا محل مشتری
                  </span>
                </div>
              </div>
              <span className="text-[11px] font-bold text-[#8C6A36] tabular-nums">
                ۴ گام
              </span>
            </div>

            <div className="space-y-2">
              {OFFLINE_PROCESS_NODES.map((node, idx) => {
                const isSelected = selectedNodeId === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`w-full text-right px-3 py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-between gap-2 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#2E3573] text-white border-[#2E3573] shadow-sm'
                        : 'bg-[#FAF8FB] text-[#241C33] border-[#EAE4F2] hover:bg-[#F7F1E5]/70'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className={`w-5 h-5 rounded-full text-[10px] flex items-center justify-center tabular-nums ${
                          isSelected
                            ? 'bg-[#E7D8B9] text-[#241C33] font-bold'
                            : 'bg-white text-[#8C6A36] border border-[#E7D8B9]'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span>{node.label}</span>
                    </span>
                    {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-[#E7D8B9] shrink-0" />}
                  </button>
                );
              })}
            </div>

            {/* Boundary Rule Note */}
            <div className="mt-4 pt-3 border-t border-[#EAE4F2] flex items-start gap-2 text-[11px] text-[#645B75] leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-[#9C7840] shrink-0 mt-0.5" />
              <span>
                <strong>مرز روشن:</strong> فناوری در زیبانو جایگزین مهارت دست آرایشگر نمی‌شود؛ بلکه مسیر رسیدن به آرایشگر مطمئن را شفاف و کوتاه می‌کند.
              </span>
            </div>
          </div>
        </div>

        {/* Selected Node Live Inspector */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedNode.id}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className={`rounded-xl p-4 border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
              selectedNode.branch === 'online'
                ? 'bg-[#F3EEF9] border-[#D8CCEC]'
                : 'bg-[#F7F1E5] border-[#E7D8B9]'
            }`}
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-[11px] font-bold">
                <span
                  className={
                    selectedNode.branch === 'online'
                      ? 'text-[#472C70]'
                      : 'text-[#8C6A36]'
                  }
                >
                  {selectedNode.branch === 'online'
                    ? 'لایه برخط (پلتفرم زیبانو)'
                    : 'لایه برون‌خط (اجرای حضوری)'}
                </span>
                <span className="text-[#8E84A1]" aria-hidden="true">·</span>
                <span className="text-[#241C33]">{selectedNode.label}</span>
              </div>
              <p className="text-xs sm:text-sm text-[#4E4660] leading-relaxed">
                {selectedNode.detail}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
