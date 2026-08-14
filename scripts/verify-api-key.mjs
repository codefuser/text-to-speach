const apiKey = 'sk_c66e5f948617d28b8b9b37dabc9a0b819ad511b8f9400b83';
const voiceId = 'TX3LPaxmHKxFdv7VOQHJ'; // Liam

console.log('Testing TTS generation with fallback Liam voice ID...');
const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
  method: 'POST',
  headers: {
    'xi-api-key': apiKey,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    text: 'வணக்கம்! இது தமிழ் AI குரல் சோதனை.',
    model_id: 'eleven_v3',
    voice_settings: {
      stability: 0.5,
      similarity_boost: 0.75,
      style: 0.0,
      use_speaker_boost: true,
      speed: 1.0,
    },
  }),
});

console.log('TTS Status:', res.status);
if (res.ok) {
  const buf = await res.arrayBuffer();
  console.log(`SUCCESS! Generated real speech audio bytes: ${buf.byteLength} bytes.`);
} else {
  console.log('TTS Error Response:', await res.text());
}
