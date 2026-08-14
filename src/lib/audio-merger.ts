/**
 * Audio merging & silence generation library for node / server-side Next.js route handlers.
 * Supports concatenating PCM/WAV audio streams and MP3 frame buffers with exact silence insertion.
 */

// Helper to construct a standard 44-byte RIFF WAV header for 16-bit PCM audio
export function createWavHeader(dataLength: number, sampleRate = 44100, numChannels = 1, bitsPerSample = 16): Buffer {
  const header = Buffer.alloc(44);
  const blockAlign = numChannels * (bitsPerSample / 8);
  const byteRate = sampleRate * blockAlign;

  // RIFF identifier
  header.write('RIFF', 0);
  // File size minus 8
  header.writeUInt32LE(dataLength + 36, 4);
  // WAVE format
  header.write('WAVE', 8);
  // fmt subchunk
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16); // Subchunk1Size for PCM
  header.writeUInt16LE(1, 20); // AudioFormat = 1 (PCM)
  header.writeUInt16LE(numChannels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  // data subchunk
  header.write('data', 36);
  header.writeUInt32LE(dataLength, 40);

  return header;
}

// Generate zero-filled PCM silence buffer
export function createPcmSilence(durationMs: number, sampleRate = 44100, numChannels = 1, bitsPerSample = 16): Buffer {
  const bytesPerSecond = sampleRate * numChannels * (bitsPerSample / 8);
  const numBytes = Math.floor((durationMs / 1000) * bytesPerSecond);
  // Ensure byte count aligns with block alignment (2 bytes per sample for 16-bit mono)
  const blockAlign = numChannels * (bitsPerSample / 8);
  const alignedBytes = numBytes - (numBytes % blockAlign);
  return Buffer.alloc(Math.max(0, alignedBytes));
}

// Helper to estimate duration of an MP3 or PCM audio buffer in seconds
export function estimateAudioDuration(audioBuffer: Buffer, format = 'mp3'): number {
  if (!audioBuffer || audioBuffer.length === 0) return 0;

  // Check if buffer is WAV (starts with RIFF)
  if (audioBuffer.length >= 44 && audioBuffer.toString('utf8', 0, 4) === 'RIFF') {
    const dataSize = audioBuffer.readUInt32LE(40);
    const sampleRate = audioBuffer.readUInt32LE(24);
    const numChannels = audioBuffer.readUInt16LE(22);
    const bitsPerSample = audioBuffer.readUInt16LE(34);
    const bytesPerSecond = sampleRate * numChannels * (bitsPerSample / 8);
    if (bytesPerSecond > 0) {
      return dataSize / bytesPerSecond;
    }
  }

  // Fallback for 128kbps MP3 (128 kbps = 16000 bytes/sec)
  const bytesPerSecond = 16000;
  return audioBuffer.length / bytesPerSecond;
}

/**
 * Creates silent MP3 frames for a given duration in milliseconds (at 128kbps, 44.1kHz).
 * Standard silent MP3 frame is 417 bytes long representing 26.122 ms of audio.
 */
export function createMp3Silence(durationMs: number): Buffer {
  if (durationMs <= 0) return Buffer.alloc(0);

  // A minimal valid MPEG 1 Layer III silent frame header (44.1kHz 128kbps stereo/mono)
  // Header: 0xFF 0xFB 0x90 0x64 followed by silent main data
  const frameLength = 417;
  const msPerFrame = 26.1224;
  const numFrames = Math.max(1, Math.round(durationMs / msPerFrame));

  const frameBuffer = Buffer.alloc(frameLength);
  // MP3 Frame Header: Sync word + MPEG-1 Layer 3 + 128 kbps + 44.1 kHz + Padding
  frameBuffer[0] = 0xff;
  frameBuffer[1] = 0xfb;
  frameBuffer[2] = 0x90;
  frameBuffer[3] = 0x64;

  const totalBuffer = Buffer.alloc(numFrames * frameLength);
  for (let i = 0; i < numFrames; i++) {
    frameBuffer.copy(totalBuffer, i * frameLength);
  }

  return totalBuffer;
}

/**
 * Merges multiple speech audio buffers and silence buffers into a unified audio stream.
 */
export interface AudioChunk {
  speechBuffer: Buffer;
  speechDurationSec: number;
  silenceMsAfter: number;
}

export function mergeAudioChunks(chunks: AudioChunk[], isPcm = false): { mergedBuffer: Buffer; totalDurationSec: number; mimeType: string } {
  if (chunks.length === 0) {
    return { mergedBuffer: Buffer.alloc(0), totalDurationSec: 0, mimeType: 'audio/mpeg' };
  }

  if (isPcm) {
    // Process PCM raw audio and combine with RIFF header
    const pcmParts: Buffer[] = [];
    let totalPcmBytes = 0;

    for (const chunk of chunks) {
      // Strip 44-byte WAV header if present
      let rawPcm = chunk.speechBuffer;
      if (rawPcm.length >= 44 && rawPcm.toString('utf8', 0, 4) === 'RIFF') {
        rawPcm = rawPcm.subarray(44);
      }

      pcmParts.push(rawPcm);
      totalPcmBytes += rawPcm.length;

      if (chunk.silenceMsAfter > 0) {
        const silencePcm = createPcmSilence(chunk.silenceMsAfter);
        pcmParts.push(silencePcm);
        totalPcmBytes += silencePcm.length;
      }
    }

    const combinedPcm = Buffer.concat(pcmParts);
    const header = createWavHeader(totalPcmBytes, 44100, 1, 16);
    const finalWav = Buffer.concat([header, combinedPcm]);
    const totalDurationSec = totalPcmBytes / (44100 * 2);

    return {
      mergedBuffer: finalWav,
      totalDurationSec,
      mimeType: 'audio/wav',
    };
  }

  // Process MP3 bitstream concatenation
  const mp3Parts: Buffer[] = [];
  let totalDurationSec = 0;

  for (const chunk of chunks) {
    mp3Parts.push(chunk.speechBuffer);
    totalDurationSec += chunk.speechDurationSec;

    if (chunk.silenceMsAfter > 0) {
      const mp3Silence = createMp3Silence(chunk.silenceMsAfter);
      mp3Parts.push(mp3Silence);
      totalDurationSec += chunk.silenceMsAfter / 1000;
    }
  }

  const mergedMp3 = Buffer.concat(mp3Parts);
  return {
    mergedBuffer: mergedMp3,
    totalDurationSec,
    mimeType: 'audio/mpeg',
  };
}
