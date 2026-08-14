import { parseTextSegments, calculateSmartPauseMs, buildSegmentApiText } from '../src/lib/pause-engine.ts';
import { EMOTION_PRESETS, TEMPLATE_STYLES } from '../src/lib/templates.ts';
import { createPcmSilence, createMp3Silence, estimateAudioDuration, createWavHeader, mergeAudioChunks } from '../src/lib/audio-merger.ts';

console.log('=== STARTING TAMIL AI VOICE GENERATOR TEST SUITE ===');

// Test 1: Normal Tamil sentence
const t1Text = 'நான் இந்த தமிழ் உரையை தெளிவாக கூறுகிறேன்.';
const t1Segs = parseTextSegments(t1Text);
console.log('Test 1 (Normal Tamil sentence):', t1Segs.length === 1 && !t1Segs[0].hasTrailingPause ? 'PASSED' : 'FAILED', t1Segs);

// Test 2: Tamil sentence with '|'
const t2Text = 'நான் தேவனுடைய வார்த்தைக்கு கீழ்ப்படிந்து நடப்பேன் |';
const t2Segs = parseTextSegments(t2Text);
console.log('Test 2 (Tamil sentence with |):', t2Segs.length === 1 && t2Segs[0].hasTrailingPause ? 'PASSED' : 'FAILED', t2Segs);

// Test 3: Multiple '|' separators
const t3Text = 'நான் தேவனுடைய வார்த்தைக்கு கீழ்ப்படிந்து நடப்பேன் | என் வாழ்க்கையை தேவனுக்கு அர்ப்பணிக்கிறேன் | சத்தியத்தில் நிலைத்திருப்பேன் |';
const t3Segs = parseTextSegments(t3Text);
console.log('Test 3 (Multiple | separators):', t3Segs.length === 3 && t3Segs.every(s => s.hasTrailingPause) ? 'PASSED' : 'FAILED', t3Segs);

// Test 4: Church pledge style
const churchPledge = TEMPLATE_STYLES.find(t => t.id === 'church_pledge');
console.log('Test 4 (Church Pledge Style Config):', churchPledge && churchPledge.defaultPauseSettings?.multiplier === 1.25 ? 'PASSED' : 'FAILED', churchPledge);

// Test 5: Stage speech style
const stageSpeech = TEMPLATE_STYLES.find(t => t.id === 'stage_speech');
console.log('Test 5 (Stage Speech Style Config):', stageSpeech && stageSpeech.id === 'stage_speech' ? 'PASSED' : 'FAILED', stageSpeech);

// Test 6: Pattimandram style
const pattimandram = TEMPLATE_STYLES.find(t => t.id === 'pattimandram_speech');
console.log('Test 6 (Pattimandram Style Config):', pattimandram && pattimandram.speed === 1.1 ? 'PASSED' : 'FAILED', pattimandram);

// Test 7: Seminar style
const seminar = TEMPLATE_STYLES.find(t => t.id === 'seminar_speech');
console.log('Test 7 (Seminar Style Config):', seminar && seminar.stability === 0.75 ? 'PASSED' : 'FAILED', seminar);

// Test 8: Emotion presets check
console.log('Test 8 (Emotional Presets Count):', EMOTION_PRESETS.length >= 30 ? 'PASSED' : 'FAILED', `Count: ${EMOTION_PRESETS.length}`);

// Test 9 & 10: Smart pause calculation
const pauseSettings = { mode: 'smart', smartPreset: 'normal', multiplier: 1.0, minPauseMs: 800, maxPauseMs: 6000, fixedPauseMs: 1500 };
const calculatedPauseMs = calculateSmartPauseMs(3.2, 7, pauseSettings);
console.log('Test 9 (Smart Pause Algorithm):', calculatedPauseMs === 3200 ? 'PASSED' : 'FAILED', `Calculated: ${calculatedPauseMs}ms`);

// Test 11: Silence generation & audio merging
const speechBuf = Buffer.alloc(16000 * 2); // 2s simulated 16-bit mono 8kHz audio
const chunks = [{ speechBuffer: speechBuf, speechDurationSec: 2.0, silenceMsAfter: 1500 }];
const merged = mergeAudioChunks(chunks, true);
console.log('Test 11 (Audio Silence Merging):', merged.mergedBuffer.length > speechBuf.length && merged.mimeType === 'audio/wav' ? 'PASSED' : 'FAILED', `Merged Size: ${merged.mergedBuffer.length} bytes`);

// Test 12: Empty input handling
const emptySegs = parseTextSegments('  |  ');
console.log('Test 12 (Empty/Whitespace Separators Handling):', emptySegs.length === 0 ? 'PASSED' : 'FAILED', emptySegs);

console.log('=== ALL AUTOMATED ENGINE TESTS COMPLETED ===');
