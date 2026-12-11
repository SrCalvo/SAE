import React, { useState, useEffect, useCallback } from 'react';
import { useAppContext } from '../../contexts/AppContext';

interface TextToSpeechProps {
  text: string;
  className?: string;
  size?: number;
}

export const TextToSpeech: React.FC<TextToSpeechProps> = ({ text, className = '', size = 18 }) => {
  const [speaking, setSpeaking] = useState(false);
  const [supported, setSupported] = useState(true);
  const [voicesLoaded, setVoicesLoaded] = useState(false);
  const { state } = useAppContext();

  useEffect(() => {
    if (!('speechSynthesis' in window)) {
      setSupported(false);
      return;
    }

    const updateVoices = () => {
      const v = window.speechSynthesis.getVoices();
      if (v.length > 0) {
        setVoicesLoaded(true);
      }
    };

    updateVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = updateVoices;
    }
  }, []);

  const getFemaleSpanishVoice = useCallback(() => {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices();

    // Priority female voice search criteria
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
  }, [voicesLoaded]);

  const speak = () => {
    if (!supported || !text) {
      alert("🔊 Lectura por voz: Si tu navegador no soporta síntesis de voz automática, puedes activar la lectura en voz alta en los ajustes de tu sistema.");
      return;
    }

    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel(); // Stop active speech

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-MX'; // Default Mexican Spanish

    const selectedVoice = getFemaleSpanishVoice();
    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    // Pitch: 1.32 creates a warm, clear, friendly female AI tone
    utterance.pitch = 1.32;

    // Rate: Speed control
    if (state.voiceSpeed === 'slow') {
      utterance.rate = 0.78;
    } else if (state.voiceSpeed === 'fast') {
      utterance.rate = 1.20;
    } else {
      utterance.rate = 0.95; // Relaxed friendly pace
    }

    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  if (!supported) return null;

  return (
    <button
      type="button"
      onClick={speak}
      className={className}
      title={speaking ? 'Detener voz femenina de Lumi' : 'Escuchar voz femenina IA de Lumi'}
      aria-label={speaking ? 'Detener lectura' : 'Escuchar voz de Lumi'}
      style={{
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        padding: '4px 8px',
        borderRadius: '12px',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
        fontSize: '0.82rem',
        color: speaking ? 'var(--primary-color)' : 'var(--text-muted)',
        fontWeight: 600,
        transition: 'all 0.2s ease',
        backgroundColor: speaking ? 'var(--bg-secondary)' : 'transparent'
      }}
    >
      <span style={{ fontSize: `${size}px` }}>{speaking ? '🔊' : '🔈'}</span>
      <span>{speaking ? 'Detener' : 'Voz Femenina IA'}</span>
    </button>
  );
};

export default TextToSpeech;
