import { Voice, TTSSettings } from '../types/index';

export const ELEVENLABS_API_BASE = 'https://api.elevenlabs.io/v1';

// Default voice specification as required by prompt
export const DEFAULT_VOICE_NAME = 'Liam - Energetic, Social Media Creator';
export const DEFAULT_VOICE_SEARCH_TERM = 'Liam';
export const FALLBACK_LIAM_VOICE_ID = 'TX3LPaxmHKxFdv7VOQHJ'; // Standard ElevenLabs Liam ID fallback

export const DEFAULT_TTS_SETTINGS: TTSSettings = {
  model_id: 'eleven_v3',
  stability: 0.5,
  similarity_boost: 0.75,
  style: 0.0,
  use_speaker_boost: true,
  speed: 1.0,
  output_format: 'mp3_44100_128',
  language: 'ta',
};

/**
 * Resolves the secret ElevenLabs API key securely on the server.
 * Uses environment variable ELEVENLABS_API_KEY, or an passed request header key.
 */
export function resolveApiKey(clientProvidedKey?: string): string {
  const envKey = process.env.ELEVENLABS_API_KEY;
  if (envKey && envKey.trim().length > 0) {
    return envKey.trim();
  }
  if (clientProvidedKey && clientProvidedKey.trim().length > 0) {
    return clientProvidedKey.trim();
  }
  return '';
}

/**
 * Custom Error class for ElevenLabs API errors with clear user-facing messages.
 */
export class ElevenLabsError extends Error {
  statusCode?: number;
  code?: string;

  constructor(message: string, statusCode?: number, code?: string) {
    super(message);
    this.name = 'ElevenLabsError';
    this.statusCode = statusCode;
    this.code = code;
  }
}

/**
 * Fetches all available voices from ElevenLabs API and resolves Liam as default.
 */
export async function fetchVoices(apiKey: string): Promise<{ voices: Voice[]; defaultVoice: Voice }> {
  if (!apiKey) {
    throw new ElevenLabsError('ElevenLabs API Key is missing. Please set ELEVENLABS_API_KEY in your environment or settings.', 401, 'MISSING_API_KEY');
  }

  try {
    const response = await fetch(`${ELEVENLABS_API_BASE}/voices`, {
      headers: {
        'xi-api-key': apiKey,
        'Content-Type': 'application/json',
      },
      next: { revalidate: 300 }, // Cache for 5 mins
    });

    if (!response.ok) {
      const errText = await response.text();
      // If API key is restricted without voices_read permission, return curated default voice catalog
      if (errText.includes('missing_permissions') || errText.includes('voices_read')) {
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
        return {
          voices: [defaultLiam],
          defaultVoice: defaultLiam,
        };
      }
      handleApiError(response.status, errText);
    }

    const data = await response.json();
    const rawVoices = data.voices || [];

    const formattedVoices: Voice[] = rawVoices.map((v: any) => {
      const name = v.name || 'Unnamed Voice';
      const category = v.category || 'generated';
      const labels = v.labels || {};
      const description = labels.description || v.description || `${category} voice`;
      const gender = (labels.gender || v.gender || 'neutral').toLowerCase();
      const accent = labels.accent || labels['use case'] || 'multilingual';

      // Check if voice is Tamil compatible (has Tamil/multilingual tag or eleven_v3 support)
      const isTamilCompatible =
        name.toLowerCase().includes('liam') ||
        accent.toLowerCase().includes('tamil') ||
        accent.toLowerCase().includes('indian') ||
        accent.toLowerCase().includes('multilingual') ||
        category === 'premade' ||
        category === 'professional';

      return {
        voice_id: v.voice_id,
        name,
        category,
        description,
        gender: gender as any,
        accent,
        preview_url: v.preview_url,
        labels,
        high_quality_base_model_ids: v.high_quality_base_model_ids,
        is_tamil_compatible: isTamilCompatible,
      };
    });

    // Find Liam dynamically
    let liamVoice = formattedVoices.find(
      v => v.name.toLowerCase().includes('liam') || v.voice_id === FALLBACK_LIAM_VOICE_ID
    );

    if (!liamVoice) {
      // If API did not return Liam, create default Liam entry pointing to fallback ID
      liamVoice = {
        voice_id: FALLBACK_LIAM_VOICE_ID,
        name: DEFAULT_VOICE_NAME,
        category: 'premade',
        description: 'Energetic, Social Media Creator - Ideal for Tamil dynamic speech',
        gender: 'male',
        accent: 'American / Multilingual',
        is_default: true,
        is_tamil_compatible: true,
      };
      formattedVoices.unshift(liamVoice);
    } else {
      liamVoice.is_default = true;
      liamVoice.name = DEFAULT_VOICE_NAME;
    }

    // Sort voices to place Liam at top and prioritize Tamil-compatible voices
    formattedVoices.sort((a, b) => {
      if (a.voice_id === liamVoice!.voice_id) return -1;
      if (b.voice_id === liamVoice!.voice_id) return 1;
      if (a.is_tamil_compatible && !b.is_tamil_compatible) return -1;
      if (!a.is_tamil_compatible && b.is_tamil_compatible) return 1;
      return a.name.localeCompare(b.name);
    });

    return {
      voices: formattedVoices,
      defaultVoice: liamVoice,
    };
  } catch (err: any) {
    if (err instanceof ElevenLabsError) throw err;
    throw new ElevenLabsError(`Failed to fetch voices from ElevenLabs: ${err.message || err}`, 500);
  }
}

/**
 * Generates audio for a single text segment using ElevenLabs TTS API.
 */
export async function generateSegmentAudio(
  apiKey: string,
  voiceId: string,
  text: string,
  settings: TTSSettings
): Promise<Buffer> {
  if (!apiKey) {
    throw new ElevenLabsError('Missing ElevenLabs API Key.', 401, 'MISSING_API_KEY');
  }

  if (!text || text.trim().length === 0) {
    throw new ElevenLabsError('Text content cannot be empty.', 400, 'EMPTY_TEXT');
  }

  const endpoint = `${ELEVENLABS_API_BASE}/text-to-speech/${voiceId}?output_format=${settings.output_format || 'mp3_44100_128'}`;

  // Map settings to ElevenLabs API body
  const payload = {
    text,
    model_id: settings.model_id || 'eleven_v3',
    voice_settings: {
      stability: Math.max(0, Math.min(1, settings.stability)),
      similarity_boost: Math.max(0, Math.min(1, settings.similarity_boost)),
      style: Math.max(0, Math.min(1, settings.style)),
      use_speaker_boost: settings.use_speaker_boost,
      speed: Math.max(0.7, Math.min(1.2, settings.speed)),
    },
  };

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'xi-api-key': apiKey,
        'Content-Type': 'application/json',
        'Accept': 'audio/mpeg, audio/wav',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errText = await response.text();
      handleApiError(response.status, errText);
    }

    const arrayBuffer = await response.arrayBuffer();
    return Buffer.from(arrayBuffer);
  } catch (err: any) {
    if (err instanceof ElevenLabsError) throw err;
    throw new ElevenLabsError(`Audio generation failed: ${err.message || err}`, 500);
  }
}

/**
 * Handles ElevenLabs error status codes with clean error messaging.
 */
function handleApiError(status: number, errorText: string) {
  let message = `ElevenLabs API error (Status ${status})`;
  let code = 'API_ERROR';

  try {
    const parsed = JSON.parse(errorText);
    if (parsed.detail?.message) {
      message = parsed.detail.message;
    } else if (parsed.detail) {
      message = typeof parsed.detail === 'string' ? parsed.detail : JSON.stringify(parsed.detail);
    }
  } catch (_) {
    if (errorText) message = errorText;
  }

  if (status === 401) {
    message = 'Invalid or expired ElevenLabs API Key. Please check your key.';
    code = 'INVALID_API_KEY';
  } else if (status === 429) {
    message = 'ElevenLabs rate limit or quota exceeded. Please check your account quota.';
    code = 'QUOTA_EXCEEDED';
  } else if (status === 400) {
    if (message.toLowerCase().includes('model')) {
      message = 'Selected ElevenLabs model (e.g. eleven_v3) is not supported for this voice or account tier.';
      code = 'INVALID_MODEL';
    }
  }

  throw new ElevenLabsError(message, status, code);
}
