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
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-purple-900/10">
        <div className="text-xs text-slate-600">
          روی هر شاخه یا گره کلیک کنید تا نقش آن در مرزبندی آنلاین و حضوری نمایش داده شود.
        </div>

        <div
          role="tablist"
          aria-label="فیلتر شاخه‌های فرایند"
          className="inline-flex items-center p-1 rounded-xl bg-purple-50 border border-purple-900/10"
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
                    ? 'bg-[#2a0e44] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#2a0e44]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Central Combined Hub + Branching Connectors */}
      <div className="rounded-2xl border border-purple-900/10 bg-[#FAF8F5] p-4 sm:p-6 space-y-5">
        {/* Root Hub Node */}
        <div className="max-w-xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#2a0e44] text-white shadow-sm">
            <GitMerge className="w-4 h-4 text-[#d4af37]" />
            <span className="text-xs sm:text-sm font-bold">
              زیبانو · ایده ترکیبی (Combined Idea)
            </span>
          </div>
          <p className="text-xs text-slate-600 mt-2 leading-relaxed">
            هم‌افزایی هوشمند میان انتخاب شفاف در فضای وب و اجرای تخصصی خدمات زیبایی در دنیای واقعی
          </p>
        </div>

        {/* Animated SVG Branch Connectors (Desktop) */}
        <div className="hidden md:block w-full max-w-2xl mx-auto h-10 -my-1" aria-hidden="true">
          <svg viewBox="0 0 600 48" className="w-full h-full overflow-visible">
            <motion.path
              d="M 300 0 C 300 24, 455 18, 455 46"
              fill="none"
              stroke={branchFilter === 'offline' ? '#e2e8f0' : '#3b185f'}
              strokeWidth="2.5"
              strokeDasharray="5 4"
              initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            />
            <motion.path
              d="M 300 0 C 300 24, 145 18, 145 46"
              fill="none"
              stroke={branchFilter === 'online' ? '#e2e8f0' : '#b58d1e'}
              strokeWidth="2.5"
              strokeDasharray="5 4"
              initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.45, ease: 'easeOut', delay: 0.08 }}
            />
            <circle cx="300" cy="4" r="4.5" fill="#d4af37" />
          </svg>
        </div>

        {/* Two Branch Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Online Branch */}
          <div
            className={`rounded-2xl border p-4 transition-opacity ${
              branchFilter === 'offline'
                ? 'opacity-45 bg-white/60 border-slate-200'
                : 'bg-white border-purple-900/15'
            }`}
          >
            <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-purple-900/10">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-purple-100 text-[#3b185f] flex items-center justify-center">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#2a0e44]">
                    فرایندهای برخط (آنلاین)
                  </h4>
                  <span className="text-[11px] text-slate-500">
                    درون سامانه زیبانو
                  </span>
                </div>
              </div>
              <span className="text-[11px] font-bold text-[#3b185f] tabular-nums">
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
                        ? 'bg-[#2a0e44] text-white border-[#2a0e44] shadow-sm'
                        : 'bg-purple-50/40 text-slate-800 border-purple-900/10 hover:bg-purple-50'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className={`w-5 h-5 rounded-full text-[10px] flex items-center justify-center tabular-nums ${
                          isSelected
                            ? 'bg-[#d4af37] text-[#2a0e44] font-bold'
                            : 'bg-white text-[#3b185f] border border-purple-900/15'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span>{node.label}</span>
                    </span>
                    {isSelected && <Sparkles className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Offline Branch */}
          <div
            className={`rounded-2xl border p-4 transition-opacity ${
              branchFilter === 'online'
                ? 'opacity-45 bg-white/60 border-slate-200'
                : 'bg-white border-amber-900/15'
            }`}
          >
            <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-amber-900/10">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center">
                  <Store className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                    فرایندهای برون‌خط (فیزیکی)
                  </h4>
                  <span className="text-[11px] text-slate-500">
                    در سالن یا محل مشتری
                  </span>
                </div>
              </div>
              <span className="text-[11px] font-bold text-amber-800 tabular-nums">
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
                        ? 'bg-amber-900 text-white border-amber-900 shadow-sm'
                        : 'bg-amber-50/45 text-slate-800 border-amber-900/10 hover:bg-amber-50'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className={`w-5 h-5 rounded-full text-[10px] flex items-center justify-center tabular-nums ${
                          isSelected
                            ? 'bg-[#f4d571] text-amber-950 font-bold'
                            : 'bg-white text-amber-900 border border-amber-900/15'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span>{node.label}</span>
                    </span>
                    {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-[#f4d571] shrink-0" />}
                  </button>
                );
              })}
            </div>

            {/* Boundary Rule Note */}
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-start gap-2 text-[11px] text-slate-600 leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-[#9a7414] shrink-0 mt-0.5" />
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
                ? 'bg-purple-50/80 border-purple-900/15'
                : 'bg-amber-50/80 border-amber-900/15'
            }`}
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-[11px] font-bold">
                <span
                  className={
                    selectedNode.branch === 'online'
                      ? 'text-[#3b185f]'
                      : 'text-amber-900'
                  }
                >
                  {selectedNode.branch === 'online'
                    ? 'لایه برخط (پلتفرم زیبانو)'
                    : 'لایه برون‌خط (اجرای حضوری)'}
                </span>
                <span className="text-slate-400" aria-hidden="true">·</span>
                <span className="text-slate-700">{selectedNode.label}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {selectedNode.detail}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
