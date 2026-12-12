import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Lumi } from '../components/ui/Lumi';
import { TextToSpeech } from '../components/ui/TextToSpeech';
import { BotIcon, ChatIcon, WindIcon, SparklesIcon } from '../components/ui/Icons';
import { Tooltip } from '../components/ui/Tooltip';
import { useAppContext } from '../contexts/AppContext';

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { state } = useAppContext();

  const greetingWord = state.gender === 'girl' ? '¡Bienvenida' : state.gender === 'boy' ? '¡Bienvenido' : '¡Hola';
  const defaultName = state.gender === 'girl' ? 'amiga' : state.gender === 'boy' ? 'amigo' : 'amigo';
  const greeting = `${greetingWord}, ${state.alias || defaultName}!`;

  const dailyQuote = "Sentir cualquier emoción está bien. Darte permiso para sentirla es el primer paso para estar en paz.";

  return (
    <div style={{ marginTop: '10px' }}>

      {/* Hero Bento Card (Span 12) with Solid Pastel Background */}
      <div
        className="lumi-hero-card"
        style={{
          background: 'var(--bg-secondary)',
          borderRadius: 'var(--radius-card)',
          padding: '24px',
          textAlign: 'center',
          boxShadow: 'var(--shadow-soft)',
          border: '1px solid rgba(255, 255, 255, 0.4)'
        }}
      >
        <Lumi />
        <h1 id="greeting-title" style={{ fontSize: '1.9rem', marginBottom: '6px' }}>
          {greeting}
        </h1>
        <p style={{ margin: 0, fontSize: '1.02rem' }}>
          ¿Cómo te gustaría cuidar de ti hoy?
        </p>
      </div>

      {/* Bento Grid Layout con Clases Responsivas a Modo Oscuro */}
      <div className="bento-grid">

        {/* Bento Item 1: Chat Assistant (Span 6) */}
        <div className="bento-col-6">
          <Tooltip content="Platica conmigo aquí" position="top" showOnLoad={true} delay={1000}>
            <button
              onClick={() => navigate('/chat')}
              className="bento-card bento-card-chat"
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                boxShadow: '0 8px 20px rgba(77, 182, 172, 0.18)',
                cursor: 'pointer',
                textAlign: 'left'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginBottom: '14px' }}>
                  <div style={{ backgroundColor: 'var(--primary-color)', padding: '12px', borderRadius: '16px', display: 'inline-flex' }}>
                    <BotIcon size={32} color="var(--bg-primary)" />
                  </div>
                  <span style={{ fontSize: '0.7rem', backgroundColor: '#66BB6A', color: 'white', padding: '4px 10px', borderRadius: '12px', fontWeight: 700 }}>En Línea</span>
                </div>
                <h3 style={{ margin: '0 0 6px', fontSize: '1.25rem' }}>Asistente Socioemocional</h3>
                <p style={{ margin: 0, fontSize: '0.88rem' }}>Plática guiada por escrito o dictado de voz</p>
              </div>
            </button>
          </Tooltip>
        </div>

        {/* Bento Item 2: Emotion Check-in (Span 6) */}
        <div className="bento-col-6">
          <button
            onClick={() => navigate('/emotions')}
            className="bento-card bento-card-emotions"
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              boxShadow: 'var(--shadow-soft)',
              cursor: 'pointer',
              textAlign: 'left'
            }}
          >
            <div>
              <div style={{ backgroundColor: 'var(--accent-violet)', padding: '12px', borderRadius: '16px', display: 'inline-flex', marginBottom: '14px' }}>
                <ChatIcon size={32} color="white" />
              </div>
              <h3 style={{ margin: '0 0 6px', fontSize: '1.25rem' }}>Check-in Emocional</h3>
              <p style={{ margin: 0, fontSize: '0.88rem' }}>Explora tus emociones paso a paso</p>
            </div>
          </button>
        </div>

        {/* Bento Item 3: Activities & Meditation (Span 8) */}
        <div className="bento-col-8">
          <button
            onClick={() => navigate('/activities')}
            className="bento-card bento-card-activities"
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: '18px',
              boxShadow: 'var(--shadow-soft)',
              cursor: 'pointer',
              textAlign: 'left'
            }}
          >
            <div style={{ backgroundColor: 'var(--accent-peach)', padding: '14px', borderRadius: '18px', display: 'inline-flex' }}>
              <WindIcon size={36} color="white" />
            </div>
            <div>
              <h3 style={{ margin: '0 0 4px', fontSize: '1.2rem' }}>Actividades & Respiración</h3>
              <p style={{ margin: 0, fontSize: '0.88rem' }}>Pausas con voz, Lo-Fi y recursos educativos</p>
            </div>
          </button>
        </div>

        {/* Bento Item 4: Daily Reflection (Span 4) */}
        <div className="bento-col-4">
          <Card className="bento-card-reflection" style={{ margin: 0, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <SparklesIcon size={18} color="var(--accent-yellow)" />
                  <h4 style={{ fontSize: '0.8rem', color: 'var(--accent-yellow)', textTransform: 'uppercase', letterSpacing: '1px', margin: 0, fontWeight: 700 }}>
                    Reflexión
                  </h4>
                </div>
                <TextToSpeech text={dailyQuote} size={15} />
              </div>
              <p style={{ fontStyle: 'italic', fontSize: '0.92rem', margin: 0, lineHeight: 1.5 }}>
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
