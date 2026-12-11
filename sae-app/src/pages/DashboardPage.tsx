import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Lumi } from '../components/ui/Lumi';
import { TextToSpeech } from '../components/ui/TextToSpeech';
import { BotIcon, ChatIcon, WindIcon, SparklesIcon } from '../components/ui/Icons';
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

      {/* Hero Bento Card (Span 12) with Vibrant Pastel Gradient Header */}
      <div
        className="lumi-hero-card"
        style={{
          background: 'linear-gradient(135deg, rgba(77, 182, 172, 0.25) 0%, rgba(179, 157, 219, 0.25) 50%, rgba(255, 171, 145, 0.25) 100%)',
          borderRadius: 'var(--radius-card)',
          padding: '24px',
          textAlign: 'center',
          boxShadow: '0 8px 24px rgba(77, 182, 172, 0.15)',
          border: '1px solid rgba(255, 255, 255, 0.8)'
        }}
      >
        <Lumi />
        <h1 id="greeting-title" style={{ fontSize: '1.9rem', marginBottom: '6px' }}>
          {greeting}
        </h1>
        <p style={{ margin: 0, fontSize: '1.02rem', color: 'var(--text-main)' }}>
          ¿Cómo te gustaría cuidar de ti hoy?
        </p>
      </div>

      {/* Bento Grid Layout con Colores Vivos */}
      <div className="bento-grid">

        {/* Bento Item 1: Chat Assistant (Span 6) - Menta & Esmeralda */}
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
              background: 'linear-gradient(135deg, rgba(232, 245, 243, 0.9) 0%, rgba(255, 255, 255, 0.95) 100%)',
              border: '2px solid #4DB6AC',
              boxShadow: '0 8px 20px rgba(77, 182, 172, 0.18)',
              cursor: 'pointer',
              textAlign: 'left'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginBottom: '14px' }}>
                <div style={{ backgroundColor: '#4DB6AC', padding: '12px', borderRadius: '16px', display: 'inline-flex' }}>
                  <BotIcon size={32} color="white" />
                </div>
                <span style={{ fontSize: '0.7rem', backgroundColor: '#66BB6A', color: 'white', padding: '4px 10px', borderRadius: '12px', fontWeight: 700 }}>🟢 En Línea</span>
              </div>
              <h3 style={{ margin: '0 0 6px', fontSize: '1.25rem', color: 'var(--text-main)' }}>Asistente Lumi</h3>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)' }}>Plática guiada por escrito o dictado de voz</p>
            </div>
          </button>
        </div>

        {/* Bento Item 2: Emotion Check-in (Span 6) - Lavanda & Violeta */}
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
              background: 'linear-gradient(135deg, rgba(244, 240, 252, 0.9) 0%, rgba(255, 255, 255, 0.95) 100%)',
              border: '2px solid #B39DDB',
              boxShadow: '0 8px 20px rgba(179, 157, 219, 0.18)',
              cursor: 'pointer',
              textAlign: 'left'
            }}
          >
            <div>
              <div style={{ backgroundColor: '#B39DDB', padding: '12px', borderRadius: '16px', display: 'inline-flex', marginBottom: '14px' }}>
                <ChatIcon size={32} color="white" />
              </div>
              <h3 style={{ margin: '0 0 6px', fontSize: '1.25rem', color: 'var(--text-main)' }}>Check-in Emocional</h3>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)' }}>Explora tus emociones paso a paso</p>
            </div>
          </button>
        </div>

        {/* Bento Item 3: Activities & Meditation (Span 8) - Atardecer Cálido */}
        <div className="bento-col-8">
          <button
            onClick={() => navigate('/activities')}
            className="bento-card"
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: '18px',
              background: 'linear-gradient(135deg, rgba(255, 240, 230, 0.95) 0%, rgba(255, 255, 255, 0.95) 100%)',
              border: '2px solid #FFAB91',
              boxShadow: '0 8px 20px rgba(255, 171, 145, 0.18)',
              cursor: 'pointer',
              textAlign: 'left'
            }}
          >
            <div style={{ backgroundColor: '#FFAB91', padding: '14px', borderRadius: '18px', display: 'inline-flex' }}>
              <WindIcon size={36} color="white" />
            </div>
            <div>
              <h3 style={{ margin: '0 0 4px', fontSize: '1.2rem', color: 'var(--text-main)' }}>Actividades & Respiración</h3>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)' }}>Pausas con voz, Lo-Fi y Google Académico</p>
            </div>
          </button>
        </div>

        {/* Bento Item 4: Daily Reflection (Span 4) - Amarillo Sol */}
        <div className="bento-col-4">
          <Card style={{ margin: 0, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: 'linear-gradient(135deg, rgba(255, 248, 225, 0.95) 0%, rgba(255, 255, 255, 0.95) 100%)', border: '2px solid #FFE082' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <SparklesIcon size={18} color="#F57F17" />
                  <h4 style={{ fontSize: '0.8rem', color: '#F57F17', textTransform: 'uppercase', letterSpacing: '1px', margin: 0, fontWeight: 700 }}>
                    Reflexión
                  </h4>
                </div>
                <TextToSpeech text={dailyQuote} size={15} />
              </div>
              <p style={{ fontStyle: 'italic', fontSize: '0.92rem', color: 'var(--text-main)', margin: 0, lineHeight: 1.5 }}>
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
