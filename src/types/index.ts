export interface Voice {
  voice_id: string;
  name: string;
  category?: string;
  description?: string;
  gender?: 'male' | 'female' | 'neutral';
  accent?: string;
  preview_url?: string;
  labels?: Record<string, string>;
  high_quality_base_model_ids?: string[];
  is_default?: boolean;
  is_tamil_compatible?: boolean;
}

export type PauseMode = 'off' | 'fixed' | 'smart' | 'custom';
export type SmartPreset = 'short' | 'normal' | 'long' | 'very_long';

export interface PauseSettings {
  mode: PauseMode;
  smartPreset: SmartPreset;
  multiplier: number; // e.g., 0.5x, 0.75x, 1.0x, 1.25x, 1.5x, 2.0x
  minPauseMs: number; // e.g., 800 ms
  maxPauseMs: number; // e.g., 6000 ms
  fixedPauseMs: number; // e.g., 1500 ms
}

export type TTSModel = 'eleven_v3' | 'eleven_multilingual_v2' | 'eleven_turbo_v2_5';
export type StabilityPreset = 'creative' | 'natural' | 'robust';

export interface TTSSettings {
  model_id: TTSModel;
  stability: number; // 0.0 to 1.0
  similarity_boost: number; // 0.0 to 1.0
  style: number; // 0.0 to 1.0
  use_speaker_boost: boolean;
  speed: number; // 0.7 to 1.3
  output_format: string; // e.g. 'mp3_44100_128', 'pcm_44100'
  language: string; // 'ta' for Tamil
  customPrompt?: string;
}

export interface EmotionPreset {
  id: string;
  name: string;
  description: string;
  category: 'general' | 'expressive' | 'formal' | 'speech';
  audioTag: string; // e.g., "[calm]", "[excited]", "[whispers]"
  settingsOverride?: Partial<TTSSettings>;
  deliveryGuidance?: string;
}

export interface TemplateStyle {
  id: string;
  name: string;
  description: string;
  category: 'church' | 'speech' | 'narration' | 'reading';
  stability: number;
  speed: number;
  audioTag: string;
  deliveryInstruction: string;
  defaultPauseSettings?: Partial<PauseSettings>;
}

export interface TextSegment {
  id: number;
  text: string;
  formattedText: string;
  hasTrailingPause: boolean;
  wordCount: number;
  charCount: number;
}

export interface GenerationHistoryItem {
  id: string;
  timestamp: number;
  textPreview: string;
  fullText: string;
  voiceId: string;
  voiceName: string;
  emotionId: string;
  templateId: string;
  modelId: string;
  durationSeconds: number;
  audioUrl: string;
  settingsSummary: {
    speed: number;
    stability: number;
    pauseMode: string;
    segmentCount: number;
  };
}
