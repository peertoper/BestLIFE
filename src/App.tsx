/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MobileFrame } from './components/MobileFrame';
import { ParadigmCard } from './components/ParadigmCard';
import { AlignmentTest } from './components/AlignmentTest';
import { ComparisonMatrix } from './components/ComparisonMatrix';
import { ReferencesList } from './components/ReferencesList';
import { DynamicIcon } from './components/DynamicIcon';
import { 
  APP_TITLE, 
  APP_SUBTITLE, 
  INTRO_TITLE, 
  INTRO_TEXT, 
  PARADIGMS 
} from './data/paradigms';
import { AlignmentState } from './types';
import { BookOpen, Layers, Award, Library, Info, ChevronRight, Compass } from 'lucide-react';

export default function App() {
  const [isOnboarded, setIsOnboarded] = useState<boolean>(() => {
    const saved = localStorage.getItem('existential_onboarded');
    return saved ? JSON.parse(saved) : false;
  });

  const [activeTab, setActiveTab] = useState<'paradigms' | 'matrix' | 'test' | 'sources'>('paradigms');
  const [activeParadigmId, setActiveParadigmId] = useState<string>('moses');

  // Load scores from localStorage or set initial 5/10 values
  const [scores, setScores] = useState<AlignmentState>(() => {
    const saved = localStorage.getItem('existential_scores');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // Fallback below
      }
    }
    const initialScores: AlignmentState = {};
    PARADIGMS.forEach(p => {
      initialScores[p.id] = { q1: 5, q2: 5 };
    });
    return initialScores;
  });

  // Save onboarded state
  useEffect(() => {
    localStorage.setItem('existential_onboarded', JSON.stringify(isOnboarded));
  }, [isOnboarded]);

  // Save scores state
  useEffect(() => {
    localStorage.setItem('existential_scores', JSON.stringify(scores));
  }, [scores]);

  const activeParadigm = PARADIGMS.find(p => p.id === activeParadigmId) || PARADIGMS[0];

  const handleScoreChange = (paradigmId: string, qualityKey: 'q1' | 'q2', val: number) => {
    setScores(prev => ({
      ...prev,
      [paradigmId]: {
        ...prev[paradigmId],
        [qualityKey]: val
      }
    }));
  };

  const handleViewParadigm = (id: string) => {
    setActiveParadigmId(id);
    setActiveTab('paradigms');
  };

  return (
    <MobileFrame>
      <AnimatePresence mode="wait">
        {!isOnboarded ? (
          /* Splash/Onboarding Screen */
          <motion.div
            key="splash"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex flex-col bg-slate-950 text-white p-6 overflow-y-auto select-text font-sans"
          >
            {/* Header logo / orb decoration */}
            <div className="flex-1 flex flex-col items-center justify-center py-8 text-center space-y-6">
              
              <div className="relative w-28 h-28 flex items-center justify-center">
                <div className="absolute inset-0 bg-indigo-500/10 rounded-full blur-2xl animate-pulse" />
                {/* Visual sacred geometry / modern cybernetic logo element */}
                <div className="w-16 h-16 rounded-3xl bg-indigo-600 shadow-xl shadow-indigo-900/40 flex items-center justify-center relative border border-indigo-400/30">
                  <Compass className="text-white animate-spin" size={32} style={{ animationDuration: '60s' }} />
                  <div className="absolute inset-0.5 rounded-3xl border border-dashed border-indigo-400/20" />
                </div>
              </div>

              <div className="space-y-2">
                <h1 className="font-display font-bold text-2xl tracking-tight leading-tight text-white px-2">
                  {APP_TITLE}
                </h1>
                <p className="text-[11px] text-indigo-300 font-mono font-medium max-w-sm mx-auto uppercase tracking-wider leading-relaxed px-4">
                  {APP_SUBTITLE}
                </p>
              </div>

              {/* Exact unedited introduction text */}
              <div className="bg-slate-900/60 border border-slate-900/80 p-5 rounded-3xl max-w-md text-left space-y-3.5">
                <h3 className="font-display font-bold text-[13px] text-indigo-400 uppercase tracking-widest">
                  {INTRO_TITLE}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed font-sans font-normal">
                  {INTRO_TEXT}
                </p>
              </div>

            </div>

            {/* Start Button */}
            <div className="pt-2 pb-4 shrink-0">
              <button
                onClick={() => setIsOnboarded(true)}
                className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 font-display font-bold text-sm text-white shadow-xl shadow-indigo-950/50 transition-all flex items-center justify-center gap-1.5"
              >
                Начать исследование <ChevronRight size={16} />
              </button>
              <p className="text-[9px] text-slate-500 text-center mt-3 font-sans">
                Интерактивное мобильное издание. Полный текст сохранен в исходном виде.
              </p>
            </div>
          </motion.div>
        ) : (
          /* Main Dashboard App Layout */
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute inset-0 flex flex-col bg-slate-950 text-white"
          >
            {/* Dynamic Content Frame based on active tab */}
            <div className="flex-1 flex flex-col overflow-hidden">
              
              {activeTab === 'paradigms' && (
                <div className="flex-1 flex flex-col overflow-hidden">
                  
                  {/* Paradigm Horizontal Navigation Selector Bar */}
                  <div className="flex gap-2 overflow-x-auto px-4 py-3 bg-slate-900 border-b border-slate-850 shrink-0 scrollbar-none">
                    {PARADIGMS.map((p) => {
                      const isActive = p.id === activeParadigmId;
                      return (
                        <button
                          key={p.id}
                          onClick={() => setActiveParadigmId(p.id)}
                          className={`whitespace-nowrap px-3.5 py-2 rounded-full text-xs font-display font-medium transition-all ${
                            isActive
                              ? `bg-white text-slate-950 font-bold shadow-md`
                              : 'bg-slate-950 text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          {p.title}
                        </button>
                      );
                    })}
                  </div>

                  {/* Individual paradigm detail */}
                  <ParadigmCard
                    key={activeParadigm.id}
                    paradigm={activeParadigm}
                    scores={scores[activeParadigm.id] || { q1: 5, q2: 5 }}
                    onScoreChange={(key, val) => handleScoreChange(activeParadigm.id, key, val)}
                  />

                </div>
              )}

              {activeTab === 'matrix' && <ComparisonMatrix />}

              {activeTab === 'test' && (
                <AlignmentTest
                  scores={scores}
                  setScores={setScores}
                  onViewParadigm={handleViewParadigm}
                />
              )}

              {activeTab === 'sources' && <ReferencesList />}

            </div>

            {/* Bottom Nav Bar */}
            <div className="bg-slate-900 border-t border-slate-850 px-4 py-2 shrink-0 z-40">
              <nav className="flex justify-between items-center max-w-sm mx-auto">
                
                {/* Tab 1: Paradigms */}
                <button
                  onClick={() => setActiveTab('paradigms')}
                  className={`flex flex-col items-center gap-1 py-1.5 px-3 rounded-2xl transition-all ${
                    activeTab === 'paradigms' ? 'text-indigo-400 bg-indigo-500/10' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <BookOpen size={18} />
                  <span className="text-[9px] font-display font-medium">Парадигмы</span>
                </button>

                {/* Tab 2: Comparison table */}
                <button
                  onClick={() => setActiveTab('matrix')}
                  className={`flex flex-col items-center gap-1 py-1.5 px-3 rounded-2xl transition-all ${
                    activeTab === 'matrix' ? 'text-indigo-400 bg-indigo-500/10' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Layers size={18} />
                  <span className="text-[9px] font-display font-medium">Сравнение</span>
                </button>

                {/* Tab 3: Self Alignment Test */}
                <button
                  onClick={() => setActiveTab('test')}
                  className={`flex flex-col items-center gap-1 py-1.5 px-3 rounded-2xl transition-all ${
                    activeTab === 'test' ? 'text-indigo-400 bg-indigo-500/10' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Award size={18} />
                  <span className="text-[9px] font-display font-medium">Мой Профиль</span>
                </button>

                {/* Tab 4: Sources list */}
                <button
                  onClick={() => setActiveTab('sources')}
                  className={`flex flex-col items-center gap-1 py-1.5 px-3 rounded-2xl transition-all ${
                    activeTab === 'sources' ? 'text-indigo-400 bg-indigo-500/10' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Library size={18} />
                  <span className="text-[9px] font-display font-medium">Источники</span>
                </button>

              </nav>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </MobileFrame>
  );
}
