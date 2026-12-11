import React, { useState, useEffect } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ScholarIcon, SearchIcon, ExternalLinkIcon, BookIcon } from '../components/ui/Icons';

const ActivitiesPage: React.FC = () => {
  return (
    <div style={{ marginTop: '10px' }}>

      {/* Header Card */}
      <Card style={{ textAlign: 'center', background: 'linear-gradient(135deg, rgba(178, 223, 219, 0.4) 0%, rgba(217, 204, 245, 0.4) 100%)' }}>
        <h2 style={{ marginBottom: '5px' }}>Tus Actividades de Bienestar</h2>
        <p style={{ margin: 0, color: 'var(--text-main)' }}>Herramientas para calmar la mente y fortalecer tus emociones.</p>
      </Card>

      {/* Breathing Meditation Widget */}
      <BreathingWidget />

      {/* Gratitude & Reflection Card */}
      <ReflectionWidget />

      {/* Google Scholar / Investigación Académica Widget */}
      <GoogleScholarWidget />

      {/* Wellness Reading / Advice Cards */}
      <Card style={{ marginTop: '20px' }}>
        <h3 style={{ marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <BookIcon size={22} color="var(--primary-color)" /> Consejos y Lecturas
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '16px', borderRadius: 'var(--radius-card)', borderLeft: '4px solid var(--primary-color)' }}>
            <h4 style={{ margin: '0 0 5px' }}>🤝 Pedir ayuda es de valientes</h4>
            <p style={{ margin: 0, fontSize: '0.9rem' }}>
              No tienes que resolver todo tú solo. Hablar con un amigo, maestro o adulto de confianza aligera la carga.
            </p>
          </div>

          <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '16px', borderRadius: 'var(--radius-card)', borderLeft: '4px solid var(--secondary-color)' }}>
            <h4 style={{ margin: '0 0 5px' }}>🌊 Aceptar que hay días difíciles</h4>
            <p style={{ margin: 0, fontSize: '0.9rem' }}>
              Las emociones son como olas: llegan, alcanzan su punto alto y luego se retiran. Ninguna tormenta dura para siempre.
            </p>
          </div>
        </div>
      </Card>

      {/* Spotify Playlist Widget */}
      <Card style={{ marginTop: '20px' }}>
        <h3 style={{ marginBottom: '15px' }}>🎧 Música Relajante</h3>
        <div style={{ borderRadius: '12px', overflow: 'hidden' }}>
          <iframe
            src="https://open.spotify.com/embed/playlist/37i9dQZF1EIdrY8F1us1pO?utm_source=generator"
            width="100%"
            height="352"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            title="Reproductor de música relajante"
            style={{ borderRadius: '12px', border: 'none' }}
          />
        </div>
      </Card>

    </div>
  );
};

/* Interactive Breathing Widget */
const BreathingWidget: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<'Inhala...' | 'Mantén...' | 'Exhala...'>('Inhala...');
  const [timer, setTimer] = useState(4);

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev > 1) return prev - 1;

        if (phase === 'Inhala...') {
          setPhase('Mantén...');
          return 4;
        } else if (phase === 'Mantén...') {
          setPhase('Exhala...');
          return 4;
        } else {
          setPhase('Inhala...');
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
    } else {
      setIsActive(true);
      setPhase('Inhala...');
      setTimer(4);
    }
  };

  return (
    <Card style={{ marginTop: '20px', textAlign: 'center' }}>
      <h3 style={{ marginBottom: '10px' }}>🌬️ Respiración Guiada (4-4-4)</h3>
      <p style={{ fontSize: '0.9rem', marginBottom: '20px' }}>Inhala paz, exhala tensión.</p>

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
        {isActive ? 'Detener Ejercicio' : 'Comenzar Respiración'}
      </Button>
    </Card>
  );
};

/* Reflection & Gratitude Widget */
const ReflectionWidget: React.FC = () => {
  const [thought, setThought] = useState('');
  const [saved, setSaved] = useState(false);

  return (
    <Card style={{ marginTop: '20px' }}>
      <h3 style={{ marginBottom: '10px' }}>📝 Diario de Gratitud Corto</h3>
      <p style={{ fontSize: '0.9rem' }}>Escribe algo bueno que te haya pasado hoy o algo por lo que estés agradecido:</p>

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
            placeholder="Hoy me sentí feliz cuando..."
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

/* Google Scholar Research Widget */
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

  return (
    <Card style={{ marginTop: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
        <ScholarIcon size={28} color="var(--primary-color)" />
        <h3 style={{ margin: 0 }}>Google Académico (Investigación & Escuela)</h3>
      </div>
      <p style={{ fontSize: '0.9rem', marginBottom: '15px' }}>
        Encuentra artículos científicos, tareas y estudios académicos confiables para la escuela o investigación socioemocional.
      </p>

      <form onSubmit={handleSearch} style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ej: inteligencia emocional en adolescentes, acoso escolar..."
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
          Temas recomendados de consulta:
        </span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          <button
            onClick={() => handleQuickSearch('inteligencia emocional niños')}
            style={{
              backgroundColor: 'var(--bg-secondary)',
              border: 'none',
              padding: '6px 12px',
              borderRadius: '16px',
              fontSize: '0.85rem',
              cursor: 'pointer',
              color: 'var(--text-main)'
            }}
          >
            Inteligencia Emocional 🎓
          </button>
          <button
            onClick={() => handleQuickSearch('prevencion acoso escolar bullying')}
            style={{
              backgroundColor: 'var(--bg-secondary)',
              border: 'none',
              padding: '6px 12px',
              borderRadius: '16px',
              fontSize: '0.85rem',
              cursor: 'pointer',
              color: 'var(--text-main)'
            }}
          >
            Prevención Bullying 🛡️
          </button>
          <button
            onClick={() => handleQuickSearch('tecnicas autorregulacion emocional adolescentes')}
            style={{
              backgroundColor: 'var(--bg-secondary)',
              border: 'none',
              padding: '6px 12px',
              borderRadius: '16px',
              fontSize: '0.85rem',
              cursor: 'pointer',
              color: 'var(--text-main)'
            }}
          >
            Autorregulación 🧘‍♂️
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
