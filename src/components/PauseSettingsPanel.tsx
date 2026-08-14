'use client';

import React from 'react';
import { PauseSettings, PauseMode, SmartPreset } from '../types';
import { Clock, Sliders, ShieldAlert, Sparkles, Check } from 'lucide-react';

interface PauseSettingsPanelProps {
  settings: PauseSettings;
  onChangeSettings: (newSettings: PauseSettings) => void;
}

const MULTIPLIER_PRESETS = [0.5, 0.75, 1.0, 1.25, 1.5, 2.0];

export const PauseSettingsPanel: React.FC<PauseSettingsPanelProps> = ({
  settings,
  onChangeSettings,
}) => {
  const handleModeChange = (mode: PauseMode) => {
    onChangeSettings({ ...settings, mode });
  };

  const handleSmartPresetChange = (smartPreset: SmartPreset) => {
    onChangeSettings({ ...settings, smartPreset });
  };

  const handleMultiplierChange = (multiplier: number) => {
    onChangeSettings({ ...settings, multiplier });
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-4 shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
        <div className="flex items-center space-x-2">
          <Clock className="w-4 h-4 text-violet-400" />
          <h2 className="text-sm font-bold text-slate-200">Church & Response Pause Engine (`|`)</h2>
        </div>
        <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-violet-500/10 text-violet-300 border border-violet-500/20">
          Smart Silence Merger
        </span>
      </div>

      {/* Pause Mode Selector */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-slate-300">Pause Processing Mode</label>
        <div className="grid grid-cols-4 gap-1.5 p-1 bg-slate-950 rounded-xl border border-slate-800 text-xs">
          {(['off', 'fixed', 'smart', 'custom'] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => handleModeChange(mode)}
              className={`py-1.5 rounded-lg capitalize font-medium transition-all ${
                settings.mode === mode
                  ? 'bg-violet-600 text-white font-bold shadow-md shadow-violet-600/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Smart Human Response Controls */}
      {(settings.mode === 'smart' || settings.mode === 'custom') && (
        <div className="space-y-3 p-3 bg-slate-950/60 rounded-xl border border-slate-800/80">
          {/* Smart Duration Preset Buttons */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-slate-300">Human Response Length</label>
              <span className="text-[10px] text-slate-500 font-mono">Calculated from speech duration</span>
            </div>
            <div className="grid grid-cols-4 gap-1.5 text-xs">
              {(
                [
                  { id: 'short', label: 'Short (0.7x)' },
                  { id: 'normal', label: 'Normal (1.0x)' },
                  { id: 'long', label: 'Long (1.35x)' },
                  { id: 'very_long', label: 'Very Long (1.7x)' },
                ] as const
              ).map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => handleSmartPresetChange(preset.id)}
                  className={`py-1.5 px-2 rounded-lg text-[11px] font-medium transition-all border ${
                    settings.smartPreset === preset.id
                      ? 'bg-violet-600/20 text-violet-300 border-violet-500/50 font-bold'
                      : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Fine Adjustment Multiplier Slider */}
          <div className="space-y-1.5 pt-1">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-300">Pause Duration Multiplier</span>
              <span className="font-mono text-violet-400 font-bold">{settings.multiplier}x</span>
            </div>

            <div className="flex items-center space-x-2">
              {MULTIPLIER_PRESETS.map((val) => (
                <button
                  key={val}
                  onClick={() => handleMultiplierChange(val)}
                  className={`flex-1 py-1 rounded text-[10px] font-mono transition-all ${
                    settings.multiplier === val
                      ? 'bg-violet-600 text-white font-bold'
                      : 'bg-slate-900 hover:bg-slate-800 text-slate-400'
                  }`}
                >
                  {val}x
                </button>
              ))}
            </div>
          </div>

          {/* Min / Max Bounds */}
          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-800/80">
            <div className="space-y-1">
              <label className="text-[11px] font-medium text-slate-400">Minimum Pause (ms)</label>
              <input
                type="number"
                step="100"
                min="200"
                max="5000"
                value={settings.minPauseMs}
                onChange={(e) =>
                  onChangeSettings({ ...settings, minPauseMs: parseInt(e.target.value) || 800 })
                }
                className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-200 font-mono focus:outline-none focus:border-violet-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-medium text-slate-400">Maximum Pause (ms)</label>
              <input
                type="number"
                step="500"
                min="1000"
                max="15000"
                value={settings.maxPauseMs}
                onChange={(e) =>
                  onChangeSettings({ ...settings, maxPauseMs: parseInt(e.target.value) || 6000 })
                }
                className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-200 font-mono focus:outline-none focus:border-violet-500"
              />
            </div>
          </div>
        </div>
      )}

      {/* Fixed Pause Mode Input */}
      {settings.mode === 'fixed' && (
        <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 space-y-1.5">
          <label className="text-xs font-medium text-slate-300">Fixed Silence Duration (ms)</label>
          <div className="flex items-center space-x-2">
            <input
              type="number"
              step="100"
              min="100"
              max="10000"
              value={settings.fixedPauseMs}
              onChange={(e) =>
                onChangeSettings({ ...settings, fixedPauseMs: parseInt(e.target.value) || 1500 })
              }
              className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-200 font-mono focus:outline-none focus:border-violet-500"
            />
            <span className="text-xs text-slate-400 font-mono">{settings.fixedPauseMs / 1000}s</span>
          </div>
        </div>
      )}

      <p className="text-[10px] text-slate-500 leading-relaxed">
        The <code className="text-violet-400">|</code> symbol splits Tamil text into segments. Smart Human Response calculates actual speech duration and appends proportional silent audio frames.
      </p>
    </div>
  );
};
