'use client';

import React, { useState } from 'react';
import { EMOTION_PRESETS } from '../lib/templates';
import { EmotionPreset } from '../types';
import { Smile, Play, Pause, Check, Tag } from 'lucide-react';

interface EmotionGridProps {
  selectedEmotionId: string;
  onSelectEmotion: (emotion: EmotionPreset) => void;
  onPreviewEmotion: (emotion: EmotionPreset) => void;
  isPreviewingId?: string | null;
}

export const EmotionGrid: React.FC<EmotionGridProps> = ({
  selectedEmotionId,
  onSelectEmotion,
  onPreviewEmotion,
  isPreviewingId,
}) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'general' | 'expressive' | 'formal' | 'speech'>('all');

  const filteredPresets = EMOTION_PRESETS.filter(p => {
    if (activeCategory === 'all') return true;
    return p.category === activeCategory;
  });

  return (
    <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-4 shadow-xl space-y-3.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Smile className="w-4 h-4 text-violet-400" />
          <h2 className="text-sm font-bold text-slate-200">Emotional Voice Styles</h2>
          <span className="text-xs text-slate-500">({EMOTION_PRESETS.length})</span>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 text-[10px] font-medium">
          {(['all', 'general', 'expressive', 'formal', 'speech'] as const).map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-2 py-0.5 rounded-lg capitalize transition-all ${
                activeCategory === cat
                  ? 'bg-violet-600 text-white font-semibold shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Emotion Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-56 overflow-y-auto pr-1 custom-scrollbar">
        {filteredPresets.map((preset) => {
          const isSelected = preset.id === selectedEmotionId;
          const isPreviewing = isPreviewingId === preset.id;

          return (
            <div
              key={preset.id}
              onClick={() => onSelectEmotion(preset)}
              className={`p-2.5 rounded-xl border transition-all cursor-pointer relative group flex flex-col justify-between ${
                isSelected
                  ? 'bg-violet-600/15 border-violet-500/50 shadow-md shadow-violet-500/10'
                  : 'bg-slate-950/60 hover:bg-slate-800/60 border-slate-800/80 hover:border-slate-700'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-xs font-bold ${isSelected ? 'text-violet-300' : 'text-slate-200'}`}>
                    {preset.name}
                  </span>
                  {isSelected && (
                    <span className="w-4 h-4 rounded-full bg-violet-600 text-white flex items-center justify-center">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                  )}
                </div>

                <p className="text-[10px] text-slate-400 line-clamp-2 leading-tight">
                  {preset.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-800/60 mt-2">
                <span className="text-[9px] font-mono text-violet-400 flex items-center gap-1">
                  <Tag className="w-2.5 h-2.5" />
                  {preset.audioTag || 'normal'}
                </span>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onPreviewEmotion(preset);
                  }}
                  className={`p-1 rounded-md text-[10px] font-medium flex items-center space-x-1 transition-all ${
                    isPreviewing
                      ? 'bg-violet-600 text-white'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                  }`}
                  title="Test sample in this emotion style"
                >
                  {isPreviewing ? (
                    <Pause className="w-2.5 h-2.5 fill-current animate-pulse" />
                  ) : (
                    <Play className="w-2.5 h-2.5 fill-current" />
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
