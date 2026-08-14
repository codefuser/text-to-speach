import { PauseSettings, TextSegment } from '../types/index';

/**
 * Splits Tamil text by '|' into distinct speech segments and cleans whitespace.
 */
export function parseTextSegments(rawText: string): TextSegment[] {
  if (!rawText || rawText.trim().length === 0) {
    return [];
  }

  // Check if text ends with '|'
  const hasGlobalTrailingPause = rawText.trim().endsWith('|');
  const parts = rawText.split('|');

  const segments: TextSegment[] = [];
  let validIndex = 1;

  for (let i = 0; i < parts.length; i++) {
    const rawPart = parts[i];
    const cleanedText = rawPart.trim();

    if (cleanedText.length === 0) {
      continue;
    }

    // Every segment except the last one has a trailing pause, or if text explicitly ended with '|'
    const isLastPart = (i === parts.length - 1);
    const hasTrailingPause = !isLastPart || hasGlobalTrailingPause;

    // Word count calculation for Tamil text (space-delimited tokens)
    const words = cleanedText.split(/\s+/).filter(Boolean);

    segments.push({
      id: validIndex++,
      text: cleanedText,
      formattedText: cleanedText,
      hasTrailingPause,
      wordCount: words.length,
      charCount: cleanedText.length,
    });
  }

  return segments;
}

/**
 * Calculates human response pause duration in milliseconds based on generated speech duration,
 * word count, multiplier slider, smart preset, and bounds.
 */
export function calculateSmartPauseMs(
  speechDurationSeconds: number,
  wordCount: number,
  settings: PauseSettings
): number {
  if (settings.mode === 'off') {
    return 0;
  }

  if (settings.mode === 'fixed') {
    return Math.max(0, settings.fixedPauseMs);
  }

  // Smart or Custom calculation mode
  let presetFactor = 1.0;
  if (settings.mode === 'smart') {
    switch (settings.smartPreset) {
      case 'short':
        presetFactor = 0.7;
        break;
      case 'normal':
        presetFactor = 1.0;
        break;
      case 'long':
        presetFactor = 1.35;
        break;
      case 'very_long':
        presetFactor = 1.7;
        break;
    }
  }

  // Effective multiplier combining preset factor and user slider multiplier
  const effectiveMultiplier = settings.multiplier * presetFactor;

  // Base raw pause derived from speech duration
  // e.g. 3.2s generated speech -> 3200ms * 0.75 * 1.0 = 2400ms pause
  let rawPauseMs = speechDurationSeconds * 1000 * effectiveMultiplier;

  // Word count guard: ensure very short phrases (1-2 words) don't get excessive pauses,
  // and long phrases get adequate time for congregational response.
  const estimatedMinWordPause = Math.max(600, wordCount * 250);
  rawPauseMs = Math.max(rawPauseMs, estimatedMinWordPause * effectiveMultiplier);

  // Clamp within bounds [minPauseMs, maxPauseMs]
  const minBound = Math.max(200, settings.minPauseMs);
  const maxBound = Math.min(15000, Math.max(minBound, settings.maxPauseMs));

  return Math.round(Math.min(Math.max(rawPauseMs, minBound), maxBound));
}

/**
 * Formats a text segment for Eleven v3 API by injecting audio tag directions.
 */
export function buildSegmentApiText(
  segmentText: string,
  audioTag: string,
  customPrompt?: string
): string {
  let result = segmentText.trim();

  // Insert Eleven v3 expressiveness tag if provided (e.g. "[calm]", "[excited]")
  if (audioTag && audioTag.trim().length > 0) {
    const cleanTag = audioTag.trim();
    if (!result.toLowerCase().startsWith(cleanTag.toLowerCase())) {
      result = `${cleanTag} ${result}`;
    }
  }

  return result;
}
