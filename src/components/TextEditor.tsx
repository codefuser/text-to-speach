'use client';

import React from 'react';
import { parseTextSegments } from '../lib/pause-engine';
import { FileText, Trash2, Play, Sparkles, AlertCircle, Info } from 'lucide-react';

interface TextEditorProps {
  text: string;
  onChangeText: (newText: string) => void;
  onGenerate: () => void;
  onPreview: () => void;
  isGenerating: boolean;
  isPreviewing: boolean;
}

const SAMPLE_TEXTS = [
  {
    label: 'Church Pledge (சபையின் உறுதிமொழி)',
    text: 'நான் தேவனுடைய வார்த்தைக்கு கீழ்ப்படிந்து நடப்பேன் | என் வாழ்க்கையை தேவனுக்கு அர்ப்பணிக்கிறேன் | சத்தியத்தில் நிலைத்திருப்பேன் |',
  },
  {
    label: 'Pattimandram Address (பட்டிமன்ற உரை)',
    text: 'அன்பார்ந்த தமிழ் நெஞ்சங்களே! இன்றைய தலைப்பு மிகவும் சுவாரஸ்யமானது | நாம் நமது கலாச்சாரத்தை போற்றி பாதுகாக்க வேண்டும் |',
  },
  {
    label: 'Motivational Speech (உத்வேக உரை)',
    text: 'நம்பிக்கை தான் வாழ்க்கையின் ஒளி | முயற்சியை கைவிடாதீர்கள் | உங்கள் இலக்குகளை நோக்கி உறுதியோடு முன்னேறுங்கள் |',
  },
];

export const TextEditor: React.FC<TextEditorProps> = ({
  text,
  onChangeText,
  onGenerate,
  onPreview,
  isGenerating,
  isPreviewing,
}) => {
  const segments = parseTextSegments(text);
  const wordCount = text.trim() ? text.trim().split(/\s+/).filter(Boolean).length : 0;
  const charCount = text.length;
  const pauseCount = (text.match(/\|/g) || []).length;

  return (
    <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-4 shadow-xl space-y-4 flex flex-col h-full">
      {/* Editor Header & Sample Loader */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
        <div className="flex items-center space-x-2">
          <FileText className="w-4 h-4 text-indigo-400" />
          <h2 className="text-sm font-bold text-slate-200">Tamil Text Editor</h2>
          {pauseCount > 0 && (
            <span className="px-2 py-0.5 text-[10px] font-semibold bg-violet-500/20 text-violet-300 border border-violet-500/30 rounded-full flex items-center gap-1">
              <Info className="w-3 h-3 text-violet-400" />
              {pauseCount} Smart Response Pause{pauseCount > 1 ? 's' : ''} (`|`)
            </span>
          )}
        </div>

        {/* Quick Sample Buttons */}
        <div className="flex items-center space-x-1.5 overflow-x-auto max-w-full">
          <span className="text-[10px] text-slate-500 hidden sm:inline">Samples:</span>
          {SAMPLE_TEXTS.map((sample, idx) => (
            <button
              key={idx}
              onClick={() => onChangeText(sample.text)}
              className="px-2 py-1 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-lg text-[10px] text-slate-300 transition-colors whitespace-nowrap"
            >
              {sample.label.split(' ')[0]}
            </button>
          ))}
          {text && (
            <button
              onClick={() => onChangeText('')}
              className="p-1 text-slate-500 hover:text-rose-400 transition-colors"
              title="Clear text"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Main Textarea */}
      <div className="relative flex-1 min-h-[220px]">
        <textarea
          value={text}
          onChange={(e) => onChangeText(e.target.value)}
          placeholder="இங்கே உங்கள் தமிழ் உரையை தட்டச்சு செய்யவும்... (மனிதர் பதில் இடைவெளி சேர்க்க '|' குறியீட்டை பயன்படுத்தவும்)"
          className="w-full h-full min-h-[220px] p-4 bg-slate-950 border border-slate-800/90 rounded-xl text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-500/80 resize-none font-sans text-base leading-relaxed custom-scrollbar"
          dir="ltr"
        />
      </div>

      {/* Segment Breakdown Pills */}
      {segments.length > 1 && (
        <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-xl space-y-2">
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400">
            <span>Detected Speech Segments ({segments.length})</span>
            <span className="text-[10px] text-violet-400 font-mono">`|` Pauses Active</span>
          </div>
          <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto custom-scrollbar">
            {segments.map((seg) => (
              <span
                key={seg.id}
                className="px-2.5 py-1 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-300 flex items-center space-x-1.5"
              >
                <span className="font-mono text-[10px] text-slate-500">#{seg.id}</span>
                <span className="line-clamp-1 max-w-[200px]">{seg.text}</span>
                {seg.hasTrailingPause && (
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" title="Human response pause inserted here" />
                )}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Footer Controls & Stats */}
      <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
        <div className="flex items-center space-x-3 text-xs text-slate-500 font-mono">
          <span>{charCount} chars</span>
          <span>•</span>
          <span>{wordCount} words</span>
          <span>•</span>
          <span>{segments.length} segment{segments.length > 1 ? 's' : ''}</span>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={onPreview}
            disabled={!text.trim() || isPreviewing || isGenerating}
            className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-slate-200 text-xs font-semibold flex items-center space-x-1.5 transition-all"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{isPreviewing ? 'Previewing...' : 'Preview Sample'}</span>
          </button>

          <button
            onClick={onGenerate}
            disabled={!text.trim() || isGenerating || isPreviewing}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 disabled:opacity-50 text-white text-xs font-bold shadow-lg shadow-indigo-600/25 flex items-center space-x-2 transition-all transform active:scale-95"
          >
            {isGenerating ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Generating Audio...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Generate Full Tamil Audio</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
