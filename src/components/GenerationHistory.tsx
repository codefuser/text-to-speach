'use client';

import React from 'react';
import { GenerationHistoryItem } from '../types';
import { History, Play, RotateCcw, Download, Trash2, Clock, Sparkles } from 'lucide-react';

interface GenerationHistoryProps {
  items: GenerationHistoryItem[];
  onPlayItem: (item: GenerationHistoryItem) => void;
  onReuseSettings: (item: GenerationHistoryItem) => void;
  onDeleteItem: (id: string) => void;
  onClearHistory: () => void;
}

export const GenerationHistory: React.FC<GenerationHistoryProps> = ({
  items,
  onPlayItem,
  onReuseSettings,
  onDeleteItem,
  onClearHistory,
}) => {
  if (items.length === 0) {
    return (
      <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-4 shadow-xl text-center text-xs text-slate-500 space-y-1">
        <History className="w-5 h-5 mx-auto text-slate-600 mb-1" />
        <p className="font-semibold text-slate-400">No Generation History Yet</p>
        <p>Your generated audio tracks will automatically be saved here.</p>
      </div>
    );
  }

  const formatDate = (timestamp: number) => {
    const d = new Date(timestamp);
    return `${d.toLocaleDateString()} ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-4 shadow-xl space-y-3">
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-2.5">
        <div className="flex items-center space-x-2">
          <History className="w-4 h-4 text-indigo-400" />
          <h2 className="text-sm font-bold text-slate-200">Generation History</h2>
          <span className="text-xs text-slate-500">({items.length})</span>
        </div>

        <button
          onClick={onClearHistory}
          className="text-[10px] text-slate-500 hover:text-rose-400 transition-colors"
        >
          Clear History
        </button>
      </div>

      <div className="max-h-64 overflow-y-auto pr-1 space-y-2 custom-scrollbar">
        {items.map((item) => (
          <div
            key={item.id}
            className="p-3 bg-slate-950/70 border border-slate-800 rounded-xl space-y-2 hover:border-slate-700 transition-all group"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-slate-200 line-clamp-2 leading-relaxed font-sans">
                  "{item.textPreview}"
                </p>
                <div className="flex flex-wrap items-center gap-2 text-[10px] text-slate-400 font-mono mt-1">
                  <span>{formatDate(item.timestamp)}</span>
                  <span>•</span>
                  <span className="text-indigo-400 font-semibold">{item.voiceName}</span>
                  <span>•</span>
                  <span className="text-violet-400">{item.emotionId}</span>
                  {item.durationSeconds > 0 && (
                    <>
                      <span>•</span>
                      <span>{item.durationSeconds.toFixed(1)}s</span>
                    </>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-1.5 flex-shrink-0">
                <button
                  onClick={() => onPlayItem(item)}
                  className="p-1.5 rounded-lg bg-indigo-600/20 hover:bg-indigo-600 text-indigo-300 hover:text-white transition-all"
                  title="Play generated audio"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                </button>

                <button
                  onClick={() => onReuseSettings(item)}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                  title="Reuse these settings & text"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>

                <a
                  href={item.audioUrl}
                  download={`tamil-speech-${item.id}.mp3`}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                  title="Download audio"
                >
                  <Download className="w-3.5 h-3.5" />
                </a>

                <button
                  onClick={() => onDeleteItem(item.id)}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-600/30 hover:text-rose-400 text-slate-500 transition-colors"
                  title="Delete from history"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
