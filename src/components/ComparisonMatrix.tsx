/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { COMPARISON_MATRIX, REGULATORY_CONTOURS, CONCLUSION_FOOTER, CONCLUSION_SUMMARY } from '../data/paradigms';
import { ComparisonRow } from '../types';
import { Search, SlidersHorizontal, Activity, Layers, ArrowDownUp, Check } from 'lucide-react';

export const ComparisonMatrix: React.FC = () => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [selectedRow, setSelectedRow] = React.useState<string | null>(null);
  const [activeTab, setActiveTab] = React.useState<'matrix' | 'loops'>('matrix');

  const filteredMatrix = COMPARISON_MATRIX.filter((row: ComparisonRow) => {
    const term = searchTerm.toLowerCase();
    return (
      row.paradigm.toLowerCase().includes(term) ||
      row.q1.toLowerCase().includes(term) ||
      row.q2.toLowerCase().includes(term) ||
      row.mechanism.toLowerCase().includes(term) ||
      row.status.toLowerCase().includes(term)
    );
  });

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-slate-950 text-slate-100 select-text">
      
      {/* Sub tabs inside comparison section */}
      <div className="flex p-3 bg-slate-900 border-b border-slate-800 gap-2 shrink-0">
        <button
          onClick={() => setActiveTab('matrix')}
          className={`flex-1 py-2 px-3 rounded-xl font-display font-medium text-xs transition-all flex items-center justify-center gap-1.5 ${
            activeTab === 'matrix'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
          }`}
        >
          <Layers size={13} />
          Сводная Таблица
        </button>
        <button
          onClick={() => setActiveTab('loops')}
          className={`flex-1 py-2 px-3 rounded-xl font-display font-medium text-xs transition-all flex items-center justify-center gap-1.5 ${
            activeTab === 'loops'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
          }`}
        >
          <Activity size={13} />
          Регуляторные Контуры
        </button>
      </div>

      {activeTab === 'matrix' ? (
        /* Svodnaya Table (Matrix) view */
        <div className="flex-1 flex flex-col overflow-hidden p-4">
          
          {/* Search bar */}
          <div className="relative mb-3 shrink-0">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={15} />
            <input
              type="text"
              placeholder="Поиск по таблице, качествам..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-sans"
            />
          </div>

          <p className="text-[10px] text-slate-500 mb-3 font-sans italic">
            Нажмите на парадигму для просмотра детального сопоставления.
          </p>

          {/* Table Container */}
          <div className="flex-1 overflow-y-auto space-y-3.5 pr-1">
            {filteredMatrix.length > 0 ? (
              filteredMatrix.map((row: ComparisonRow, idx: number) => {
                const isSelected = selectedRow === row.id;
                
                // Assign gradients and colors based on paradigm ID
                let accentColor = "from-indigo-600 to-blue-500";
                if (row.id === 'moses') accentColor = "from-amber-600 to-yellow-500";
                if (row.id === 'jesus') accentColor = "from-rose-600 to-red-500";
                if (row.id === 'buddha') accentColor = "from-emerald-600 to-teal-500";
                if (row.id === 'marcus') accentColor = "from-slate-600 to-zinc-500";
                if (row.id === 'attraction') accentColor = "from-violet-600 to-fuchsia-500";
                if (row.id === 'simulation') accentColor = "from-cyan-600 to-sky-500";

                return (
                  <motion.div
                    key={row.id}
                    layout
                    onClick={() => setSelectedRow(isSelected ? null : row.id)}
                    className={`border transition-all duration-300 rounded-2xl cursor-pointer overflow-hidden ${
                      isSelected
                        ? 'border-indigo-500 bg-slate-900 shadow-lg'
                        : 'border-slate-800/80 bg-slate-900/40 hover:bg-slate-900/70'
                    }`}
                  >
                    {/* Compact Card Header */}
                    <div className="p-3.5 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className={`w-2 h-7 rounded-full bg-gradient-to-b ${accentColor}`} />
                        <div>
                          <h4 className="font-display font-bold text-sm text-white">{row.paradigm}</h4>
                          <p className="text-[10px] text-slate-400 font-sans mt-0.5 truncate max-w-[240px]">
                            {row.status}
                          </p>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full">
                        #{idx + 1}
                      </span>
                    </div>

                    {/* Expandable detailed content */}
                    <AnimatePresence initial={false}>
                      {isSelected && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="border-t border-slate-800/80 bg-slate-950/60 font-sans"
                        >
                          <div className="p-4 space-y-4 text-xs leading-relaxed">
                            
                            {/* Key qualities */}
                            <div className="grid grid-cols-2 gap-3.5">
                              <div className="bg-slate-900/50 p-2.5 rounded-xl border border-slate-800">
                                <span className="text-[10px] font-mono font-bold text-indigo-400 block mb-1">
                                  Качество 1
                                </span>
                                <p className="text-[11px] text-slate-200 font-medium leading-relaxed">
                                  {row.q1}
                                </p>
                              </div>
                              
                              <div className="bg-slate-900/50 p-2.5 rounded-xl border border-slate-800">
                                <span className="text-[10px] font-mono font-bold text-indigo-400 block mb-1">
                                  Качество 2
                                </span>
                                <p className="text-[11px] text-slate-200 font-medium leading-relaxed">
                                  {row.q2}
                                </p>
                              </div>
                            </div>

                            {/* Mechanism */}
                            <div className="bg-slate-900/30 p-3 rounded-xl border border-slate-800/60">
                              <span className="text-[10px] font-mono font-bold text-slate-400 block mb-1">
                                Онтологический механизм
                              </span>
                              <p className="text-[11px] text-slate-300">
                                {row.mechanism}
                              </p>
                            </div>

                            {/* Optimization status */}
                            <div className="bg-indigo-950/20 p-3 rounded-xl border border-indigo-900/30">
                              <span className="text-[10px] font-mono font-bold text-indigo-400 block mb-1">
                                Итоговый статус
                              </span>
                              <p className="text-[11px] text-indigo-200 font-medium">
                                {row.status}
                              </p>
                            </div>

                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })
            ) : (
              <div className="text-center py-12 text-slate-500 text-xs font-sans">
                Совпадений не найдено.
              </div>
            )}
          </div>

        </div>
      ) : (
        /* Regulatory loops view */
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          
          <div className="text-center space-y-2">
            <h3 className="font-display font-bold text-base text-white">
              Два Регуляторных Контура Бытия
            </h3>
            <p className="text-[11px] text-slate-400 leading-relaxed max-w-sm mx-auto font-sans">
              Оптимальная жизнедеятельность человека обеспечивается одновременным запуском двух дополняющих векторов.
            </p>
          </div>

          {/* Interactive visual layout of the loops */}
          <div className="relative bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl overflow-hidden flex flex-col items-center justify-center">
            {/* Background decoration lines */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-dashed border-indigo-500/20 animate-spin" style={{ animationDuration: '40s' }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border border-dashed border-rose-500/20 animate-spin" style={{ animationDuration: '25s' }} />

            {/* Core Node */}
            <div className="relative z-10 w-20 h-20 rounded-full bg-slate-950 border-2 border-indigo-500 shadow-2xl flex flex-col items-center justify-center text-center p-2 mb-4">
              <span className="text-[10px] font-mono text-indigo-400 font-bold uppercase leading-tight">Синтез</span>
              <span className="text-[11px] font-display font-bold leading-tight">Бытия</span>
              
              {/* Dynamic radiating rings */}
              <div className="absolute inset-0 rounded-full border border-indigo-500 animate-ping opacity-25" />
            </div>

            {/* Loop 1: Vertical */}
            <div className="w-full grid grid-cols-12 gap-3 relative z-10 items-center">
              <div className="col-span-4 text-right pr-2">
                <span className="text-[10px] font-mono font-bold text-amber-400 block">Контур I</span>
                <span className="text-xs font-display font-bold text-white leading-tight">Вертикальный</span>
              </div>
              <div className="col-span-4 h-[2px] bg-gradient-to-r from-amber-500 via-indigo-500 to-rose-500" />
              <div className="col-span-4 text-left pl-2">
                <span className="text-[10px] text-slate-400 font-sans block leading-tight">Отношение к</span>
                <span className="text-xs font-sans font-bold text-indigo-300">Абсолюту / Цели</span>
              </div>
            </div>

            {/* Loop 2: Horizontal */}
            <div className="w-full grid grid-cols-12 gap-3 relative z-10 items-center mt-4">
              <div className="col-span-4 text-right pr-2">
                <span className="text-[10px] font-mono font-bold text-rose-400 block">Контур II</span>
                <span className="text-xs font-display font-bold text-white leading-tight">Горизонтальный</span>
              </div>
              <div className="col-span-4 h-[2px] bg-gradient-to-r from-rose-500 via-indigo-500 to-amber-500" />
              <div className="col-span-4 text-left pl-2">
                <span className="text-[10px] text-slate-400 font-sans block leading-tight">Отношение к</span>
                <span className="text-xs font-sans font-bold text-rose-300">Ближнему / Миру</span>
              </div>
            </div>
          </div>

          {/* Text blocks */}
          <div className="space-y-4 font-sans text-xs">
            {REGULATORY_CONTOURS.map((contour) => (
              <div
                key={contour.num}
                className={`p-4 rounded-2xl border ${
                  contour.num === 1
                    ? 'border-amber-500/20 bg-amber-500/5'
                    : 'border-rose-500/20 bg-rose-500/5'
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className={`w-6 h-6 rounded-lg text-xs font-mono font-bold flex items-center justify-center ${
                    contour.num === 1 ? 'bg-amber-500/10 text-amber-400' : 'bg-rose-500/10 text-rose-400'
                  }`}>
                    {contour.num}
                  </span>
                  <h4 className="font-display font-bold text-sm text-white">
                    {contour.title}
                  </h4>
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed font-sans">
                  {contour.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Conclusion citation footer */}
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-2.5">
            <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest block">
              Итог исследования
            </span>
            <p className="text-xs text-slate-300 leading-relaxed font-sans font-medium">
              {CONCLUSION_FOOTER}
            </p>
          </div>

        </div>
      )}

    </div>
  );
};
