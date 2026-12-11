import React, { useState, useEffect } from 'react';
import { MicIcon, MicActiveIcon } from './Icons';

interface VoiceInputProps {
  onTranscript: (text: string) => void;
  placeholder?: string;
  className?: string;
}

export const VoiceInput: React.FC<VoiceInputProps> = ({ onTranscript, className = '' }) => {
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState<any>(null);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = 'es-MX'; // Mexican Spanish

      rec.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          onTranscript(transcript);
        }
        setIsListening(false);
      };

      rec.onerror = () => {
        setIsListening(false);
      };

      rec.onend = () => {
        setIsListening(false);
      };

      setRecognition(rec);
    } else {
      setSupported(false);
    }
  }, [onTranscript]);

  const toggleListen = () => {
    if (!supported) {
      alert("🎙️ Dictado por voz: Si tu navegador no lo soporta de forma directa, puedes usar el botón de micrófono integrado en el teclado de tu teléfono o tablet.");
      return;
    }

    if (isListening) {
      recognition?.stop();
      setIsListening(false);
    } else {
      try {
        recognition?.start();
        setIsListening(true);
      } catch (e) {
        console.warn('Error starting speech recognition:', e);
      }
    }
  };

  return (
    <button
      type="button"
      onClick={toggleListen}
      className={className}
      title={isListening ? 'Escuchando... Toca para detener' : 'Hablar por micrófono (Dictado por voz)'}
      aria-label={isListening ? 'Detener micrófono' : 'Activar micrófono'}
      style={{
        backgroundColor: isListening ? 'rgba(229, 115, 115, 0.15)' : 'var(--bg-secondary)',
        border: isListening ? '2px solid var(--alert-color)' : '1px solid var(--primary-color)',
        borderRadius: '50%',
        width: '46px',
        height: '46px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        transform: isListening ? 'scale(1.08)' : 'scale(1)',
        boxShadow: isListening ? '0 0 12px rgba(229, 115, 115, 0.5)' : 'none'
      }}
    >
      {isListening ? (
        <MicActiveIcon size={22} color="var(--alert-color)" />
      ) : (
        <MicIcon size={22} color="var(--text-main)" />
      )}
    </button>
  );
};

export default VoiceInput;
