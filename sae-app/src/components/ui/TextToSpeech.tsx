import React, { useState, useEffect } from 'react';
import { useAppContext } from '../../contexts/AppContext';

interface TextToSpeechProps {
  text: string;
  className?: string;
  size?: number;
}

export const TextToSpeech: React.FC<TextToSpeechProps> = ({ text, className = '', size = 20 }) => {
  const [speaking, setSpeaking] = useState(false);
  const [supported, setSupported] = useState(true);
  const { state } = useAppContext();

  useEffect(() => {
    if (!('speechSynthesis' in window)) {
      setSupported(false);
    }
  }, []);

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

    window.speechSynthesis.cancel(); // Stop any active speech

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-MX'; // Mexican Spanish

    // Adjust rate based on app state
    if (state.voiceSpeed === 'slow') {
      utterance.rate = 0.75;
    } else if (state.voiceSpeed === 'fast') {
      utterance.rate = 1.25;
    } else {
      utterance.rate = 0.95; // Gentle pace
    }

    utterance.pitch = 1.05; // Slightly higher/friendly tone for Lumi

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
      title={speaking ? 'Detener voz de Lumi' : 'Escuchar respuesta de Lumi en voz alta'}
      aria-label={speaking ? 'Detener lectura' : 'Escuchar en voz alta'}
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
      <span>{speaking ? 'Detener' : 'Escuchar'}</span>
    </button>
  );
};

export default TextToSpeech;
