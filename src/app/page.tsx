'use client';

import React, { useState, useEffect } from 'react';
import { Header } from '@/components/Header';
import { VoiceSelector } from '@/components/VoiceSelector';
import { EmotionGrid } from '@/components/EmotionGrid';
import { TemplateSelector } from '@/components/TemplateSelector';
import { TextEditor } from '@/components/TextEditor';
import { PauseSettingsPanel } from '@/components/PauseSettingsPanel';
import { TTSSettingsPanel } from '@/components/TTSSettingsPanel';
import { AudioPlayer } from '@/components/AudioPlayer';
import { GenerationHistory } from '@/components/GenerationHistory';
import { Voice, TTSSettings, PauseSettings, EmotionPreset, TemplateStyle, GenerationHistoryItem } from '@/types';
import { EMOTION_PRESETS } from '@/lib/templates';
import { DEFAULT_TTS_SETTINGS, FALLBACK_LIAM_VOICE_ID, DEFAULT_VOICE_NAME } from '@/lib/elevenlabs';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';

const INITIAL_TAMIL_TEXT = 'நான் தேவனுடைய வார்த்தைக்கு கீழ்ப்படிந்து நடப்பேன் | என் வாழ்க்கையை தேவனுக்கு அர்ப்பணிக்கிறேன் | சத்தியத்தில் நிலைத்திருப்பேன் |';

export default function HomePage() {
  const [apiKey, setApiKey] = useState<string>('');
  const [voices, setVoices] = useState<Voice[]>([]);
  const [selectedVoiceId, setSelectedVoiceId] = useState<string>(FALLBACK_LIAM_VOICE_ID);
  const [isLoadingVoices, setIsLoadingVoices] = useState<boolean>(true);

  const [selectedEmotion, setSelectedEmotion] = useState<EmotionPreset>(EMOTION_PRESETS[0]);
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateStyle | undefined>(undefined);

  const [text, setText] = useState<string>(INITIAL_TAMIL_TEXT);

  const [ttsSettings, setTTSSettings] = useState<TTSSettings>(DEFAULT_TTS_SETTINGS);
  const [pauseSettings, setPauseSettings] = useState<PauseSettings>({
    mode: 'smart',
    smartPreset: 'normal',
    multiplier: 1.0,
    minPauseMs: 800,
    maxPauseMs: 6000,
    fixedPauseMs: 1500,
  });

  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isPreviewing, setIsPreviewing] = useState<boolean>(false);
  const [previewEmotionId, setPreviewEmotionId] = useState<string | null>(null);

  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [activeVoiceName, setActiveVoiceName] = useState<string>(DEFAULT_VOICE_NAME);

  const [historyItems, setHistoryItems] = useState<GenerationHistoryItem[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Load voices on mount
  useEffect(() => {
    fetchVoicesList();
    // Load local history
    const saved = localStorage.getItem('tamil_tts_history');
    if (saved) {
      try {
        setHistoryItems(JSON.parse(saved));
      } catch (_) {}
    }
  }, []);

  const fetchVoicesList = async () => {
    setIsLoadingVoices(true);
    try {
      const headers: Record<string, string> = {};
      if (apiKey) headers['x-api-key'] = apiKey;

      const res = await fetch('/api/tts/voices', { headers });
      const data = await res.json();

      if (data.success && data.voices?.length > 0) {
        setVoices(data.voices);
        if (data.defaultVoice) {
          setSelectedVoiceId(data.defaultVoice.voice_id);
          setActiveVoiceName(data.defaultVoice.name);
        }
      } else {
        // Fallback default voice array if key not configured yet
        const defaultLiam: Voice = {
          voice_id: FALLBACK_LIAM_VOICE_ID,
          name: DEFAULT_VOICE_NAME,
          category: 'premade',
          description: 'Energetic, Social Media Creator - Primary Tamil Generation Voice',
          gender: 'male',
          accent: 'American / Multilingual',
          is_default: true,
          is_tamil_compatible: true,
        };
        setVoices([defaultLiam]);
        setSelectedVoiceId(defaultLiam.voice_id);
        setActiveVoiceName(defaultLiam.name);
      }
    } catch (err: any) {
      console.error('Failed to load voices:', err);
    } finally {
      setIsLoadingVoices(false);
    }
  };

  const handleSelectVoice = (voice: Voice) => {
    setSelectedVoiceId(voice.voice_id);
    setActiveVoiceName(voice.name);
  };

  const handleSelectEmotion = (emotion: EmotionPreset) => {
    setSelectedEmotion(emotion);
    if (emotion.settingsOverride) {
      setTTSSettings(prev => ({
        ...prev,
        ...emotion.settingsOverride,
      }));
    }
  };

  const handleSelectTemplate = (template: TemplateStyle) => {
    setSelectedTemplate(template);
    setTTSSettings(prev => ({
      ...prev,
      stability: template.stability,
      speed: template.speed,
    }));
    if (template.defaultPauseSettings) {
      setPauseSettings(prev => ({
        ...prev,
        ...template.defaultPauseSettings,
      }));
    }
  };

  // Full audio generation
  const handleGenerateAudio = async () => {
    if (!text.trim()) {
      setErrorMessage('Please enter Tamil text before generating audio.');
      return;
    }

    setIsGenerating(true);
    setErrorMessage(null);

    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      if (apiKey) headers['x-api-key'] = apiKey;

      const response = await fetch('/api/tts/generate', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          text,
          voice_id: selectedVoiceId,
          emotion_id: selectedEmotion.id,
          template_id: selectedTemplate?.id,
          tts_settings: ttsSettings,
          pause_settings: pauseSettings,
        }),
      });

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        throw new Error(errJson.error || `Generation failed (Status ${response.status})`);
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      setAudioUrl(url);
      setSuccessMessage('Tamil audio synthesized successfully!');

      // Save item to history
      const totalDurationSec = parseFloat(response.headers.get('X-Total-Duration') || '0');
      const newItem: GenerationHistoryItem = {
        id: Date.now().toString(),
        timestamp: Date.now(),
        textPreview: text.substring(0, 80) + (text.length > 80 ? '...' : ''),
        fullText: text,
        voiceId: selectedVoiceId,
        voiceName: activeVoiceName,
        emotionId: selectedEmotion.name,
        templateId: selectedTemplate?.name || 'Custom',
        modelId: ttsSettings.model_id,
        durationSeconds: totalDurationSec,
        audioUrl: url,
        settingsSummary: {
          speed: ttsSettings.speed,
          stability: ttsSettings.stability,
          pauseMode: pauseSettings.mode,
          segmentCount: (text.match(/\|/g) || []).length + 1,
        },
      };

      const updatedHistory = [newItem, ...historyItems.slice(0, 24)];
      setHistoryItems(updatedHistory);
      localStorage.setItem('tamil_tts_history', JSON.stringify(updatedHistory));
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to generate audio. Please check your ElevenLabs API key and quota.');
    } finally {
      setIsGenerating(false);
    }
  };

  // Preview snippet generation
  const handlePreviewSample = async (customEmotion?: EmotionPreset) => {
    setIsPreviewing(true);
    setErrorMessage(null);
    const targetEmotion = customEmotion || selectedEmotion;
    if (customEmotion) setPreviewEmotionId(customEmotion.id);

    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      if (apiKey) headers['x-api-key'] = apiKey;

      const sampleText = text.trim() ? text.split('|')[0] : 'வணக்கம்! இது தமிழ் AI குரல் சோதனை.';

      const response = await fetch('/api/tts/preview', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          text: sampleText,
          voice_id: selectedVoiceId,
          emotion_id: targetEmotion.id,
          audioTag: targetEmotion.audioTag,
        }),
      });

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        throw new Error(errJson.error || 'Preview failed.');
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      audio.play();
    } catch (err: any) {
      setErrorMessage(err.message || 'Preview generation failed.');
    } finally {
      setIsPreviewing(false);
      setPreviewEmotionId(null);
    }
  };

  const handleDeleteHistoryItem = (id: string) => {
    const updated = historyItems.filter(item => item.id !== id);
    setHistoryItems(updated);
    localStorage.setItem('tamil_tts_history', JSON.stringify(updated));
  };

  const handleClearHistory = () => {
    setHistoryItems([]);
    localStorage.removeItem('tamil_tts_history');
  };

  const handleReuseSettings = (item: GenerationHistoryItem) => {
    setText(item.fullText);
    setSelectedVoiceId(item.voiceId);
    setActiveVoiceName(item.voiceName);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Top Header */}
      <Header
        apiKey={apiKey}
        onSaveApiKey={(key) => {
          setApiKey(key);
          fetchVoicesList();
        }}
        selectedModel={ttsSettings.model_id}
      />

      {/* Alert Banners */}
      {(errorMessage || successMessage) && (
        <div className="max-w-7xl mx-auto w-full px-4 pt-4">
          {errorMessage && (
            <div className="p-3 bg-rose-500/15 border border-rose-500/30 rounded-xl text-rose-300 text-xs flex items-center justify-between shadow-lg">
              <div className="flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
                <span>{errorMessage}</span>
              </div>
              <button onClick={() => setErrorMessage(null)} className="text-rose-400 hover:text-rose-200">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
          {successMessage && (
            <div className="p-3 bg-emerald-500/15 border border-emerald-500/30 rounded-xl text-emerald-300 text-xs flex items-center justify-between shadow-lg">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>{successMessage}</span>
              </div>
              <button onClick={() => setSuccessMessage(null)} className="text-emerald-400 hover:text-emerald-200">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Main Workspace Layout */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Column: Voice + Emotion + Templates (4 cols) */}
        <div className="lg:col-span-4 space-y-5">
          <VoiceSelector
            voices={voices}
            selectedVoiceId={selectedVoiceId}
            onSelectVoice={handleSelectVoice}
            isLoadingVoices={isLoadingVoices}
          />

          <TemplateSelector
            selectedTemplateId={selectedTemplate?.id}
            onSelectTemplate={handleSelectTemplate}
          />

          <EmotionGrid
            selectedEmotionId={selectedEmotion.id}
            onSelectEmotion={handleSelectEmotion}
            onPreviewEmotion={handlePreviewSample}
            isPreviewingId={previewEmotionId}
          />
        </div>

        {/* Center Column: Text Editor (5 cols) */}
        <div className="lg:col-span-5 flex flex-col space-y-5">
          <TextEditor
            text={text}
            onChangeText={setText}
            onGenerate={handleGenerateAudio}
            onPreview={() => handlePreviewSample()}
            isGenerating={isGenerating}
            isPreviewing={isPreviewing}
          />
        </div>

        {/* Right Column: Settings + Pause Controls (3 cols) */}
        <div className="lg:col-span-3 space-y-5">
          <PauseSettingsPanel
            settings={pauseSettings}
            onChangeSettings={setPauseSettings}
          />

          <TTSSettingsPanel
            settings={ttsSettings}
            onChangeSettings={setTTSSettings}
          />
        </div>
      </main>

      {/* Bottom Sticky Player & History Bar */}
      <footer className="sticky bottom-0 z-30 bg-slate-950/90 backdrop-blur-md border-t border-slate-800/80 p-4 lg:p-6 space-y-4">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7">
            <AudioPlayer
              audioUrl={audioUrl}
              voiceName={activeVoiceName}
              emotionName={selectedEmotion.name}
              templateName={selectedTemplate?.name}
              modelId={ttsSettings.model_id}
              speed={ttsSettings.speed}
              stability={ttsSettings.stability}
              pauseMode={pauseSettings.mode}
            />
          </div>

          <div className="lg:col-span-5">
            <GenerationHistory
              items={historyItems}
              onPlayItem={(item) => setAudioUrl(item.audioUrl)}
              onReuseSettings={handleReuseSettings}
              onDeleteItem={handleDeleteHistoryItem}
              onClearHistory={handleClearHistory}
            />
          </div>
        </div>
      </footer>
    </div>
  );
}
