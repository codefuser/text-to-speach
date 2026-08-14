import { EmotionPreset, TemplateStyle } from '../types/index';

export const EMOTION_PRESETS: EmotionPreset[] = [
  {
    id: 'normal',
    name: 'Normal',
    description: 'Standard natural voice delivery without explicit audio tags',
    category: 'general',
    audioTag: '',
    settingsOverride: { stability: 0.5, speed: 1.0 },
    deliveryGuidance: 'Natural tone suitable for general content.'
  },
  {
    id: 'natural',
    name: 'Natural',
    description: 'Smooth, conversational Tamil accent and cadence',
    category: 'general',
    audioTag: '[natural speech]',
    settingsOverride: { stability: 0.55, speed: 1.0 },
    deliveryGuidance: 'Spoken naturally as in daily conversation.'
  },
  {
    id: 'calm',
    name: 'Calm',
    description: 'Relaxed, peaceful delivery with steady pacing',
    category: 'general',
    audioTag: '[calm]',
    settingsOverride: { stability: 0.7, speed: 0.95 },
    deliveryGuidance: 'Peaceful and soothing tone.'
  },
  {
    id: 'soft',
    name: 'Soft',
    description: 'Gentle, quiet, and tender articulation',
    category: 'general',
    audioTag: '[softly spoken]',
    settingsOverride: { stability: 0.65, speed: 0.92 },
    deliveryGuidance: 'Spoken softly with gentle breath control.'
  },
  {
    id: 'warm',
    name: 'Warm',
    description: 'Welcoming, kind, and affectionate cadence',
    category: 'general',
    audioTag: '[warmly]',
    settingsOverride: { stability: 0.6, speed: 0.97 },
    deliveryGuidance: 'Heartfelt, welcoming tone.'
  },
  {
    id: 'friendly',
    name: 'Friendly',
    description: 'Approachable, upbeat, and social voice tone',
    category: 'general',
    audioTag: '[friendly]',
    settingsOverride: { stability: 0.5, speed: 1.02 },
    deliveryGuidance: 'Warm, enthusiastic, and engaging.'
  },
  {
    id: 'happy',
    name: 'Happy',
    description: 'Cheerful, positive, and smiling vocal cadence',
    category: 'expressive',
    audioTag: '[happily]',
    settingsOverride: { stability: 0.45, speed: 1.05 },
    deliveryGuidance: 'Joyful inflection with upbeat pace.'
  },
  {
    id: 'joyful',
    name: 'Joyful',
    description: 'Celebratory and vibrant emotional expression',
    category: 'expressive',
    audioTag: '[joyfully]',
    settingsOverride: { stability: 0.4, speed: 1.08 },
    deliveryGuidance: 'Exuberant and delighted tone.'
  },
  {
    id: 'excited',
    name: 'Excited',
    description: 'High-energy, dynamic, and passionate speech',
    category: 'expressive',
    audioTag: '[excited]',
    settingsOverride: { stability: 0.35, speed: 1.12 },
    deliveryGuidance: 'Vibrant, fast-paced, high energy.'
  },
  {
    id: 'energetic',
    name: 'Energetic',
    description: 'Vivid social media content creator pacing',
    category: 'expressive',
    audioTag: '[energetic voice]',
    settingsOverride: { stability: 0.35, speed: 1.15 },
    deliveryGuidance: 'Dynamic punchy delivery for digital content.'
  },
  {
    id: 'powerful',
    name: 'Powerful',
    description: 'Strong, resounding, and impactful vocal projection',
    category: 'speech',
    audioTag: '[powerful delivery]',
    settingsOverride: { stability: 0.65, speed: 1.05 },
    deliveryGuidance: 'Resonant and commanding auditorium volume.'
  },
  {
    id: 'serious',
    name: 'Serious',
    description: 'Sober, deliberate, and grave vocal presentation',
    category: 'formal',
    audioTag: '[serious tone]',
    settingsOverride: { stability: 0.75, speed: 0.9 },
    deliveryGuidance: 'Solemn and clear articulation.'
  },
  {
    id: 'authoritative',
    name: 'Authoritative',
    description: 'Commanding, firm, and expert presence',
    category: 'formal',
    audioTag: '[authoritative voice]',
    settingsOverride: { stability: 0.7, speed: 0.95 },
    deliveryGuidance: 'Firm, decisive, and confident speech.'
  },
  {
    id: 'emotional',
    name: 'Emotional',
    description: 'Deeply expressive, feeling, and moving cadence',
    category: 'expressive',
    audioTag: '[emotional voice]',
    settingsOverride: { stability: 0.4, speed: 0.9 },
    deliveryGuidance: 'Passionate and moving vocal inflection.'
  },
  {
    id: 'sad',
    name: 'Sad',
    description: 'Sorrowful, reflective, and subdued emotional tone',
    category: 'expressive',
    audioTag: '[sad tone]',
    settingsOverride: { stability: 0.65, speed: 0.85 },
    deliveryGuidance: 'Muted, mournful pace.'
  },
  {
    id: 'prayful',
    name: 'Prayerful',
    description: 'Reverent, sacred, humble, and spiritual delivery',
    category: 'formal',
    audioTag: '[prayerfully and reverently]',
    settingsOverride: { stability: 0.8, speed: 0.88 },
    deliveryGuidance: 'Spoken humbly with reverence and spiritual depth.'
  },
  {
    id: 'inspirational',
    name: 'Inspirational',
    description: 'Uplifting, encouraging, and visionary delivery',
    category: 'speech',
    audioTag: '[inspirational speech]',
    settingsOverride: { stability: 0.5, speed: 1.0 },
    deliveryGuidance: 'Uplifting tone inspiring hope and faith.'
  },
  {
    id: 'motivational',
    name: 'Motivational',
    description: 'High-drive, persuasive, and rousing public speaking style',
    category: 'speech',
    audioTag: '[motivational tone]',
    settingsOverride: { stability: 0.45, speed: 1.08 },
    deliveryGuidance: 'Rousing and action-oriented.'
  },
  {
    id: 'angry',
    name: 'Angry',
    description: 'Intense, forceful, and indignant vocal emotion',
    category: 'expressive',
    audioTag: '[indignantly]',
    settingsOverride: { stability: 0.3, speed: 1.1 },
    deliveryGuidance: 'Intense and sharp emphasis.'
  },
  {
    id: 'urgent',
    name: 'Urgent',
    description: 'Pressing, quick, and important notification style',
    category: 'expressive',
    audioTag: '[urgently spoken]',
    settingsOverride: { stability: 0.4, speed: 1.15 },
    deliveryGuidance: 'Rapid and immediate call to attention.'
  },
  {
    id: 'dramatic',
    name: 'Dramatic',
    description: 'Theatric, suspenseful, and storytelling pauses',
    category: 'expressive',
    audioTag: '[dramatically]',
    settingsOverride: { stability: 0.45, speed: 0.9 },
    deliveryGuidance: 'Emphasized pauses and cinematic inflections.'
  },
  {
    id: 'storytelling',
    name: 'Storytelling',
    description: 'Captivating narrative voice with rich vocal texture',
    category: 'expressive',
    audioTag: '[storytelling narrative tone]',
    settingsOverride: { stability: 0.5, speed: 0.95 },
    deliveryGuidance: 'Engaging, expressive narrative pacing.'
  },
  {
    id: 'whisper',
    name: 'Whisper',
    description: 'Quiet, whispered, intimate voice stream',
    category: 'expressive',
    audioTag: '[whispering]',
    settingsOverride: { stability: 0.6, speed: 0.88 },
    deliveryGuidance: 'Spoken softly in a whisper.'
  },
  {
    id: 'gentle',
    name: 'Gentle',
    description: 'Kind, caring, and soothing vocal quality',
    category: 'general',
    audioTag: '[gentle voice]',
    settingsOverride: { stability: 0.7, speed: 0.92 },
    deliveryGuidance: 'Tender and nurturing articulation.'
  },
  {
    id: 'thoughtful',
    name: 'Thoughtful',
    description: 'Contemplative, wise, and reflective speech',
    category: 'general',
    audioTag: '[thoughtfully]',
    settingsOverride: { stability: 0.65, speed: 0.9 },
    deliveryGuidance: 'Paced deliberately with reflective pauses.'
  },
  {
    id: 'respectful',
    name: 'Respectful',
    description: 'Polite, honorific, and ceremonial Tamil style',
    category: 'formal',
    audioTag: '[respectfully spoken]',
    settingsOverride: { stability: 0.75, speed: 0.92 },
    deliveryGuidance: 'Formal, polite, and honoring cadence.'
  },
  {
    id: 'formal',
    name: 'Formal',
    description: 'Official, standardized, and structured delivery',
    category: 'formal',
    audioTag: '[formal Tamil delivery]',
    settingsOverride: { stability: 0.8, speed: 0.95 },
    deliveryGuidance: 'Clean, clear official broadcast tone.'
  },
  {
    id: 'announcement',
    name: 'Announcement',
    description: 'Public address system clarity and resonance',
    category: 'formal',
    audioTag: '[public announcement system]',
    settingsOverride: { stability: 0.75, speed: 1.0 },
    deliveryGuidance: 'Clear, resonant PA announcement.'
  },
  {
    id: 'teaching',
    name: 'Teaching',
    description: 'Educational, clear, patient, and instructional cadence',
    category: 'formal',
    audioTag: '[instructional teacher tone]',
    settingsOverride: { stability: 0.7, speed: 0.9 },
    deliveryGuidance: 'Articulate educational delivery.'
  },
  {
    id: 'stage_speech',
    name: 'Stage Speech',
    description: 'Auditorium public address with grand Tamil cadence',
    category: 'speech',
    audioTag: '[oratorical stage speech]',
    settingsOverride: { stability: 0.6, speed: 1.05 },
    deliveryGuidance: 'Grand oratorical stage presence.'
  },
  {
    id: 'seminar_speech',
    name: 'Seminar Speech',
    description: 'Academic seminar presentation with expert clarity',
    category: 'speech',
    audioTag: '[academic presentation style]',
    settingsOverride: { stability: 0.75, speed: 0.98 },
    deliveryGuidance: 'Structured academic presentation.'
  },
  {
    id: 'pattimandram',
    name: 'Debate / Pattimandram',
    description: 'Traditional Tamil debate style with witty and energetic rhythm',
    category: 'speech',
    audioTag: '[spirited Tamil pattimandram debate style]',
    settingsOverride: { stability: 0.4, speed: 1.1 },
    deliveryGuidance: 'Rhythmic, witty, high-energy Tamil debate style.'
  },
  {
    id: 'church_meeting',
    name: 'Church Meeting',
    description: 'Congregational leader addressing the assembly',
    category: 'formal',
    audioTag: '[reverent church leader voice]',
    settingsOverride: { stability: 0.75, speed: 0.92 },
    deliveryGuidance: 'Warm, respectful congregational lead.'
  },
  {
    id: 'church_pledge',
    name: 'Church Pledge',
    description: 'Solemn declaration suited for call-and-response pledges',
    category: 'formal',
    audioTag: '[solemn covenant declaration]',
    settingsOverride: { stability: 0.85, speed: 0.88 },
    deliveryGuidance: 'Clear, solemn declaration with distinct pause breaks.'
  },
  {
    id: 'public_announcement',
    name: 'Public Announcement',
    description: 'Civic or congregational bulletin speech',
    category: 'formal',
    audioTag: '[broadcast announcement tone]',
    settingsOverride: { stability: 0.8, speed: 1.02 },
    deliveryGuidance: 'Direct, clear, broadcast style.'
  }
];

export const TEMPLATE_STYLES: TemplateStyle[] = [
  {
    id: 'church_pledge',
    name: 'Church Pledge',
    description: 'Call-and-response pledge with smart human repetition pauses',
    category: 'church',
    stability: 0.85,
    speed: 0.88,
    audioTag: '[solemn covenant pledge]',
    deliveryInstruction: 'Speak solemnly and clearly like a church leader reading a pledge.',
    defaultPauseSettings: { mode: 'smart', multiplier: 1.25, minPauseMs: 1500, maxPauseMs: 7000 }
  },
  {
    id: 'church_meeting',
    name: 'Church Meeting',
    description: 'Warm, respectful leader addressing church gathering',
    category: 'church',
    stability: 0.75,
    speed: 0.92,
    audioTag: '[reverent pastor speech]',
    deliveryInstruction: 'Addressing church assembly with grace and reverence.',
    defaultPauseSettings: { mode: 'smart', multiplier: 1.0, minPauseMs: 1000, maxPauseMs: 5000 }
  },
  {
    id: 'church_announcement',
    name: 'Church Announcement',
    description: 'Clear, welcoming bulletin reading for Sunday service',
    category: 'church',
    stability: 0.7,
    speed: 0.95,
    audioTag: '[welcoming church notice]',
    deliveryInstruction: 'Clear and cheerful announcement tone.',
    defaultPauseSettings: { mode: 'smart', multiplier: 0.85, minPauseMs: 800, maxPauseMs: 4000 }
  },
  {
    id: 'prayer',
    name: 'Prayer',
    description: 'Sacred, humble, and reverent spiritual supplication',
    category: 'church',
    stability: 0.88,
    speed: 0.85,
    audioTag: '[prayerful supplication]',
    deliveryInstruction: 'Spoken humbly with deep spiritual resonance.',
    defaultPauseSettings: { mode: 'smart', multiplier: 1.1, minPauseMs: 1200, maxPauseMs: 5000 }
  },
  {
    id: 'bible_reading',
    name: 'Bible Reading',
    description: 'Articulate, respectful scripture narration',
    category: 'church',
    stability: 0.8,
    speed: 0.9,
    audioTag: '[reverent scripture reading]',
    deliveryInstruction: 'Clear classical Tamil scripture pronunciation.',
    defaultPauseSettings: { mode: 'smart', multiplier: 1.0, minPauseMs: 1000, maxPauseMs: 4500 }
  },
  {
    id: 'sermon',
    name: 'Sermon',
    description: 'Exhortative pastor preaching with passionate resonance',
    category: 'church',
    stability: 0.65,
    speed: 0.98,
    audioTag: '[passionate sermon delivery]',
    deliveryInstruction: 'Emphatic and inspiring sermon address.',
    defaultPauseSettings: { mode: 'smart', multiplier: 1.0, minPauseMs: 1000, maxPauseMs: 5000 }
  },
  {
    id: 'stage_speech',
    name: 'Stage Speech',
    description: 'Grand oratorical address in public Tamil auditorium',
    category: 'speech',
    stability: 0.55,
    speed: 1.05,
    audioTag: '[grand Tamil public speech]',
    deliveryInstruction: 'Commanding stage orator cadence.',
    defaultPauseSettings: { mode: 'smart', multiplier: 0.9, minPauseMs: 800, maxPauseMs: 4000 }
  },
  {
    id: 'pattimandram_speech',
    name: 'Pattimandram Speech',
    description: 'Rhythmic, energetic Tamil debate speech with humor and punch',
    category: 'speech',
    stability: 0.4,
    speed: 1.1,
    audioTag: '[spirited Tamil pattimandram speech]',
    deliveryInstruction: 'Dynamic and lively Tamil debate rhythm.',
    defaultPauseSettings: { mode: 'smart', multiplier: 0.75, minPauseMs: 600, maxPauseMs: 3000 }
  },
  {
    id: 'seminar_speech',
    name: 'Seminar Speech',
    description: 'Professional academic presentation speech',
    category: 'speech',
    stability: 0.75,
    speed: 0.98,
    audioTag: '[academic seminar lecture]',
    deliveryInstruction: 'Structured, clear, professional lecture tone.',
    defaultPauseSettings: { mode: 'smart', multiplier: 0.8, minPauseMs: 750, maxPauseMs: 3500 }
  },
  {
    id: 'normal_meeting',
    name: 'Normal Meeting',
    description: 'Standard business or team discussion tone',
    category: 'speech',
    stability: 0.65,
    speed: 1.0,
    audioTag: '[conversational business meeting]',
    deliveryInstruction: 'Direct and conversational.',
    defaultPauseSettings: { mode: 'smart', multiplier: 0.8, minPauseMs: 700, maxPauseMs: 3000 }
  },
  {
    id: 'formal_announcement',
    name: 'Formal Announcement',
    description: 'Official corporate or institutional announcement',
    category: 'speech',
    stability: 0.8,
    speed: 0.95,
    audioTag: '[official broadcast message]',
    deliveryInstruction: 'Clear and official tone.',
    defaultPauseSettings: { mode: 'smart', multiplier: 0.85, minPauseMs: 800, maxPauseMs: 3500 }
  },
  {
    id: 'motivational_speech',
    name: 'Motivational Speech',
    description: 'High-drive, inspiring, and persuasive speech',
    category: 'speech',
    stability: 0.45,
    speed: 1.06,
    audioTag: '[rousing motivational speech]',
    deliveryInstruction: 'Energetic, motivational and persuasive.',
    defaultPauseSettings: { mode: 'smart', multiplier: 0.85, minPauseMs: 800, maxPauseMs: 4000 }
  },
  {
    id: 'teaching',
    name: 'Teaching',
    description: 'Step-by-step educational lesson delivery',
    category: 'narration',
    stability: 0.75,
    speed: 0.9,
    audioTag: '[educational teacher voice]',
    deliveryInstruction: 'Clear, patient instructional speech.',
    defaultPauseSettings: { mode: 'smart', multiplier: 0.9, minPauseMs: 900, maxPauseMs: 4000 }
  },
  {
    id: 'storytelling',
    name: 'Storytelling',
    description: 'Immersive Tamil tale narration with vocal flair',
    category: 'narration',
    stability: 0.5,
    speed: 0.92,
    audioTag: '[enchanting Tamil storyteller]',
    deliveryInstruction: 'Rich dramatic narrative inflection.',
    defaultPauseSettings: { mode: 'smart', multiplier: 1.0, minPauseMs: 1000, maxPauseMs: 4500 }
  },
  {
    id: 'social_media_narration',
    name: 'Social Media Narration',
    description: 'Fast-paced, vibrant Instagram/YouTube creator tone',
    category: 'narration',
    stability: 0.35,
    speed: 1.15,
    audioTag: '[energetic content creator narration]',
    deliveryInstruction: 'Engaging, fast, upbeat social media voice.',
    defaultPauseSettings: { mode: 'smart', multiplier: 0.65, minPauseMs: 500, maxPauseMs: 2500 }
  },
  {
    id: 'news_style_reading',
    name: 'News-style Reading',
    description: 'Professional news anchor reading bulletin',
    category: 'narration',
    stability: 0.85,
    speed: 1.02,
    audioTag: '[professional news anchor]',
    deliveryInstruction: 'Neutral, articulate news reader style.',
    defaultPauseSettings: { mode: 'smart', multiplier: 0.75, minPauseMs: 600, maxPauseMs: 3000 }
  },
  {
    id: 'emotional_reading',
    name: 'Emotional Reading',
    description: 'Deeply touching literature or poetry reading',
    category: 'reading',
    stability: 0.4,
    speed: 0.88,
    audioTag: '[expressive emotional narration]',
    deliveryInstruction: 'Moving and expressive literature reading.',
    defaultPauseSettings: { mode: 'smart', multiplier: 1.0, minPauseMs: 1000, maxPauseMs: 5000 }
  },
  {
    id: 'calm_reading',
    name: 'Calm Reading',
    description: 'Audiobook relaxation or bedtime reading',
    category: 'reading',
    stability: 0.75,
    speed: 0.9,
    audioTag: '[relaxing calm audiobook reader]',
    deliveryInstruction: 'Soothing audiobook narrator tone.',
    defaultPauseSettings: { mode: 'smart', multiplier: 0.95, minPauseMs: 900, maxPauseMs: 4000 }
  },
  {
    id: 'powerful_public_speech',
    name: 'Powerful Public Speech',
    description: 'Resonant public rally address',
    category: 'speech',
    stability: 0.5,
    speed: 1.08,
    audioTag: '[resounding public rally speaker]',
    deliveryInstruction: 'Resonant, powerful public rally presence.',
    defaultPauseSettings: { mode: 'smart', multiplier: 0.9, minPauseMs: 800, maxPauseMs: 4000 }
  },
  {
    id: 'respectful_formal_speech',
    name: 'Respectful Formal Speech',
    description: 'Ceremonial welcome address or vote of thanks',
    category: 'speech',
    stability: 0.8,
    speed: 0.92,
    audioTag: '[ceremonial vote of thanks speech]',
    deliveryInstruction: 'Honoring and polite ceremonial speech.',
    defaultPauseSettings: { mode: 'smart', multiplier: 0.9, minPauseMs: 850, maxPauseMs: 4000 }
  }
];
