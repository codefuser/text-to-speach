import { NextRequest, NextResponse } from 'next/server';
import { generateSegmentAudio, resolveApiKey, ElevenLabsError, FALLBACK_LIAM_VOICE_ID } from '@/lib/elevenlabs';
import { parseTextSegments, calculateSmartPauseMs, buildSegmentApiText } from '@/lib/pause-engine';
import { mergeAudioChunks, estimateAudioDuration, AudioChunk } from '@/lib/audio-merger';
import { EMOTION_PRESETS, TEMPLATE_STYLES } from '@/lib/templates';
import { TTSSettings, PauseSettings } from '@/types';

export async function POST(req: NextRequest) {
  try {
    const customApiKey = req.headers.get('x-api-key') || undefined;
    const apiKey = resolveApiKey(customApiKey);

    if (!apiKey) {
      return NextResponse.json(
        {
          error: 'Missing ElevenLabs API Key. Configure ELEVENLABS_API_KEY in server environment or UI settings.',
          code: 'MISSING_API_KEY',
        },
        { status: 401 }
      );
    }

    const body = await req.json();
    const {
      text = '',
      voice_id = FALLBACK_LIAM_VOICE_ID,
      emotion_id = 'normal',
      template_id,
      tts_settings = {},
      pause_settings = {},
    } = body;

    if (!text || text.trim().length === 0) {
      return NextResponse.json(
        { error: 'Input Tamil text cannot be empty.', code: 'EMPTY_TEXT' },
        { status: 400 }
      );
    }

    // Resolve active emotion audio tag & guidance
    const selectedEmotion = EMOTION_PRESETS.find(e => e.id === emotion_id) || EMOTION_PRESETS[0];
    const selectedTemplate = TEMPLATE_STYLES.find(t => t.id === template_id);

    // Build consolidated TTS settings
    const mergedTTSSettings: TTSSettings = {
      model_id: tts_settings.model_id || 'eleven_v3',
      stability: typeof tts_settings.stability === 'number' ? tts_settings.stability : selectedEmotion.settingsOverride?.stability ?? 0.5,
      similarity_boost: typeof tts_settings.similarity_boost === 'number' ? tts_settings.similarity_boost : 0.75,
      style: typeof tts_settings.style === 'number' ? tts_settings.style : 0.0,
      use_speaker_boost: true,
      speed: typeof tts_settings.speed === 'number' ? tts_settings.speed : selectedEmotion.settingsOverride?.speed ?? 1.0,
      output_format: tts_settings.output_format || 'mp3_44100_128',
      language: 'ta',
      customPrompt: tts_settings.customPrompt,
    };

    // Build consolidated Pause settings
    const mergedPauseSettings: PauseSettings = {
      mode: pause_settings.mode || 'smart',
      smartPreset: pause_settings.smartPreset || 'normal',
      multiplier: typeof pause_settings.multiplier === 'number' ? pause_settings.multiplier : 1.0,
      minPauseMs: typeof pause_settings.minPauseMs === 'number' ? pause_settings.minPauseMs : 800,
      maxPauseMs: typeof pause_settings.maxPauseMs === 'number' ? pause_settings.maxPauseMs : 6000,
      fixedPauseMs: typeof pause_settings.fixedPauseMs === 'number' ? pause_settings.fixedPauseMs : 1500,
    };

    // Determine audio tag to apply
    let effectiveAudioTag = selectedEmotion.audioTag;
    if (selectedTemplate && selectedTemplate.audioTag) {
      effectiveAudioTag = selectedTemplate.audioTag;
    }

    // Step 1: Parse Tamil text into segments by '|'
    const segments = parseTextSegments(text);

    if (segments.length === 0) {
      return NextResponse.json(
        { error: 'Text does not contain any valid speakable segments.', code: 'NO_VALID_SEGMENTS' },
        { status: 400 }
      );
    }

    // Limit maximum segments per request to prevent accidental huge quota consumption
    if (segments.length > 50) {
      return NextResponse.json(
        { error: 'Text contains too many "|" pause segments (maximum 50 segments per generation).', code: 'TOO_MANY_SEGMENTS' },
        { status: 400 }
      );
    }

    const audioChunks: AudioChunk[] = [];
    const isPcmFormat = mergedTTSSettings.output_format.startsWith('pcm');

    // Step 2: Generate audio for each segment & calculate smart pauses
    for (let i = 0; i < segments.length; i++) {
      const seg = segments[i];

      // Build Eleven v3 API prompt with audio tags (internal transformation, user text remains untouched)
      const apiText = buildSegmentApiText(seg.text, effectiveAudioTag, mergedTTSSettings.customPrompt);

      // Call ElevenLabs API for segment audio
      const segmentBuffer = await generateSegmentAudio(apiKey, voice_id, apiText, mergedTTSSettings);

      // Estimate generated speech duration for smart pause calculation
      const durationSec = estimateAudioDuration(segmentBuffer, isPcmFormat ? 'pcm' : 'mp3');

      // Calculate pause duration after this segment if pause is active & segment has trailing pause
      let pauseMs = 0;
      if (seg.hasTrailingPause && mergedPauseSettings.mode !== 'off') {
        pauseMs = calculateSmartPauseMs(durationSec, seg.wordCount, mergedPauseSettings);
      }

      audioChunks.push({
        speechBuffer: segmentBuffer,
        speechDurationSec: durationSec,
        silenceMsAfter: pauseMs,
      });
    }

    // Step 3: Merge audio segments and silences into a single final audio file
    const { mergedBuffer, totalDurationSec, mimeType } = mergeAudioChunks(audioChunks, isPcmFormat);

    // Return final concatenated audio buffer with metadata headers
    const headers = new Headers();
    headers.set('Content-Type', mimeType);
    headers.set('Content-Length', mergedBuffer.length.toString());
    headers.set('X-Total-Duration', totalDurationSec.toFixed(2));
    headers.set('X-Segment-Count', segments.length.toString());

    return new NextResponse(new Uint8Array(mergedBuffer), {
      status: 200,
      headers,
    });
  } catch (err: any) {
    const status = err instanceof ElevenLabsError ? err.statusCode || 500 : 500;
    return NextResponse.json(
      {
        error: err.message || 'Audio generation failed.',
        code: err.code || 'GENERATION_FAILED',
      },
      { status }
    );
  }
}
