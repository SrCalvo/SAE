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
    <div style={{ position: 'relative', display: 'inline-block' }}>
      {isListening && (
        <span
          style={{
            position: 'absolute',
            top: '-4px',
            left: '-4px',
            right: '-4px',
            bottom: '-4px',
            borderRadius: '50%',
            border: '2px solid var(--alert-color)',
            animation: 'micPulse 1.5s infinite ease-out',
            pointerEvents: 'none'
          }}
        />
      )}
      {isListening && (
        <div style={{
          position: 'absolute',
          top: '-20px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: '2px',
          alignItems: 'flex-end',
          height: '14px',
          pointerEvents: 'none'
        }}>
          <span className="audio-bar" style={{ height: '40%', animationDelay: '0.1s' }} />
          <span className="audio-bar" style={{ height: '80%', animationDelay: '0.2s' }} />
          <span className="audio-bar" style={{ height: '100%', animationDelay: '0.3s' }} />
          <span className="audio-bar" style={{ height: '60%', animationDelay: '0.4s' }} />
          <span className="audio-bar" style={{ height: '40%', animationDelay: '0.5s' }} />
        </div>
      )}
      <button
        type="button"
        onClick={toggleListen}
        className={className}
        title={isListening ? 'Escuchando... Toca para detener' : 'Dictar por voz con micrófono'}
        aria-label={isListening ? 'Detener micrófono' : 'Activar micrófono'}
        style={{
          backgroundColor: isListening ? 'rgba(229, 115, 115, 0.2)' : 'var(--bg-secondary)',
          border: isListening ? '2px solid var(--alert-color)' : '2px solid var(--primary-color)',
          borderRadius: '50%',
          width: '46px',
          height: '46px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          transition: 'all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)',
          transform: isListening ? 'scale(1.12)' : 'scale(1)',
          boxShadow: isListening ? '0 0 16px rgba(229, 115, 115, 0.6)' : 'var(--shadow-soft)'
        }}
      >
        {isListening ? (
          <MicActiveIcon size={22} color="var(--alert-color)" />
        ) : (
          <MicIcon size={22} color="var(--primary-text)" />
        )}
      </button>
      <style>{`
        @keyframes micPulse {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(1.45); opacity: 0; }
        }
        .audio-bar {
          width: 3px;
          background-color: var(--alert-color);
          border-radius: 2px;
          animation: eqPulse 0.5s infinite alternate ease-in-out;
        }
        @keyframes eqPulse {
          from { transform: scaleY(0.5); opacity: 0.7; }
          to { transform: scaleY(1.2); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default VoiceInput;
