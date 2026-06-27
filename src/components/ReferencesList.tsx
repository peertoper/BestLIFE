/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { CITATIONS } from '../data/paradigms';
import { Citation } from '../types';
import { Search, ExternalLink, Library, BookOpen, Layers } from 'lucide-react';

export const ReferencesList: React.FC = () => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState<string>('all');

  // Filter categories map
  const categories = [
    { key: 'all', label: 'Все источники' },
    { key: 'biblical', label: 'Завет и Моисей' },
    { key: 'christian', label: 'Христоцентризм' },
    { key: 'buddhist', label: 'Буддизм' },
    { key: 'stoic', label: 'Стоицизм' },
    { key: 'loa', label: 'Закон Притяжения' },
    { key: 'simulation', label: 'Симуляция' },
    { key: 'gemini', label: 'Gemini & A-Life' }
  ];

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'biblical': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'christian': return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      case 'buddhist': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'stoic': return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
      case 'loa': return 'bg-violet-500/10 text-violet-400 border-violet-500/20';
      case 'simulation': return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20';
      case 'gemini': return 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20';
      default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  const getCategoryLabel = (cat: string) => {
    const found = categories.find(c => c.key === cat);
    return found ? found.label : 'Общие';
  };

  const filteredCitations = CITATIONS.filter((c: Citation) => {
    const matchesSearch = c.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.url.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'all' || c.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-slate-950 text-slate-100 select-text">
      
      {/* Category Pills Slider */}
      <div className="flex gap-2 overflow-x-auto px-4 py-3 bg-slate-900 border-b border-slate-800 shrink-0 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setSelectedCategory(cat.key)}
            className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-display font-medium transition-all border ${
              selectedCategory === cat.key
                ? 'bg-indigo-600 text-white border-indigo-500 shadow-md'
                : 'bg-slate-800 text-slate-400 border-slate-800 hover:text-slate-200'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="flex-1 flex flex-col p-4 overflow-hidden">
        
        {/* Search bar */}
        <div className="relative mb-4 shrink-0">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={15} />
          <input
            type="text"
            placeholder="Поиск по названию или ссылке..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-sans"
          />
        </div>

        {/* Counter of references */}
        <div className="flex items-center justify-between text-xs text-slate-400 mb-3 px-1 font-sans">
          <span className="flex items-center gap-1.5 font-medium">
            <Library size={13} className="text-indigo-400" />
            Найдено источников:
          </span>
          <span className="font-mono bg-slate-900 px-2 py-0.5 rounded-full border border-slate-800 font-bold text-white">
            {filteredCitations.length} из {CITATIONS.length}
          </span>
        </div>

        {/* Citations list */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
          {filteredCitations.length > 0 ? (
            filteredCitations.map((cit) => (
              <a
                key={cit.num}
                href={cit.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-3.5 rounded-2xl bg-slate-900/40 border border-slate-850 hover:bg-slate-900/80 hover:border-indigo-500/40 transition-all group font-sans"
              >
                <div className="flex gap-3 items-start justify-between">
                  <div className="space-y-2">
                    {/* Badge */}
                    <span className={`inline-block px-2 py-0.5 rounded-md text-[9px] font-mono font-bold border ${getCategoryColor(cit.category)}`}>
                      {getCategoryLabel(cit.category)}
                    </span>
                    
                    <h4 className="font-display font-medium text-[12px] leading-relaxed text-slate-200 group-hover:text-white transition-colors">
                      <span className="text-indigo-400 font-mono font-bold mr-1">[{cit.num}]</span>
                      {cit.title}
                    </h4>
                    
                    <p className="text-[10px] text-slate-500 truncate max-w-[280px] font-mono">
                      {cit.url}
                    </p>
                  </div>
                  
                  <div className="p-2 rounded-lg bg-slate-950/40 group-hover:bg-indigo-500/10 group-hover:text-indigo-400 text-slate-500 shrink-0 transition-all">
                    <ExternalLink size={13} />
                  </div>
                </div>
              </a>
            ))
          ) : (
            <div className="text-center py-12 text-slate-500 text-xs font-sans">
              Источники не найдены по данному запросу.
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
