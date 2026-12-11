import React, { useState, useEffect } from 'react';
import { useAppContext } from '../../contexts/AppContext';
import { speakFemaleText } from '../../utils/speech';

interface TextToSpeechProps {
  text: string;
  className?: string;
  size?: number;
}

export const TextToSpeech: React.FC<TextToSpeechProps> = ({ text, className = '', size = 18 }) => {
  const [speaking, setSpeaking] = useState(false);
  const [supported, setSupported] = useState(true);
  const { state } = useAppContext();

  useEffect(() => {
    if (!('speechSynthesis' in window)) {
      setSupported(false);
    }
  }, []);

  const handleSpeak = () => {
    if (!supported || !text) {
      alert("🔊 Lectura por voz: Si tu navegador no soporta síntesis de voz automática, puedes activar la lectura en voz alta en los ajustes de tu sistema.");
      return;
    }

    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    setSpeaking(true);
    speakFemaleText(text, state.voiceSpeed, state.selectedVoiceName, () => setSpeaking(false));
  };

  if (!supported) return null;

  return (
    <button
      type="button"
      onClick={handleSpeak}
      className={className}
      title={speaking ? 'Detener voz femenina de Lumi' : 'Escuchar voz femenina de Lumi'}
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
