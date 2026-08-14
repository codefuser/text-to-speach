'use client';

import React, { useState } from 'react';
import { TEMPLATE_STYLES } from '../lib/templates';
import { TemplateStyle } from '../types';
import { Bookmark, Church, Radio, MessageSquare, BookOpen, Check } from 'lucide-react';

interface TemplateSelectorProps {
  selectedTemplateId?: string;
  onSelectTemplate: (template: TemplateStyle) => void;
}

export const TemplateSelector: React.FC<TemplateSelectorProps> = ({
  selectedTemplateId,
  onSelectTemplate,
}) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'church' | 'speech' | 'narration' | 'reading'>('all');

  const filteredTemplates = TEMPLATE_STYLES.filter(t => {
    if (activeCategory === 'all') return true;
    return t.category === activeCategory;
  });

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'church':
        return <Church className="w-3 h-3 text-amber-400" />;
      case 'speech':
        return <Radio className="w-3 h-3 text-indigo-400" />;
      case 'narration':
        return <MessageSquare className="w-3 h-3 text-emerald-400" />;
      case 'reading':
        return <BookOpen className="w-3 h-3 text-violet-400" />;
      default:
        return <Bookmark className="w-3 h-3 text-slate-400" />;
    }
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-4 shadow-xl space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Bookmark className="w-4 h-4 text-amber-400" />
          <h2 className="text-sm font-bold text-slate-200">Predefined Speaking Templates</h2>
          <span className="text-xs text-slate-500">({TEMPLATE_STYLES.length})</span>
        </div>

        {/* Filter Categories */}
        <div className="flex items-center space-x-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-[10px]">
          {(['all', 'church', 'speech', 'narration', 'reading'] as const).map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-2 py-0.5 rounded-lg capitalize transition-all ${
                activeCategory === cat
                  ? 'bg-amber-500 text-slate-950 font-bold shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Horizontal / Grid Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-48 overflow-y-auto pr-1 custom-scrollbar">
        {filteredTemplates.map((tmpl) => {
          const isSelected = tmpl.id === selectedTemplateId;

          return (
            <div
              key={tmpl.id}
              onClick={() => onSelectTemplate(tmpl)}
              className={`p-3 rounded-xl border transition-all cursor-pointer flex flex-col justify-between group ${
                isSelected
                  ? 'bg-amber-500/15 border-amber-500/50 shadow-md shadow-amber-500/10'
                  : 'bg-slate-950/60 hover:bg-slate-800/60 border-slate-800/80 hover:border-slate-700'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center space-x-1.5">
                    {getCategoryIcon(tmpl.category)}
                    <span className={`text-xs font-bold ${isSelected ? 'text-amber-300' : 'text-slate-200'}`}>
                      {tmpl.name}
                    </span>
                  </div>
                  {isSelected && (
                    <span className="w-4 h-4 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                  )}
                </div>
                <p className="text-[10px] text-slate-400 line-clamp-2 leading-relaxed">
                  {tmpl.description}
                </p>
              </div>

              <div className="flex items-center justify-between text-[9px] text-slate-500 pt-2 border-t border-slate-800/60 mt-2 font-mono">
                <span>Speed: {tmpl.speed}x</span>
                <span>Stab: {tmpl.stability}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
