import { NextRequest, NextResponse } from 'next/server';
import { fetchVoices, resolveApiKey, ElevenLabsError } from '@/lib/elevenlabs';

export async function GET(req: NextRequest) {
  try {
    const customApiKey = req.headers.get('x-api-key') || undefined;
    const apiKey = resolveApiKey(customApiKey);

    if (!apiKey) {
      return NextResponse.json(
        {
          error: 'Missing ElevenLabs API Key. Please provide it in environment variable ELEVENLABS_API_KEY or UI settings.',
          code: 'MISSING_API_KEY',
        },
        { status: 401 }
      );
    }

    const { voices, defaultVoice } = await fetchVoices(apiKey);

    return NextResponse.json({
      success: true,
      defaultVoice,
      voices,
    });
  } catch (err: any) {
    const status = err instanceof ElevenLabsError ? err.statusCode || 500 : 500;
    return NextResponse.json(
      {
        error: err.message || 'Failed to fetch ElevenLabs voices.',
        code: err.code || 'VOICES_FETCH_FAILED',
      },
      { status }
    );
  }
}
