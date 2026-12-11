/**
 * Centralized Female AI Voice Synthesis for Lumi across the entire system.
 */

export const getFemaleSpanishVoice = (): SpeechSynthesisVoice | null => {
  if (!('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();

  const femaleKeywords = [
    'paulina', 'monica', 'sabina', 'paloma', 'luciana', 'hilda', 'dalia',
    'margarita', 'mia', 'lupe', 'victoria', 'helena', 'elvira', 'laura',
    'marta', 'google español', 'microsoft sabina', 'femenino', 'female', 'soft'
  ];

  // 1. First priority: Mexican Spanish female voice
  let bestMatch = voices.find(v =>
    (v.lang === 'es-MX' || v.lang === 'es_MX') &&
    femaleKeywords.some(kw => v.name.toLowerCase().includes(kw))
  );

  // 2. Second priority: Any Spanish female voice
  if (!bestMatch) {
    bestMatch = voices.find(v =>
      v.lang.startsWith('es') &&
      femaleKeywords.some(kw => v.name.toLowerCase().includes(kw))
    );
  }

  // 3. Third priority: Any Mexican Spanish voice
  if (!bestMatch) {
    bestMatch = voices.find(v => v.lang === 'es-MX' || v.lang === 'es_MX');
  }

  // 4. Fallback: Any Spanish voice
  if (!bestMatch) {
    bestMatch = voices.find(v => v.lang.startsWith('es'));
  }

  return bestMatch || null;
};

export const speakFemaleText = (
  text: string,
  speed: 'slow' | 'normal' | 'fast' = 'normal',
  onEnd?: () => void
) => {
  if (!('speechSynthesis' in window) || !text) return;

  window.speechSynthesis.cancel(); // Stop active speech

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'es-MX';

  const voice = getFemaleSpanishVoice();
  if (voice) {
    utterance.voice = voice;
  }

  // Pitch: 1.35 gives a warm, sweet, young female tone for Lumi
  utterance.pitch = 1.35;

  // Rate: Speed control
  if (speed === 'slow') {
    utterance.rate = 0.78;
  } else if (speed === 'fast') {
    utterance.rate = 1.20;
  } else {
    utterance.rate = 0.95; // Relaxed friendly pace
  }

  if (onEnd) {
    utterance.onend = onEnd;
    utterance.onerror = onEnd;
  }

  window.speechSynthesis.speak(utterance);
};
