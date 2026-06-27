/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Paradigm } from '../types';
import { DynamicIcon } from './DynamicIcon';
import { ChevronRight, Check, Play, Square, Shield, Info, Sparkles, RefreshCw, Zap } from 'lucide-react';

interface ParadigmCardProps {
  paradigm: Paradigm;
  scores: { q1: number; q2: number };
  onScoreChange: (qualityKey: 'q1' | 'q2', val: number) => void;
}

export const ParadigmCard: React.FC<ParadigmCardProps> = ({ paradigm, scores, onScoreChange }) => {
  const [activeSection, setActiveSection] = React.useState<'text' | 'interactive'>('text');
  
  // Specific widget states
  // Moses
  const [mosesTab, setMosesTab] = React.useState<'vertical' | 'horizontal'>('vertical');
  // Buddha
  const [isBreathing, setIsBreathing] = React.useState(false);
  const [breathPhase, setBreathPhase] = React.useState<'вдох' | 'выдох' | 'пауза'>('пауза');
  const [breathCount, setBreathCount] = React.useState(0);
  // Marcus Aurelius
  const [stoicItem, setStoicItem] = React.useState<string | null>(null);
  // Simulation
  const [simulationMode, setSimulationMode] = React.useState<'npc' | 'observer'>('npc');
  // Gemini
  const [geminiUpdating, setGeminiUpdating] = React.useState(false);
  const [geminiProgress, setGeminiProgress] = React.useState(0);
  const [geminiLog, setGeminiLog] = React.useState<string[]>([]);

  // Buddha Breath Loop simulation
  React.useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isBreathing) {
      setBreathPhase('вдох');
      let step = 0;
      const breathe = () => {
        step = (step + 1) % 3;
        if (step === 0) {
          setBreathPhase('вдох');
          setBreathCount(c => c + 1);
        } else if (step === 1) {
          setBreathPhase('выдох');
        } else {
          setBreathPhase('пауза');
        }
      };
      timer = setInterval(breathe, 4000); // 4 seconds per phase
    } else {
      setBreathPhase('пауза');
    }
    return () => clearInterval(timer);
  }, [isBreathing]);

  // Gemini Firmware Update logic
  const triggerGeminiUpdate = () => {
    if (geminiUpdating) return;
    setGeminiUpdating(true);
    setGeminiProgress(0);
    setGeminiLog(["Инициализация мета-адаптации...", "Сканирование когнитивного кода..."]);
    
    let currentProg = 0;
    const interval = setInterval(() => {
      currentProg += 10;
      setGeminiProgress(currentProg);
      
      if (currentProg === 30) {
        setGeminiLog(prev => [...prev, "Ревизия устоявшихся паттернов и убеждений..."]);
      } else if (currentProg === 60) {
        setGeminiLog(prev => [...prev, "Удаление когнитивных диссонансов..."]);
      } else if (currentProg === 90) {
        setGeminiLog(prev => [...prev, "Синергетическое выравнивание векторов..."]);
      } else if (currentProg >= 100) {
        clearInterval(interval);
        setGeminiLog(prev => [...prev, "Ментальное ПО успешно обновлено. Когерентность: 100%"]);
        setGeminiUpdating(false);
      }
    }, 400);
  };

  // Stoic issues dictionary for Marcus Aurelius
  const stoicIssues = [
    { name: "Моё суждение и ценности", control: true, desc: "Внутри hegemonikon. Это полностью под вашим контролем. Измените суждение — исчезнет и обида." },
    { name: "Поступки других людей", control: false, desc: "Вне вашего контроля. Не поддавайтесь гневу; это чужая природа, вы не должны под неё прогибаться." },
    { name: "Болезнь и старение тела", control: false, desc: "Вне вашего контроля. Примите удел судьбы достойно, не ропща и сохраняя невозмутимость духа." },
    { name: "Мой выбор и действия", control: true, desc: "Внутри hegemonikon. Это единственный истинный фокус стоика. Ваша добродетель — в вашем выборе." },
    { name: "Мнение толпы и репутация", control: false, desc: "Вне вашего контроля. Стремление угодить чужому тщеславию лишает вас подлинной свободы." }
  ];

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-slate-950 text-slate-100 select-text">
      
      {/* Paradigm Summary Header */}
      <div className={`p-5 bg-gradient-to-br ${paradigm.theme.gradient} text-white shrink-0 shadow-lg`}>
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-md">
            <DynamicIcon name={paradigm.iconName} className="text-white" size={32} />
          </div>
          <div>
            <span className="text-[10px] font-mono text-white/80 font-bold uppercase tracking-widest block">
              Парадигма {paradigm.num}
            </span>
            <h2 className="font-display font-bold text-xl leading-tight">{paradigm.title}</h2>
            <p className="text-xs text-white/90 font-medium mt-0.5">{paradigm.subTitle}</p>
          </div>
        </div>
      </div>

      {/* Segmented Controls for Mode switcher */}
      <div className="flex p-3 bg-slate-900 border-b border-slate-800 gap-2 shrink-0">
        <button
          onClick={() => setActiveSection('text')}
          className={`flex-1 py-2 px-3 rounded-xl font-display font-medium text-xs transition-all ${
            activeSection === 'text'
              ? 'bg-slate-800 text-white shadow-sm border border-slate-700'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Аналитический Текст
        </button>
        <button
          onClick={() => setActiveSection('interactive')}
          className={`flex-1 py-2 px-3 rounded-xl font-display font-medium text-xs transition-all flex items-center justify-center gap-1 ${
            activeSection === 'interactive'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-indigo-400 hover:text-indigo-300 hover:bg-slate-900/40'
          }`}
        >
          <Sparkles size={12} />
          Практикум
        </button>
      </div>

      {/* Main Content scrollable area */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        
        {activeSection === 'text' ? (
          /* Text View - Exact unchanged text in full */
          <div className="space-y-6 font-sans text-xs text-slate-300 leading-relaxed">
            
            {/* Intro paragraph */}
            <div className="bg-slate-900/60 border border-slate-850 p-4 rounded-2xl space-y-2">
              <h4 className="font-display font-bold text-slate-100 text-[13px]">
                Введение в парадигму
              </h4>
              <p className="leading-relaxed">
                {paradigm.intro}
              </p>
            </div>

            {/* Quality 1 */}
            <div className="space-y-3.5 border-l-2 border-indigo-500/40 pl-4">
              <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest block">
                Первое качество / действие
              </span>
              <h3 className="font-display font-bold text-[14px] text-white leading-tight">
                {paradigm.firstQuality.title}
              </h3>
              <p className="leading-relaxed">
                {paradigm.firstQuality.desc}
              </p>
            </div>

            {/* Quality 2 */}
            <div className="space-y-3.5 border-l-2 border-indigo-500/40 pl-4">
              <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest block">
                Второе качество / действие
              </span>
              <h3 className="font-display font-bold text-[14px] text-white leading-tight">
                {paradigm.secondQuality.title}
              </h3>
              <p className="leading-relaxed">
                {paradigm.secondQuality.desc}
              </p>
            </div>

          </div>
        ) : (
          /* Interactive Practicum View */
          <div className="space-y-6 font-sans">
            
            {/* Introductory prompt */}
            <div className="bg-indigo-950/20 border border-indigo-900/20 p-4 rounded-2xl flex gap-3">
              <Info size={16} className="text-indigo-400 shrink-0 mt-0.5" />
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Этот раздел содержит интерактивные модели и упражнения, спроектированные на базе системного смысла парадигмы. Почувствуйте принципы учения на практике.
              </p>
            </div>

            {/* CUSTOM WIDGETS FOR EACH PARADIGM */}
            {paradigm.id === "moses" && (
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4">
                <div className="text-center">
                  <h4 className="font-display font-bold text-sm text-amber-400">Скрижали Онтологического Завета</h4>
                  <p className="text-[10px] text-slate-400 font-sans mt-1">Отношение человека к Абсолюту и Обществу</p>
                </div>

                {/* Sub-tabs for tablets */}
                <div className="flex p-1.5 bg-slate-950 rounded-xl gap-1">
                  <button
                    onClick={() => setMosesTab('vertical')}
                    className={`flex-1 py-1.5 text-[11px] font-display font-medium rounded-lg transition-all ${
                      mosesTab === 'vertical' ? 'bg-amber-700/20 text-amber-300 font-bold border border-amber-700/30' : 'text-slate-400'
                    }`}
                  >
                    I Вертикаль (Творец)
                  </button>
                  <button
                    onClick={() => setMosesTab('horizontal')}
                    className={`flex-1 py-1.5 text-[11px] font-display font-medium rounded-lg transition-all ${
                      mosesTab === 'horizontal' ? 'bg-amber-700/20 text-amber-300 font-bold border border-amber-700/30' : 'text-slate-400'
                    }`}
                  >
                    II Горизонталь (Ближний)
                  </button>
                </div>

                {/* Tablet content */}
                <div className="p-3.5 bg-slate-950/40 rounded-2xl border border-slate-800/60 min-h-[140px] flex flex-col justify-between">
                  {mosesTab === 'vertical' ? (
                    <div className="space-y-2">
                      <span className="text-[9px] font-mono font-bold text-amber-500 uppercase tracking-widest block">Вертикальные обязательства</span>
                      <h5 className="text-[12px] font-display font-bold text-white">Абсолютная лояльность Источнику</h5>
                      <p className="text-[11px] text-slate-300 leading-relaxed leading-relaxed font-sans">
                        Центрирование воли вокруг абсолютного идеала. Отказ от поклонения ложным кумирам и суррогатам: деньгам, социальному статусу и раздутому эго, что предохраняет психику от фрагментации.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <span className="text-[9px] font-mono font-bold text-amber-500 uppercase tracking-widest block">Горизонтальные обязательства</span>
                      <h5 className="text-[12px] font-display font-bold text-white">Уважение границ дозволенного</h5>
                      <p className="text-[11px] text-slate-300 leading-relaxed leading-relaxed font-sans">
                        Негативные заповеди (запреты) очерчивают чёткие границы межличностного пространства, снижают социальный хаос (энтропию) и защищают целостность других людей. Почитание родителей крепит связь поколений.
                      </p>
                    </div>
                  )}

                  <div className="text-[9px] text-amber-600 font-mono mt-3 text-right">
                    Декалог (aseret ha-d'varim)
                  </div>
                </div>
              </div>
            )}

            {paradigm.id === "jesus" && (
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4">
                <div className="text-center">
                  <h4 className="font-display font-bold text-sm text-rose-400">Внутренний Резонатор Любви</h4>
                  <p className="text-[10px] text-slate-400 font-sans mt-1">Очищение сердца от эгоцентризма</p>
                </div>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-mono">
                      <span className="text-rose-300">Вертикальная любовь (к Богу)</span>
                      <span className="font-bold text-white">{scores.q1}/10</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={scores.q1}
                      onChange={(e) => {
                        onScoreChange('q1', parseInt(e.target.value));
                      }}
                      className="w-full accent-rose-500 cursor-pointer h-1 bg-slate-950 rounded-lg appearance-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-mono">
                      <span className="text-rose-300">Горизонтальная любовь (к ближнему)</span>
                      <span className="font-bold text-white">{scores.q2}/10</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={scores.q2}
                      onChange={(e) => {
                        onScoreChange('q2', parseInt(e.target.value));
                      }}
                      className="w-full accent-rose-500 cursor-pointer h-1 bg-slate-950 rounded-lg appearance-none"
                    />
                  </div>
                </div>

                {/* Love synergy viz */}
                <div className="h-28 bg-slate-950 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden border border-slate-850">
                  {/* Pulsing circle representation */}
                  <motion.div
                    animate={{
                      scale: 1 + (scores.q1 + scores.q2) * 0.04,
                      opacity: 0.15 + (scores.q1 + scores.q2) * 0.03
                    }}
                    transition={{ repeat: Infinity, duration: 2, repeatType: 'reverse' }}
                    className="absolute w-12 h-12 rounded-full bg-rose-500 blur-md"
                  />
                  
                  <span className="relative z-10 text-[10px] font-mono font-bold text-rose-400 uppercase tracking-wider">
                    Синергия Любви
                  </span>
                  <span className="relative z-10 text-xl font-display font-bold text-white mt-1">
                    {Math.round(((scores.q1 + scores.q2) / 20) * 100)}%
                  </span>
                </div>
              </div>
            )}

            {paradigm.id === "buddha" && (
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4">
                <div className="text-center">
                  <h4 className="font-display font-bold text-sm text-emerald-400">Тренажер Осознанного Дыхания (Самадхи)</h4>
                  <p className="text-[10px] text-slate-400 font-sans mt-1">Снижение дукха через концентрацию и покой</p>
                </div>

                <div className="flex flex-col items-center justify-center py-4">
                  {/* Breathing circle */}
                  <div className="relative w-28 h-28 flex items-center justify-center">
                    <motion.div
                      animate={isBreathing ? {
                        scale: breathPhase === 'вдох' ? 1.4 : breathPhase === 'выдох' ? 0.9 : 1.1,
                      } : { scale: 1 }}
                      transition={{ duration: 3.5, ease: 'easeInOut' }}
                      className="absolute w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-400"
                    />
                    
                    <span className="relative z-10 text-xs font-display font-bold text-slate-100 uppercase tracking-widest font-mono">
                      {isBreathing ? breathPhase : 'Покой'}
                    </span>
                  </div>

                  {isBreathing && (
                    <p className="text-[10px] font-mono text-emerald-400 mt-2">
                      Циклов завершено: {breathCount}
                    </p>
                  )}
                </div>

                {/* Control button */}
                <div className="flex gap-2">
                  <button
                    onClick={() => setIsBreathing(!isBreathing)}
                    className="w-full py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-xs text-white font-display font-bold shadow-md flex items-center justify-center gap-1.5 transition-all"
                  >
                    {isBreathing ? (
                      <>
                        <Square size={12} className="fill-white" /> Остановить медитацию
                      </>
                    ) : (
                      <>
                        <Play size={12} className="fill-white" /> Начать практику Самадхи
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {paradigm.id === "marcus" && (
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4">
                <div className="text-center">
                  <h4 className="font-display font-bold text-sm text-slate-400">Дихотомия Контроля Марка Аврелия</h4>
                  <p className="text-[10px] text-slate-400 font-sans mt-1">Фильтрация внешнего шума через Hegemonikon</p>
                </div>

                <div className="space-y-2">
                  <span className="text-[9px] font-mono font-bold text-slate-400 block uppercase tracking-wider mb-2">Выберите событие:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {stoicIssues.map((issue) => (
                      <button
                        key={issue.name}
                        onClick={() => setStoicItem(issue.name)}
                        className={`px-2.5 py-1.5 rounded-xl text-[10px] font-display transition-all border ${
                          stoicItem === issue.name
                            ? 'bg-slate-100 text-slate-950 font-bold border-slate-200 shadow-md'
                            : 'bg-slate-950 text-slate-400 border-slate-850 hover:text-slate-200'
                        }`}
                      >
                        {issue.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Result box for Stoic */}
                <div className="p-4 bg-slate-950 rounded-2xl border border-slate-850 min-h-[100px] flex flex-col justify-center">
                  {stoicItem ? (
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className={`inline-block w-2.5 h-2.5 rounded-full ${
                          stoicIssues.find(i => i.name === stoicItem)?.control ? 'bg-indigo-400' : 'bg-rose-500'
                        }`} />
                        <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">
                          {stoicIssues.find(i => i.name === stoicItem)?.control ? 'ПОД КОНТРОЛЕМ' : 'ВНЕ КОНТРОЛЯ'}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-300 leading-relaxed font-sans font-medium">
                        {stoicIssues.find(i => i.name === stoicItem)?.desc}
                      </p>
                    </div>
                  ) : (
                    <div className="text-center text-[11px] text-slate-500 font-sans italic py-4">
                      Нажмите на событие выше, чтобы отфильтровать его разумным началом.
                    </div>
                  )}
                </div>
              </div>
            )}

            {paradigm.id === "attraction" && (
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4">
                <div className="text-center">
                  <h4 className="font-display font-bold text-sm text-violet-400">Вибрационный Резонансный Тюнер</h4>
                  <p className="text-[10px] text-slate-400 font-sans mt-1">Трансляция изобилия вместо дефицита</p>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-[11px] font-mono">
                    <span className="text-violet-300">Режим трансляции:</span>
                    <span className="font-bold text-white">
                      {scores.q1 <= 3 ? "Дефицит / Борьба" : scores.q1 <= 7 ? "Нейтральный" : "Изобилие / Любовь"}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={scores.q1}
                    onChange={(e) => onScoreChange('q1', parseInt(e.target.value))}
                    className="w-full accent-violet-500 cursor-pointer h-1.5 bg-slate-950 rounded-lg appearance-none"
                  />
                </div>

                {/* Wave Visualizer */}
                <div className="h-24 bg-slate-950 rounded-2xl flex flex-col items-center justify-center border border-slate-850 relative overflow-hidden">
                  <svg className="absolute inset-0 w-full h-full opacity-40" preserveAspectRatio="none" viewBox="0 0 100 20">
                    <motion.path
                      animate={{
                        d: scores.q1 > 7
                          ? "M 0 10 Q 10 3 20 10 T 40 10 T 60 10 T 80 10 T 100 10" // Smooth consistent
                          : scores.q1 < 4
                          ? "M 0 10 Q 5 2 10 18 T 20 5 T 30 18 T 40 5 T 50 18 T 60 5 T 70 18 T 80 5 T 90 18 T 100 10" // Chaotic jagged
                          : "M 0 10 Q 15 5 30 15 T 60 10 T 90 10 T 100 10" // Standard mid
                      }}
                      transition={{ duration: 1 }}
                      fill="none"
                      stroke={scores.q1 > 7 ? "#a78bfa" : scores.q1 < 4 ? "#ef4444" : "#cbd5e1"}
                      strokeWidth="1.5"
                    />
                  </svg>
                  
                  <span className="relative z-10 text-[9px] font-mono text-slate-400 uppercase tracking-widest block">
                    Частота сигнала
                  </span>
                  <span className="relative z-10 text-base font-display font-bold text-white mt-0.5">
                    {scores.q1 * 100} Гц
                  </span>
                </div>
              </div>
            )}

            {paradigm.id === "simulation" && (
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4">
                <div className="text-center">
                  <h4 className="font-display font-bold text-sm text-cyan-400">Прошивка Игрока: NPC vs Наблюдатель</h4>
                  <p className="text-[10px] text-slate-400 font-sans mt-1">Оптимизация обратных связей симуляции</p>
                </div>

                <div className="flex p-1 bg-slate-950 rounded-xl gap-1">
                  <button
                    onClick={() => setSimulationMode('npc')}
                    className={`flex-1 py-1.5 text-[10px] font-display font-bold rounded-lg transition-all ${
                      simulationMode === 'npc' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'text-slate-500'
                    }`}
                  >
                    Режим NPC
                  </button>
                  <button
                    onClick={() => setSimulationMode('observer')}
                    className={`flex-1 py-1.5 text-[10px] font-display font-bold rounded-lg transition-all ${
                      simulationMode === 'observer' ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'text-slate-500'
                    }`}
                  >
                    Режим Наблюдателя
                  </button>
                </div>

                <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-850">
                  {simulationMode === 'npc' ? (
                    <div className="space-y-1">
                      <span className="text-[9px] font-mono font-bold text-red-400 uppercase tracking-widest block">Системная ловушка</span>
                      <h5 className="text-[11px] font-display font-bold text-white">Чрезмерная адаптация к правилам («NPC»)</h5>
                      <p className="text-[11.5px] text-slate-400 leading-relaxed font-sans">
                        Человек полностью сливается с аватаром, механически следует социальным триггерам, испытывает эгоистическую тревогу и парализующий страх смерти.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      <span className="text-[9px] font-mono font-bold text-cyan-400 uppercase tracking-widest block">Разотождествление сознания</span>
                      <h5 className="text-[11px] font-display font-bold text-white">Внешний наблюдатель симуляции</h5>
                      <p className="text-[11.5px] text-slate-300 leading-relaxed font-sans">
                        Осознание себя внешним наблюдателем. Эгоистическая тревога снимается, отношение к жизни становится игровым, как к искусству или захватывающему квесту.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {paradigm.id === "gemini" && (
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4">
                <div className="text-center">
                  <h4 className="font-display font-bold text-sm text-indigo-400">Рекурсивное Ментальное Обновление</h4>
                  <p className="text-[10px] text-slate-400 font-sans mt-1">Очистка и выравнивание когнитивного ПО</p>
                </div>

                {/* Progress block */}
                <div className="p-3.5 bg-slate-950 rounded-2xl border border-slate-850 space-y-2.5 font-mono text-[10px]">
                  <div className="flex justify-between items-center text-slate-400">
                    <span>Статус когнитивной прошивки:</span>
                    <span className={geminiProgress === 100 ? "text-emerald-400 font-bold" : "text-indigo-400"}>
                      {geminiProgress === 100 ? "КОГЕРЕНТЕН" : `${geminiProgress}%`}
                    </span>
                  </div>

                  {/* Progress track */}
                  <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                    <div
                      style={{ width: `${geminiProgress}%` }}
                      className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full transition-all duration-300"
                    />
                  </div>

                  {/* Logs */}
                  <div className="h-20 overflow-y-auto space-y-1 text-[9px] text-slate-400 pt-1 border-t border-slate-900">
                    {geminiLog.length > 0 ? (
                      geminiLog.map((log, i) => (
                        <div key={i} className="flex gap-1.5 items-start">
                          <span className="text-indigo-500 shrink-0">&gt;</span>
                          <span className={i === geminiLog.length - 1 ? "text-slate-200" : ""}>{log}</span>
                        </div>
                      ))
                    ) : (
                      <div className="text-center text-slate-600 italic py-2">
                        Нажмите кнопку ниже для запуска мета-адаптации.
                      </div>
                    )}
                  </div>
                </div>

                <button
                  disabled={geminiUpdating}
                  onClick={triggerGeminiUpdate}
                  className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-55 text-xs text-white font-display font-bold shadow-lg shadow-indigo-950/40 flex items-center justify-center gap-1.5 transition-all"
                >
                  <RefreshCw size={13} className={geminiUpdating ? "animate-spin" : ""} />
                  {geminiUpdating ? "Выполнение оптимизации..." : "Запустить мета-адаптацию"}
                </button>
              </div>
            )}

            {/* General rating checklist to keep ratings synced */}
            <div className="bg-slate-900/60 border border-slate-850 p-4 rounded-3xl space-y-4">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                Синхронизация Качеств
              </span>
              
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-display font-bold text-white">{paradigm.firstQuality.interactiveTitle}</span>
                    <span className="font-mono text-indigo-400 font-bold">{scores.q1}/10</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={scores.q1}
                    onChange={(e) => onScoreChange('q1', parseInt(e.target.value))}
                    className="w-full accent-indigo-500 cursor-pointer h-1.5 bg-slate-950 rounded-lg appearance-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-display font-bold text-white">{paradigm.secondQuality.interactiveTitle}</span>
                    <span className="font-mono text-indigo-400 font-bold">{scores.q2}/10</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={scores.q2}
                    onChange={(e) => onScoreChange('q2', parseInt(e.target.value))}
                    className="w-full accent-indigo-500 cursor-pointer h-1.5 bg-slate-950 rounded-lg appearance-none"
                  />
                </div>
              </div>
            </div>

          </div>
        )}

      </div>

    </div>
  );
};
