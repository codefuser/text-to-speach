'use client';

import React, { useState } from 'react';
import { Voice } from '../types';
import { Search, Play, Pause, Check, User, Mic, Sparkles, Filter } from 'lucide-react';

interface VoiceSelectorProps {
  voices: Voice[];
  selectedVoiceId: string;
  onSelectVoice: (voice: Voice) => void;
  isLoadingVoices: boolean;
}

export const VoiceSelector: React.FC<VoiceSelectorProps> = ({
  voices,
  selectedVoiceId,
  onSelectVoice,
  isLoadingVoices,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [tamilOnlyFilter, setTamilOnlyFilter] = useState(true);
  const [playingPreviewUrl, setPlayingPreviewUrl] = useState<string | null>(null);
  const [audioElement, setAudioElement] = useState<HTMLAudioElement | null>(null);

  const selectedVoice = voices.find(v => v.voice_id === selectedVoiceId) || voices[0];

  const handlePlayPreview = (previewUrl?: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!previewUrl) return;

    if (playingPreviewUrl === previewUrl && audioElement) {
      audioElement.pause();
      setPlayingPreviewUrl(null);
      return;
    }

    if (audioElement) {
      audioElement.pause();
    }

    const newAudio = new Audio(previewUrl);
    newAudio.play().catch(() => {});
    setPlayingPreviewUrl(previewUrl);
    setAudioElement(newAudio);

    newAudio.onended = () => {
      setPlayingPreviewUrl(null);
    };
  };

  const filteredVoices = voices.filter(voice => {
    const matchesSearch =
      voice.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (voice.description && voice.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (voice.accent && voice.accent.toLowerCase().includes(searchTerm.toLowerCase()));

    if (tamilOnlyFilter) {
      return matchesSearch && voice.is_tamil_compatible;
    }
    return matchesSearch;
  });

  return (
    <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-4 shadow-xl space-y-4">
      {/* Selected Voice Banner */}
      <div className="flex items-center justify-between p-3.5 bg-gradient-to-r from-indigo-950/60 to-slate-950 border border-indigo-500/20 rounded-xl">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <Mic className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-sm font-bold text-slate-100">{selectedVoice?.name || 'Liam'}</h3>
              <span className="px-2 py-0.5 text-[10px] font-semibold bg-indigo-500/20 text-indigo-300 rounded-full border border-indigo-500/30">
                Active Voice
              </span>
            </div>
            <p className="text-xs text-slate-400 line-clamp-1">{selectedVoice?.description || 'Energetic, Social Media Creator'}</p>
          </div>
        </div>

        {selectedVoice?.preview_url && (
          <button
            onClick={(e) => handlePlayPreview(selectedVoice.preview_url, e)}
            className="p-2 rounded-lg bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-300 border border-indigo-500/30 transition-all flex items-center space-x-1.5 text-xs"
            title="Preview voice sample"
          >
            {playingPreviewUrl === selectedVoice.preview_url ? (
              <Pause className="w-3.5 h-3.5 fill-current" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-current" />
            )}
            <span className="hidden sm:inline">Preview</span>
          </button>
        )}
      </div>

      {/* Header & Controls */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <h2 className="text-sm font-bold text-slate-200">Voice Library</h2>
            <span className="text-xs text-slate-500">({filteredVoices.length})</span>
          </div>

          <button
            onClick={() => setTamilOnlyFilter(!tamilOnlyFilter)}
            className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
              tamilOnlyFilter
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                : 'bg-slate-800 text-slate-400 border border-slate-700'
            }`}
          >
            <Filter className="w-3 h-3" />
            <span>Tamil Priority</span>
          </button>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search voices (e.g., Liam, energetic, male)..."
            className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      {/* Voice Cards Grid */}
      <div className="max-h-64 overflow-y-auto pr-1 space-y-2 custom-scrollbar">
        {isLoadingVoices ? (
          <div className="p-8 text-center text-xs text-slate-500 space-y-2">
            <div className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto" />
            <p>Fetching ElevenLabs Voice Catalog...</p>
          </div>
        ) : filteredVoices.length === 0 ? (
          <div className="p-6 text-center text-xs text-slate-500">
            No voices found matching your search query.
          </div>
        ) : (
          filteredVoices.map((voice) => {
            const isSelected = voice.voice_id === selectedVoiceId;

            return (
              <div
                key={voice.voice_id}
                onClick={() => onSelectVoice(voice)}
                className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between group ${
                  isSelected
                    ? 'bg-indigo-600/15 border-indigo-500/50 shadow-md shadow-indigo-500/10'
                    : 'bg-slate-950/60 hover:bg-slate-800/60 border-slate-800/80 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                    isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 group-hover:text-slate-200'
                  }`}>
                    {voice.name.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className={`text-xs font-semibold ${isSelected ? 'text-indigo-300' : 'text-slate-200'}`}>
                        {voice.name}
                      </span>
                      {voice.is_default && (
                        <span className="px-1.5 py-0.5 text-[9px] font-bold bg-amber-500/20 text-amber-300 rounded border border-amber-500/30">
                          DEFAULT
                        </span>
                      )}
                      {voice.is_tamil_compatible && (
                        <span className="px-1.5 py-0.5 text-[9px] font-medium bg-emerald-500/10 text-emerald-400 rounded">
                          Tamil Optimized
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-2 text-[10px] text-slate-400 mt-0.5">
                      <span className="capitalize flex items-center gap-1">
                        <User className="w-2.5 h-2.5" />
                        {voice.gender || 'neutral'}
                      </span>
                      <span>•</span>
                      <span className="line-clamp-1">{voice.description}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  {voice.preview_url && (
                    <button
                      onClick={(e) => handlePlayPreview(voice.preview_url, e)}
                      className="p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                      title="Listen to voice preview"
                    >
                      {playingPreviewUrl === voice.preview_url ? (
                        <Pause className="w-3 h-3 text-indigo-400" />
                      ) : (
                        <Play className="w-3 h-3" />
                      )}
                    </button>
                  )}

                  <div className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                    isSelected ? 'bg-indigo-600 border-indigo-500 text-white' : 'border-slate-700 opacity-0 group-hover:opacity-100'
                  }`}>
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
