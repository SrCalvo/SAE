import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Lumi } from '../components/ui/Lumi';
import { TextToSpeech } from '../components/ui/TextToSpeech';
import { useAppContext } from '../contexts/AppContext';

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { state } = useAppContext();

  const dailyQuote = "Sentir cualquier emoción está bien. Darte permiso para sentirla es el primer paso para estar en paz.";

  return (
    <div style={{ marginTop: '10px' }}>

      {/* Hero Bento Card (Span 12) */}
      <div className="lumi-hero-card">
        <Lumi />
        <h1 id="greeting-title" style={{ fontSize: '1.85rem', marginBottom: '6px' }}>
          ¡Hola, {state.alias || 'amigo'}!
        </h1>
        <p style={{ margin: 0, fontSize: '1rem', color: 'var(--text-main)' }}>
          ¿Cómo te gustaría cuidar de ti hoy?
        </p>
      </div>

      {/* Bento Grid Layout (Inspiración Bentolio) */}
      <div className="bento-grid">

        {/* Bento Item 1: Chat Assistant (Span 6) */}
        <div className="bento-col-6">
          <button
            onClick={() => navigate('/chat')}
            className="bento-card"
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              border: '2px solid var(--primary-color)',
              boxShadow: '0 6px 16px rgba(77, 182, 172, 0.2)',
              cursor: 'pointer',
              textAlign: 'left'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginBottom: '12px' }}>
                <span style={{ fontSize: '2.5rem' }}>🤖</span>
                <span style={{ fontSize: '0.65rem', backgroundColor: '#81C784', color: 'white', padding: '3px 8px', borderRadius: '10px', fontWeight: 700 }}>🟢 En Línea</span>
              </div>
              <h3 style={{ margin: '0 0 6px', fontSize: '1.25rem', color: 'var(--text-main)' }}>Asistente Lumi</h3>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)' }}>Plática guiada por escrito o dictado de voz</p>
            </div>
          </button>
        </div>

        {/* Bento Item 2: Emotion Check-in (Span 6) */}
        <div className="bento-col-6">
          <button
            onClick={() => navigate('/emotions')}
            className="bento-card"
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              border: '2px solid var(--secondary-color)',
              cursor: 'pointer',
              textAlign: 'left'
            }}
          >
            <div>
              <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>💬</div>
              <h3 style={{ margin: '0 0 6px', fontSize: '1.25rem', color: 'var(--text-main)' }}>Check-in Emocional</h3>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)' }}>Explora tus emociones paso a paso</p>
            </div>
          </button>
        </div>

        {/* Bento Item 3: Activities & Meditation (Span 8) */}
        <div className="bento-col-8">
          <button
            onClick={() => navigate('/activities')}
            className="bento-card"
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              backgroundColor: 'var(--bg-secondary)',
              border: 'none',
              cursor: 'pointer',
              textAlign: 'left'
            }}
          >
            <span style={{ fontSize: '2.8rem' }}>🧘‍♂️</span>
            <div>
              <h3 style={{ margin: '0 0 4px', fontSize: '1.2rem', color: 'var(--text-main)' }}>Actividades & Respiración</h3>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)' }}>Pausas con voz, Lo-Fi y Google Académico</p>
            </div>
          </button>
        </div>

        {/* Bento Item 4: Daily Reflection (Span 4) */}
        <div className="bento-col-4">
          <Card style={{ margin: 0, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <h4 style={{ fontSize: '0.8rem', color: 'var(--primary-color)', textTransform: 'uppercase', letterSpacing: '1px', margin: 0 }}>
                  💡 Reflexión
                </h4>
                <TextToSpeech text={dailyQuote} size={15} />
              </div>
              <p style={{ fontStyle: 'italic', fontSize: '0.92rem', color: 'var(--text-main)', margin: 0 }}>
                "{dailyQuote}"
              </p>
            </div>
          </Card>
        </div>

      </div>

    </div>
  );
};

export default DashboardPage;
