/**
 * Strict Female AI Voice Synthesis for Lumi across the entire system.
 */

const MALE_KEYWORDS = [
  'raul', 'pablo', 'david', 'jorge', 'diego', 'carlos', 'paco', 'miguel',
  'juan', 'alvaro', 'gonzalo', 'enrique', 'julio', 'manuel', 'mateo',
  'andres', 'male', 'masculino', 'man', 'boy'
];

const FEMALE_KEYWORDS = [
  'sabina', 'dalia', 'helena', 'laura', 'paloma', 'paulina', 'monica',
  'hilda', 'luciana', 'margarita', 'soledad', 'elvira', 'victoria',
  'francisca', 'mia', 'lupe', 'google español', 'microsoft sabina',
  'femenino', 'female', 'woman', 'soft', 'natural'
];

export const isMaleVoice = (voiceName: string): boolean => {
  const lower = voiceName.toLowerCase();
  return MALE_KEYWORDS.some(kw => lower.includes(kw));
};

export const getFemaleSpanishVoices = (): SpeechSynthesisVoice[] => {
  if (!('speechSynthesis' in window)) return [];
  const voices = window.speechSynthesis.getVoices();

  // Filter Spanish voices that are NOT male
  return voices.filter(v =>
    v.lang.startsWith('es') && !isMaleVoice(v.name)
  );
};

export const getFemaleSpanishVoice = (targetVoiceName?: string): SpeechSynthesisVoice | null => {
  if (!('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();

  // If a specific voice was selected by user in Settings
  if (targetVoiceName) {
    const userVoice = voices.find(v => v.name === targetVoiceName);
    if (userVoice) return userVoice;
  }

  // Filter out male voices completely
  const spanishNonMaleVoices = voices.filter(v =>
    v.lang.startsWith('es') && !isMaleVoice(v.name)
  );

  if (spanishNonMaleVoices.length === 0) {
    // If no non-male Spanish voice exists, return any Spanish voice
    return voices.find(v => v.lang.startsWith('es')) || null;
  }

  // 1. Highest priority: Spanish female voice matching explicit female keywords in es-MX
  let bestMatch = spanishNonMaleVoices.find(v =>
    (v.lang === 'es-MX' || v.lang === 'es_MX') &&
    FEMALE_KEYWORDS.some(kw => v.name.toLowerCase().includes(kw))
  );

  // 2. Second priority: Any Spanish female voice matching explicit female keywords
  if (!bestMatch) {
    bestMatch = spanishNonMaleVoices.find(v =>
      FEMALE_KEYWORDS.some(kw => v.name.toLowerCase().includes(kw))
    );
  }

  // 3. Third priority: Any non-male es-MX voice
  if (!bestMatch) {
    bestMatch = spanishNonMaleVoices.find(v => v.lang === 'es-MX' || v.lang === 'es_MX');
  }

  // 4. Fallback: First non-male Spanish voice
  return bestMatch || spanishNonMaleVoices[0] || null;
};

export const speakFemaleText = (
  text: string,
  speed: 'slow' | 'normal' | 'fast' = 'normal',
  selectedVoiceName?: string,
  onEnd?: () => void
) => {
  if (!('speechSynthesis' in window) || !text) return;

  window.speechSynthesis.cancel(); // Stop active speech

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'es-MX';

  const voice = getFemaleSpanishVoice(selectedVoiceName);
  if (voice) {
    utterance.voice = voice;
  }

  // Pitch: 1.05 natural, clear female tone (avoid artificial/robotic chipmunk effect)
  utterance.pitch = 1.05;

  // Rate: Speed control
  if (speed === 'slow') {
    utterance.rate = 0.85;
  } else if (speed === 'fast') {
    utterance.rate = 1.15;
  } else {
    utterance.rate = 1.0; // Natural pace
  }

  if (onEnd) {
    utterance.onend = onEnd;
    utterance.onerror = onEnd;
  }

  window.speechSynthesis.speak(utterance);
};
