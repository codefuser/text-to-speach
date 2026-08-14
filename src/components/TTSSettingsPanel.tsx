'use client';

import React from 'react';
import { TTSSettings, TTSModel, StabilityPreset } from '../types';
import { Sliders, Sparkles, Cpu, Gauge, Disc } from 'lucide-react';

interface TTSSettingsPanelProps {
  settings: TTSSettings;
  onChangeSettings: (newSettings: TTSSettings) => void;
}

export const TTSSettingsPanel: React.FC<TTSSettingsPanelProps> = ({
  settings,
  onChangeSettings,
}) => {
  const handleModelChange = (model_id: TTSModel) => {
    onChangeSettings({ ...settings, model_id });
  };

  const handleStabilityPreset = (preset: StabilityPreset) => {
    let val = 0.5;
    if (preset === 'creative') val = 0.35;
    if (preset === 'natural') val = 0.55;
    if (preset === 'robust') val = 0.8;
    onChangeSettings({ ...settings, stability: val });
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-4 shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
        <div className="flex items-center space-x-2">
          <Sliders className="w-4 h-4 text-indigo-400" />
          <h2 className="text-sm font-bold text-slate-200">ElevenLabs TTS Settings</h2>
        </div>
        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
          v3 Expressive API
        </span>
      </div>

      {/* Model Selection */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <label className="font-semibold text-slate-300 flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-amber-400" />
            Generation Model
          </label>
          <span className="text-[10px] text-amber-300 font-mono">Recommended: eleven_v3</span>
        </div>

        <div className="grid grid-cols-1 gap-1.5 text-xs">
          <button
            onClick={() => handleModelChange('eleven_v3')}
            className={`p-2.5 rounded-xl border text-left flex items-center justify-between transition-all ${
              settings.model_id === 'eleven_v3'
                ? 'bg-amber-500/15 border-amber-500/50 text-slate-100 shadow-md shadow-amber-500/10'
                : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            <div>
              <div className="font-bold flex items-center gap-1.5">
                Eleven v3
                <span className="px-1.5 py-0.2 text-[9px] bg-amber-500 text-slate-950 rounded font-black">
                  NEW
                </span>
              </div>
              <p className="text-[10px] text-slate-400">
                Most expressive model with audio tags, emotional guidance & Tamil support.
              </p>
            </div>
            {settings.model_id === 'eleven_v3' && (
              <Sparkles className="w-4 h-4 text-amber-400 flex-shrink-0" />
            )}
          </button>
        </div>
      </div>

      {/* Stability Controls */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <label className="font-semibold text-slate-300">Voice Stability</label>
          <span className="font-mono text-indigo-400 font-bold">{Math.round(settings.stability * 100)}%</span>
        </div>

        <div className="grid grid-cols-3 gap-1.5 text-xs">
          {(
            [
              { id: 'creative', label: 'Creative (35%)', desc: 'More expressive' },
              { id: 'natural', label: 'Natural (55%)', desc: 'Balanced' },
              { id: 'robust', label: 'Robust (80%)', desc: 'Consistent' },
            ] as const
          ).map((preset) => {
            const isMatch =
              (preset.id === 'creative' && settings.stability < 0.45) ||
              (preset.id === 'natural' && settings.stability >= 0.45 && settings.stability <= 0.65) ||
              (preset.id === 'robust' && settings.stability > 0.65);

            return (
              <button
                key={preset.id}
                onClick={() => handleStabilityPreset(preset.id)}
                className={`py-2 px-2 rounded-xl text-[11px] border transition-all text-left ${
                  isMatch
                    ? 'bg-indigo-600/20 text-indigo-300 border-indigo-500/50 font-bold'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
                }`}
              >
                <div className="font-semibold">{preset.label.split(' ')[0]}</div>
                <div className="text-[9px] text-slate-500">{preset.desc}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Speed Slider */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <label className="font-semibold text-slate-300 flex items-center gap-1.5">
            <Gauge className="w-3.5 h-3.5 text-indigo-400" />
            Speaking Speed
          </label>
          <span className="font-mono text-indigo-400 font-bold">{settings.speed.toFixed(2)}x</span>
        </div>

        <input
          type="range"
          min="0.7"
          max="1.2"
          step="0.05"
          value={settings.speed}
          onChange={(e) => onChangeSettings({ ...settings, speed: parseFloat(e.target.value) })}
          className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
        />
        <div className="flex justify-between text-[9px] text-slate-500 font-mono">
          <span>0.70x (Slow)</span>
          <span>1.00x (Normal)</span>
          <span>1.20x (Fast)</span>
        </div>
      </div>

      {/* Output Format */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
          <Disc className="w-3.5 h-3.5 text-indigo-400" />
          Output Audio Quality
        </label>
        <select
          value={settings.output_format}
          onChange={(e) => onChangeSettings({ ...settings, output_format: e.target.value })}
          className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 font-mono focus:outline-none focus:border-indigo-500"
        >
          <option value="mp3_44100_128">MP3 44.1kHz 128kbps (Standard)</option>
          <option value="mp3_44100_192">MP3 44.1kHz 192kbps (High Quality)</option>
          <option value="pcm_44100">PCM WAV 44.1kHz (Uncompressed)</option>
        </select>
      </div>

      {/* Custom Guidance Prompt */}
      <div className="space-y-1">
        <label className="text-xs font-semibold text-slate-300">Custom Delivery Instruction (Optional)</label>
        <input
          type="text"
          value={settings.customPrompt || ''}
          onChange={(e) => onChangeSettings({ ...settings, customPrompt: e.target.value })}
          placeholder="e.g. Speak warmly, slowly and respectfully..."
          className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500"
        />
      </div>
    </div>
  );
};
