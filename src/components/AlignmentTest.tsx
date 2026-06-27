/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PARADIGMS } from '../data/paradigms';
import { AlignmentState } from '../types';
import { DynamicIcon } from './DynamicIcon';
import { RotateCcw, Award, ChevronRight, ChevronLeft, BarChart2, Info, Check } from 'lucide-react';

interface AlignmentTestProps {
  scores: AlignmentState;
  setScores: React.Dispatch<React.SetStateAction<AlignmentState>>;
  onViewParadigm: (id: string) => void;
}

export const AlignmentTest: React.FC<AlignmentTestProps> = ({ scores, setScores, onViewParadigm }) => {
  const [currentStep, setCurrentStep] = React.useState<number>(0); // 0 to 6 (one per paradigm, each with 2 questions)
  const [showResult, setShowResult] = React.useState<boolean>(false);

  const activeParadigm = PARADIGMS[currentStep];

  const handleScoreChange = (qualityKey: 'q1' | 'q2', val: number) => {
    setScores(prev => ({
      ...prev,
      [activeParadigm.id]: {
        ...prev[activeParadigm.id],
        [qualityKey]: val
      }
    }));
  };

  const calculateResults = () => {
    return PARADIGMS.map(p => {
      const q1 = scores[p.id]?.q1 || 5;
      const q2 = scores[p.id]?.q2 || 5;
      const average = (q1 + q2) / 2;
      return {
        ...p,
        q1Score: q1,
        q2Score: q2,
        average: parseFloat(average.toFixed(1)),
        percentage: Math.round(average * 10)
      };
    }).sort((a, b) => b.average - a.average);
  };

  const sortedResults = calculateResults();
  const dominant = sortedResults[0];

  const handleNext = () => {
    if (currentStep < PARADIGMS.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const resetTest = () => {
    const freshScores: AlignmentState = {};
    PARADIGMS.forEach(p => {
      freshScores[p.id] = { q1: 5, q2: 5 };
    });
    setScores(freshScores);
    setCurrentStep(0);
    setShowResult(false);
  };

  // Helper for dynamic interpretation based on the dominant paradigm
  const getInterpretation = (id: string) => {
    switch (id) {
      case 'moses':
        return "Вам близка онтологическая дисциплина завета. Вы цените четкие внутренние законы, структурированность психики и непоколебимую лояльность глубинным ценностям. Сила вашей личности — в уважении экзистенциальных границ и упорядоченности жизненного цикла.";
      case 'jesus':
        return "Ваша ведущая стратегия — радикальная любовь и эмпатическое преображение. Вы стремитесь к максимальной внутренней чистоте мотивов, состраданию к ближнему и безусловному прощению, растворяя эго в тотальной вертикальной и горизонтальной сонастройке.";
      case 'buddha':
        return "Вы склонны к осознанности, трансцендентной мудрости и избавлению от иллюзий ума. Вы стремитесь видеть реальность без искажений («анатман»), развиваете различающую мудрость Праджню и полагаетесь на внутренний защитный компас чистой совести.";
      case 'marcus':
        return "Ваша ментальная опора — рациональная автономия стоицизма. Вы твердо следуете своему ведущему началу («hegemonikon»), умело концентрируетесь только на подконтрольных вещах и проявляете интеллектуальное смирение перед истиной.";
      case 'attraction':
        return "Ваша стратегия — энергетический резонанс и манифестация. Вы фокусируетесь на изобилии и вибрационном соответствии желаемому состоянию, умеете отпускать привязанность к результату и доверяете возможностям Вселенной.";
      case 'simulation':
        return "Вы мыслите системно и воспринимаете реальность сквозь призму теории симуляции. Для вас важна способность разотождествляться с социальными ролями («NPC»), оптимизировать свой субъективный опыт и транслировать стабильный, когерентный сигнал.";
      case 'gemini':
      default:
        return "Вы воплощаете современную экспертную синергию. Ваше сильное качество — рекурсивная когнитивная пластичность (способность обновлять ментальное ПО перед лицом новых данных) и абсолютная этическая когерентность мыслей и действий.";
    }
  };

  return (
    <div className="flex-1 flex flex-col p-5 overflow-y-auto bg-slate-900 text-white select-text">
      
      {!showResult ? (
        <AnimatePresence mode="wait">
          <motion.div
            key={activeParadigm.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="flex-1 flex flex-col"
          >
            {/* Steps Progress */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-indigo-400 font-bold uppercase tracking-widest">
                Парадигма {currentStep + 1} из {PARADIGMS.length}
              </span>
              <div className="flex gap-1">
                {PARADIGMS.map((_, idx) => (
                  <div
                    key={idx}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === currentStep ? 'w-6 bg-indigo-500' : 'w-2 bg-slate-700'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Paradigm Card Head */}
            <div className={`p-4 rounded-3xl bg-gradient-to-br ${activeParadigm.theme.gradient} text-white shadow-xl mb-6 flex items-center gap-4`}>
              <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-md shrink-0">
                <DynamicIcon name={activeParadigm.iconName} className="text-white" size={28} />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg leading-tight">{activeParadigm.title}</h3>
                <p className="text-xs text-white/80 font-medium font-sans mt-0.5">{activeParadigm.subTitle}</p>
              </div>
            </div>

            {/* Questions block */}
            <div className="flex-1 space-y-6">
              
              {/* Question 1 */}
              <div className="bg-slate-800/80 border border-slate-700/50 rounded-2xl p-4 shadow-md">
                <div className="flex items-start gap-2 mb-3">
                  <span className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-400 text-xs flex items-center justify-center font-mono font-bold shrink-0 mt-0.5">1</span>
                  <h4 className="font-display font-medium text-sm text-slate-200">
                    {activeParadigm.firstQuality.interactiveTitle}
                  </h4>
                </div>
                
                <p className="text-xs text-slate-400 mb-4 leading-relaxed font-sans">
                  {activeParadigm.firstQuality.interactivePrompt}
                </p>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-slate-400 font-mono">
                    <span>Слабо (1)</span>
                    <span className="font-bold text-indigo-400 text-sm">{(scores[activeParadigm.id]?.q1 || 5)} / 10</span>
                    <span>Абсолютно (10)</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    step="1"
                    value={scores[activeParadigm.id]?.q1 || 5}
                    onChange={(e) => handleScoreChange('q1', parseInt(e.target.value))}
                    className="w-full accent-indigo-500 cursor-pointer h-1.5 bg-slate-700 rounded-lg appearance-none"
                  />
                </div>
              </div>

              {/* Question 2 */}
              <div className="bg-slate-800/80 border border-slate-700/50 rounded-2xl p-4 shadow-md">
                <div className="flex items-start gap-2 mb-3">
                  <span className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-400 text-xs flex items-center justify-center font-mono font-bold shrink-0 mt-0.5">2</span>
                  <h4 className="font-display font-medium text-sm text-slate-200">
                    {activeParadigm.secondQuality.interactiveTitle}
                  </h4>
                </div>
                
                <p className="text-xs text-slate-400 mb-4 leading-relaxed font-sans">
                  {activeParadigm.secondQuality.interactivePrompt}
                </p>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-slate-400 font-mono">
                    <span>Слабо (1)</span>
                    <span className="font-bold text-indigo-400 text-sm">{(scores[activeParadigm.id]?.q2 || 5)} / 10</span>
                    <span>Абсолютно (10)</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    step="1"
                    value={scores[activeParadigm.id]?.q2 || 5}
                    onChange={(e) => handleScoreChange('q2', parseInt(e.target.value))}
                    className="w-full accent-indigo-500 cursor-pointer h-1.5 bg-slate-700 rounded-lg appearance-none"
                  />
                </div>
              </div>

              {/* Informative Help Box */}
              <div className="bg-slate-800/30 border border-slate-800 rounded-xl p-3 flex gap-2.5 items-start">
                <Info size={16} className="text-indigo-400 shrink-0 mt-0.5" />
                <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                  Данная самооценка основывается непосредственно на качествах, выделенных в аналитическом исследовании.
                </p>
              </div>

            </div>

            {/* Navigation buttons */}
            <div className="flex gap-3 mt-6">
              <button
                disabled={currentStep === 0}
                onClick={handlePrev}
                className="flex-1 py-3 px-4 rounded-xl border border-slate-700 font-display font-medium text-sm transition-colors flex items-center justify-center gap-1.5 disabled:opacity-30 disabled:pointer-events-none hover:bg-slate-800 text-slate-300"
              >
                <ChevronLeft size={16} /> Назад
              </button>
              
              <button
                onClick={handleNext}
                className="flex-[2] py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 font-display font-bold text-sm text-white shadow-lg shadow-indigo-900/30 transition-all flex items-center justify-center gap-1.5"
              >
                {currentStep === PARADIGMS.length - 1 ? "Показать результат" : "Продолжить"} <ChevronRight size={16} />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      ) : (
        /* Results View */
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6 py-1 select-text"
        >
          {/* Header Card */}
          <div className="text-center bg-slate-800/80 border border-slate-700/50 rounded-3xl p-6 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="inline-flex p-4 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 mb-3 animate-bounce">
              <Award size={32} />
            </div>
            
            <h3 className="font-display font-bold text-xl tracking-tight text-white mb-1">
              Ваш профиль соответствия
            </h3>
            <p className="text-xs text-slate-400 font-mono mb-4">
              доминирующая экзистенциальная парадигма:
            </p>

            <div className={`mx-auto inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-gradient-to-r ${dominant.theme.gradient} text-white font-display font-bold text-sm shadow-md`}>
              <DynamicIcon name={dominant.iconName} size={16} />
              {dominant.title}
            </div>

            <p className="text-xs text-slate-300 font-sans mt-5 leading-relaxed bg-slate-900/60 p-4 rounded-2xl border border-slate-800 text-left">
              {getInterpretation(dominant.id)}
            </p>
          </div>

          {/* Graphical Representation (SVG Bar Chart) */}
          <div className="bg-slate-800/80 border border-slate-700/50 rounded-3xl p-5 shadow-xl space-y-4">
            <h4 className="font-display font-bold text-sm text-slate-200 flex items-center gap-2">
              <BarChart2 size={16} className="text-indigo-400" />
              Карта распределения качеств (%)
            </h4>

            <div className="space-y-3 pt-1">
              {sortedResults.map((r, i) => (
                <div key={r.id} className="space-y-1">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-display text-slate-300 font-medium flex items-center gap-1.5">
                      <span className="text-[10px] font-mono text-slate-500">#{i + 1}</span>
                      {r.title}
                    </span>
                    <span className="font-mono text-indigo-400 font-bold">{r.percentage}%</span>
                  </div>
                  
                  {/* Progress bar container */}
                  <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden flex">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${r.percentage}%` }}
                      transition={{ duration: 0.6, delay: i * 0.05 }}
                      className={`h-full rounded-full bg-gradient-to-r ${r.theme.gradient}`}
                    />
                  </div>
                  
                  {/* Small sub-labels for details */}
                  <div className="flex justify-between text-[9px] text-slate-500 font-sans px-1">
                    <span>{r.firstQuality.interactiveTitle}: <b>{r.q1Score}</b></span>
                    <span>{r.secondQuality.interactiveTitle}: <b>{r.q2Score}</b></span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Callouts */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => onViewParadigm(dominant.id)}
              className="py-3 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-display font-medium text-indigo-300 border border-indigo-500/20 shadow-md transition-colors flex items-center justify-center gap-1"
            >
              Изучить парадигму
            </button>
            
            <button
              onClick={resetTest}
              className="py-3 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-xs font-display font-bold text-white shadow-lg transition-colors flex items-center justify-center gap-1"
            >
              <RotateCcw size={14} /> Пройти заново
            </button>
          </div>

          {/* Small Note */}
          <p className="text-[10px] text-slate-500 text-center font-sans">
            Ваши оценки сохраняются локально в сессии приложения.
          </p>

        </motion.div>
      )}

    </div>
  );
};
