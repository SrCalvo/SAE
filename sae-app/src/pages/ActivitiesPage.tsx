import React, { useState, useEffect } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { LofiPlayer } from '../components/ui/LofiPlayer';
import { VoiceInput } from '../components/ui/VoiceInput';
import { TextToSpeech } from '../components/ui/TextToSpeech';
import { ScholarIcon, SearchIcon, ExternalLinkIcon, BookIcon } from '../components/ui/Icons';
import { speakFemaleText } from '../utils/speech';
import { useAppContext } from '../contexts/AppContext';

const ActivitiesPage: React.FC = () => {
  return (
    <div style={{ marginTop: '10px' }}>

      {/* Header Card */}
      <Card style={{ textAlign: 'center', background: 'linear-gradient(135deg, rgba(178, 223, 219, 0.4) 0%, rgba(217, 204, 245, 0.4) 100%)' }}>
        <h2 style={{ marginBottom: '5px' }}>Tus Actividades de Bienestar</h2>
        <p style={{ margin: 0, color: 'var(--text-main)' }}>Herramientas para calmar la mente y fortalecer tus emociones.</p>
      </Card>

      {/* Breathing Meditation Widget with Voice Guidance */}
      <BreathingWidget />

      {/* Gratitude & Reflection Card */}
      <ReflectionWidget />

      {/* Lo-Fi Music Player Widget with Options */}
      <LofiPlayer />

      {/* Google Scholar / Investigación Académica & Docente Widget */}
      <GoogleScholarWidget />

      {/* Wellness Reading / Advice Cards with TextToSpeech */}
      <Card style={{ marginTop: '20px' }}>
        <h3 style={{ marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <BookIcon size={22} color="var(--primary-color)" /> Consejos y Lecturas
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '16px', borderRadius: 'var(--radius-card)', borderLeft: '4px solid var(--primary-color)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h4 style={{ margin: '0 0 5px' }}>🤝 Pedir ayuda es de valientes</h4>
              <TextToSpeech text="Pedir ayuda es de valientes. No tienes que resolver todo tú solo. Hablar con un amigo, maestro, orientadora o psicólogo aligera la carga." size={16} />
            </div>
            <p style={{ margin: 0, fontSize: '0.9rem' }}>
              No tienes que resolver todo tú solo. Hablar con un amigo, maestro, orientadora o psicólogo aligera la carga.
            </p>
          </div>

          <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '16px', borderRadius: 'var(--radius-card)', borderLeft: '4px solid var(--secondary-color)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h4 style={{ margin: '0 0 5px' }}>🌊 Aceptar que hay días difíciles</h4>
              <TextToSpeech text="Aceptar que hay días difíciles. Las emociones son como olas: llegan, alcanzan su punto alto y luego se retiran. Ninguna tormenta dura para siempre." size={16} />
            </div>
            <p style={{ margin: 0, fontSize: '0.9rem' }}>
              Las emociones son como olas: llegan, alcanzan su punto alto y luego se retiran. Ninguna tormenta dura para siempre.
            </p>
          </div>
        </div>
      </Card>

    </div>
  );
};

/* Interactive Breathing Widget with Female Voice Pronunciation */
const BreathingWidget: React.FC = () => {
  const { state } = useAppContext();
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<'Inhala...' | 'Mantén...' | 'Exhala...'>('Inhala...');
  const [timer, setTimer] = useState(4);

  const speakPhase = (text: string) => {
    if (state.motion !== 'motion-reduced') {
      speakFemaleText(text, 'slow');
    }
  };

  useEffect(() => {
    if (!isActive) return;

    // Pronounce initial phase
    speakPhase(phase);

    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev > 1) return prev - 1;

        if (phase === 'Inhala...') {
          setPhase('Mantén...');
          speakPhase('Mantén el aire...');
          return 4;
        } else if (phase === 'Mantén...') {
          setPhase('Exhala...');
          speakPhase('Exhala despacio...');
          return 4;
        } else {
          setPhase('Inhala...');
          speakPhase('Inhala...');
          return 4;
        }
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, phase]);

  const toggleBreathing = () => {
    if (isActive) {
      setIsActive(false);
      setPhase('Inhala...');
      setTimer(4);
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    } else {
      setIsActive(true);
      setPhase('Inhala...');
      setTimer(4);
    }
  };

  return (
    <Card style={{ marginTop: '20px', textAlign: 'center' }}>
      <h3 style={{ marginBottom: '10px' }}>🌬️ Respiración Guiada por la Voz de Lumi (4-4-4)</h3>
      <p style={{ fontSize: '0.9rem', marginBottom: '20px' }}>Inhala paz, exhala tensión. Escucha las instrucciones en voz femenina suave.</p>

      <div style={{ display: 'flex', justifyContent: 'center', margin: '20px 0' }}>
        <div
          style={{
            width: '150px',
            height: '150px',
            borderRadius: '50%',
            backgroundColor: isActive ? 'var(--primary-color)' : 'var(--bg-secondary)',
            color: isActive ? 'var(--primary-text)' : 'var(--text-main)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 1s ease-in-out',
            transform: isActive && phase === 'Inhala...' ? 'scale(1.2)' : isActive && phase === 'Exhala...' ? 'scale(0.85)' : 'scale(1)',
            boxShadow: '0 8px 20px rgba(0,0,0,0.08)'
          }}
        >
          <span style={{ fontSize: '1.2rem', fontWeight: 700 }}>{isActive ? phase : '¿Listo?'}</span>
          {isActive && <span style={{ fontSize: '2rem', fontWeight: 700, marginTop: '5px' }}>{timer}</span>}
        </div>
      </div>

      <Button onClick={toggleBreathing} variant={isActive ? 'outline' : 'primary'}>
        {isActive ? 'Detener Ejercicio' : 'Comenzar Respiración con Voz Femenina'}
      </Button>
    </Card>
  );
};

/* Reflection & Gratitude Widget with Voice Input */
const ReflectionWidget: React.FC = () => {
  const [thought, setThought] = useState('');
  const [saved, setSaved] = useState(false);

  const handleVoiceTranscript = (text: string) => {
    setThought(prev => prev ? `${prev} ${text}` : text);
  };

  return (
    <Card style={{ marginTop: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <h3 style={{ margin: 0 }}>📝 Diario de Gratitud Corto</h3>
        <VoiceInput onTranscript={handleVoiceTranscript} />
      </div>
      <p style={{ fontSize: '0.9rem' }}>Escribe o habla por micrófono sobre algo bueno que te haya pasado hoy:</p>

      {saved ? (
        <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '15px', borderRadius: '12px', textAlign: 'center' }}>
          <p style={{ margin: 0, fontWeight: 600, color: 'var(--primary-color)' }}>✨ ¡Pensamiento guardado temporalmente en tu pantalla!</p>
          <Button variant="outline" onClick={() => { setSaved(false); setThought(''); }} style={{ marginTop: '10px' }}>Escribir otro</Button>
        </div>
      ) : (
        <div>
          <textarea
            rows={3}
            value={thought}
            onChange={(e) => setThought(e.target.value)}
            placeholder="Hoy me sentí feliz cuando... (Escribe o habla por micrófono)"
            style={{
              width: '100%',
              padding: '12px',
              border: '2px solid var(--bg-secondary)',
              borderRadius: '12px',
              fontFamily: 'inherit',
              fontSize: '1rem',
              backgroundColor: 'var(--surface)',
              color: 'var(--text-main)',
              marginBottom: '10px'
            }}
          />
          <Button onClick={() => thought.trim() && setSaved(true)} disabled={!thought.trim()} fullWidth>
            Guardar Reflexión
          </Button>
        </div>
      )}
    </Card>
  );
};

/* Google Scholar Research Widget for Students & Educators with Voice Search */
const GoogleScholarWidget: React.FC = () => {
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    const url = `https://scholar.google.com/scholar?q=${encodeURIComponent(query.trim())}&hl=es`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleQuickSearch = (topic: string) => {
    const url = `https://scholar.google.com/scholar?q=${encodeURIComponent(topic)}&hl=es`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleVoiceTranscript = (text: string) => {
    setQuery(text);
  };

  return (
    <Card style={{ marginTop: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
        <ScholarIcon size={28} color="var(--primary-color)" />
        <h3 style={{ margin: 0 }}>Google Académico (Alumnos, Psicólogos & Maestros)</h3>
      </div>
      <p style={{ fontSize: '0.9rem', marginBottom: '15px' }}>
        Buscador académico especializado para alumnos, orientadoras, psicólogos y docentes. Encuentra investigaciones, tareas y evidencias sobre desarrollo infantil.
      </p>

      <form onSubmit={handleSearch} style={{ display: 'flex', gap: '8px', marginBottom: '15px', alignItems: 'center' }}>
        <VoiceInput onTranscript={handleVoiceTranscript} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Escribe o habla para buscar..."
          style={{
            flexGrow: 1,
            padding: '12px 16px',
            border: '2px solid var(--bg-secondary)',
            borderRadius: 'var(--radius-btn)',
            fontFamily: 'inherit',
            fontSize: '0.95rem',
            backgroundColor: 'var(--surface)',
            color: 'var(--text-main)'
          }}
        />
        <Button type="submit" style={{ padding: '12px 20px', minWidth: 'auto' }}>
          <SearchIcon size={18} color="var(--primary-text)" />
        </Button>
      </form>

      <div style={{ marginTop: '15px', paddingTop: '12px', borderTop: '1px solid var(--bg-secondary)' }}>
        <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>
          Consultas rápidas para Educadores y Psicólogos:
        </span>
        <div style={{
          display: 'flex',
          gap: '8px',
          overflowX: 'auto',
          paddingBottom: '8px',
          WebkitOverflowScrolling: 'touch',
          scrollbarWidth: 'none', // Firefox
          msOverflowStyle: 'none'  // IE and Edge
        }} className="scholar-carousel">
          <style>{`.scholar-carousel::-webkit-scrollbar { display: none; }`}</style>

          <button
            onClick={() => handleQuickSearch('terapia de juego en psicologia infantil')}
            style={{
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--primary-color)',
              padding: '8px 14px',
              borderRadius: '20px',
              fontSize: '0.85rem',
              cursor: 'pointer',
              color: 'var(--text-main)',
              whiteSpace: 'nowrap',
              fontWeight: 600,
              transition: 'transform 0.2s'
            }}
          >
            🧸 Terapia de Juego
          </button>
          <button
            onClick={() => handleQuickSearch('intervencion orientadora escolar acoso acoso escolar')}
            style={{
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--primary-color)',
              padding: '8px 14px',
              borderRadius: '20px',
              fontSize: '0.85rem',
              cursor: 'pointer',
              color: 'var(--text-main)',
              whiteSpace: 'nowrap',
              fontWeight: 600,
              transition: 'transform 0.2s'
            }}
          >
            🏫 Orientación Escolar
          </button>
          <button
            onClick={() => handleQuickSearch('desarrollo socioemocional prescolar y primaria')}
            style={{
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--primary-color)',
              padding: '8px 14px',
              borderRadius: '20px',
              fontSize: '0.85rem',
              cursor: 'pointer',
              color: 'var(--text-main)',
              whiteSpace: 'nowrap',
              fontWeight: 600,
              transition: 'transform 0.2s'
            }}
          >
            🧠 Desarrollo Infantil
          </button>
          <button
            onClick={() => handleQuickSearch('tecnicas de respiracion para ansiedad infantil escolar')}
            style={{
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--primary-color)',
              padding: '8px 14px',
              borderRadius: '20px',
              fontSize: '0.85rem',
              cursor: 'pointer',
              color: 'var(--text-main)',
              whiteSpace: 'nowrap',
              fontWeight: 600,
              transition: 'transform 0.2s'
            }}
          >
            🌬️ Ansiedad Infantil
          </button>
        </div>
      </div>

      <div style={{ marginTop: '15px', textAlign: 'right' }}>
        <a
          href="https://scholar.google.com/?hl=es"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontSize: '0.85rem',
            color: 'var(--primary-color)',
            fontWeight: 600,
            textDecoration: 'none',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px'
          }}
        >
          Abrir Google Académico directo <ExternalLinkIcon size={14} color="var(--primary-color)" />
        </a>
      </div>
    </Card>
  );
};

export default ActivitiesPage;
