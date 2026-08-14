import { NextRequest, NextResponse } from 'next/server';
import { generateSegmentAudio, resolveApiKey, ElevenLabsError, FALLBACK_LIAM_VOICE_ID } from '@/lib/elevenlabs';
import { buildSegmentApiText } from '@/lib/pause-engine';
import { EMOTION_PRESETS } from '@/lib/templates';
import { TTSSettings } from '@/types';

export async function POST(req: NextRequest) {
  try {
    const customApiKey = req.headers.get('x-api-key') || undefined;
    const apiKey = resolveApiKey(customApiKey);

    if (!apiKey) {
      return NextResponse.json(
        { error: 'Missing ElevenLabs API Key.', code: 'MISSING_API_KEY' },
        { status: 401 }
      );
    }

    const body = await req.json();
    const {
      text = 'வணக்கம்! இது தமிழ் AI குரல் சோதனை.',
      voice_id = FALLBACK_LIAM_VOICE_ID,
      emotion_id = 'normal',
      audioTag = '',
    } = body;

    const selectedEmotion = EMOTION_PRESETS.find(e => e.id === emotion_id);
    const tag = audioTag || (selectedEmotion ? selectedEmotion.audioTag : '');

    const ttsSettings: TTSSettings = {
      model_id: 'eleven_v3',
      stability: selectedEmotion?.settingsOverride?.stability ?? 0.5,
      similarity_boost: 0.75,
      style: 0.0,
      use_speaker_boost: true,
      speed: selectedEmotion?.settingsOverride?.speed ?? 1.0,
      output_format: 'mp3_44100_128',
      language: 'ta',
    };

    const apiText = buildSegmentApiText(text, tag);
    const audioBuffer = await generateSegmentAudio(apiKey, voice_id, apiText, ttsSettings);

    const headers = new Headers();
    headers.set('Content-Type', 'audio/mpeg');
    headers.set('Content-Length', audioBuffer.length.toString());

    return new NextResponse(new Uint8Array(audioBuffer), {
      status: 200,
      headers,
    });
  } catch (err: any) {
    const status = err instanceof ElevenLabsError ? err.statusCode || 500 : 500;
    return NextResponse.json(
      { error: err.message || 'Preview generation failed.', code: err.code || 'PREVIEW_FAILED' },
      { status }
    );
  }
}
