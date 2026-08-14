'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, RotateCcw, Download, Volume2, VolumeX, Sparkles, Mic, Clock } from 'lucide-react';

interface AudioPlayerProps {
  audioUrl: string | null;
  voiceName: string;
  emotionName: string;
  templateName?: string;
  modelId: string;
  speed: number;
  stability: number;
  pauseMode: string;
  onDownload?: () => void;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({
  audioUrl,
  voiceName,
  emotionName,
  templateName,
  modelId,
  speed,
  stability,
  pauseMode,
  onDownload,
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1.0);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
      setCurrentTime(0);
    }
  }, [audioUrl]);

  const togglePlayPause = () => {
    if (!audioRef.current || !audioUrl) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
      if (audioRef.current.duration && !isNaN(audioRef.current.duration)) {
        setDuration(audioRef.current.duration);
      }
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current && audioRef.current.duration && !isNaN(audioRef.current.duration)) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleEnded = () => {
    setIsPlaying(false);
    setCurrentTime(0);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const handleRestart = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      setCurrentTime(0);
      audioRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (audioRef.current) {
      audioRef.current.volume = val;
      setIsMuted(val === 0);
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    if (isMuted) {
      audioRef.current.volume = volume || 1.0;
      setIsMuted(false);
    } else {
      audioRef.current.volume = 0;
      setIsMuted(true);
    }
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds) || seconds < 0) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  if (!audioUrl) {
    return (
      <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 text-center text-xs text-slate-500 space-y-1">
        <Sparkles className="w-5 h-5 mx-auto text-slate-600 mb-2 animate-pulse" />
        <p className="font-semibold text-slate-400">Audio Player Ready</p>
        <p>Enter your Tamil text above and click "Generate Full Tamil Audio" to synthesize speech.</p>
      </div>
    );
  }

  return (
    <div className="bg-slate-900/95 border border-indigo-500/30 rounded-2xl p-5 shadow-2xl shadow-indigo-500/10 space-y-4 animate-in fade-in duration-300">
      <audio
        ref={audioRef}
        src={audioUrl}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleEnded}
      />

      {/* Main Controls Row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Play/Pause & Restart */}
        <div className="flex items-center space-x-3">
          <button
            onClick={togglePlayPause}
            className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-violet-500 hover:from-indigo-500 hover:to-violet-400 text-white flex items-center justify-center shadow-lg shadow-indigo-500/30 transition-all transform active:scale-95"
            title={isPlaying ? 'Pause Audio' : 'Play Audio'}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 fill-current" />
            ) : (
              <Play className="w-5 h-5 fill-current ml-0.5" />
            )}
          </button>

          <button
            onClick={handleRestart}
            className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            title="Restart Audio"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <div>
            <div className="text-xs font-bold text-slate-100 flex items-center gap-1.5">
              <span>{voiceName}</span>
              <span className="text-indigo-400">•</span>
              <span className="text-slate-300">{emotionName}</span>
            </div>
            <div className="text-[11px] text-slate-400 font-mono mt-0.5">
              {formatTime(currentTime)} / {formatTime(duration)}
            </div>
          </div>
        </div>

        {/* Volume & Download */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 bg-slate-950 p-2 rounded-xl border border-slate-800">
            <button onClick={toggleMute} className="text-slate-400 hover:text-slate-200">
              {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              className="w-16 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>

          <a
            href={audioUrl}
            download={`tamil-voice-${Date.now()}.mp3`}
            onClick={onDownload}
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center space-x-2 shadow-lg shadow-emerald-600/20 transition-all transform active:scale-95"
          >
            <Download className="w-4 h-4" />
            <span>Download Audio</span>
          </a>
        </div>
      </div>

      {/* Progress Bar / Seek Bar */}
      <div className="space-y-1">
        <input
          type="range"
          min="0"
          max={duration || 100}
          step="0.1"
          value={currentTime}
          onChange={handleSeek}
          className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-indigo-500"
        />
      </div>

      {/* Metadata Badges */}
      <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800/80 text-[10px] font-mono">
        <span className="px-2 py-0.5 rounded bg-slate-950 text-indigo-300 border border-slate-800 flex items-center gap-1">
          <Mic className="w-2.5 h-2.5" />
          Voice: {voiceName}
        </span>
        <span className="px-2 py-0.5 rounded bg-slate-950 text-violet-300 border border-slate-800">
          Style: {emotionName}
        </span>
        {templateName && (
          <span className="px-2 py-0.5 rounded bg-slate-950 text-amber-300 border border-slate-800">
            Template: {templateName}
          </span>
        )}
        <span className="px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">
          Model: {modelId}
        </span>
        <span className="px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">
          Speed: {speed}x
        </span>
        <span className="px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">
          Stab: {Math.round(stability * 100)}%
        </span>
        <span className="px-2 py-0.5 rounded bg-slate-950 text-emerald-400 border border-slate-800 flex items-center gap-1">
          <Clock className="w-2.5 h-2.5" />
          Pause: {pauseMode}
        </span>
      </div>
    </div>
  );
};
