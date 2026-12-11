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

      {/* Hero Welcome Card */}
      <div className="lumi-hero-card">
        <Lumi />
        <h1 id="greeting-title" style={{ fontSize: '1.8rem', marginBottom: '8px' }}>
          ¡Hola, {state.alias || 'amigo'}!
        </h1>
        <p style={{ margin: 0, fontSize: '1rem', color: 'var(--text-main)' }}>
          ¿Cómo te gustaría cuidar de ti hoy?
        </p>
      </div>

      {/* Main Action Cards */}
      <div style={{ display: 'grid', gap: '15px' }}>

        <button
          onClick={() => navigate('/chat')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '18px',
            backgroundColor: 'var(--surface)',
            padding: '20px',
            borderRadius: 'var(--radius-card)',
            border: '2px solid var(--primary-color)',
            boxShadow: '0 6px 16px rgba(77, 182, 172, 0.25)',
            cursor: 'pointer',
            textAlign: 'left',
            transition: 'all var(--transition)'
          }}
        >
          <span style={{ fontSize: '2.8rem' }}>🤖</span>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h3 style={{ margin: 0, fontSize: '1.25rem', color: 'var(--text-main)' }}>Asistente Personal Lumi</h3>
              <span style={{ fontSize: '0.65rem', backgroundColor: '#81C784', color: 'white', padding: '2px 6px', borderRadius: '10px', fontWeight: 700 }}>🟢 En Línea</span>
            </div>
            <p style={{ margin: '4px 0 0', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Conversa por escrito o dictado de voz con Lumi</p>
          </div>
        </button>

        <button
          onClick={() => navigate('/emotions')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '18px',
            backgroundColor: 'var(--surface)',
            padding: '20px',
            borderRadius: 'var(--radius-card)',
            border: '2px solid var(--secondary-color)',
            boxShadow: 'var(--shadow-soft)',
            cursor: 'pointer',
            textAlign: 'left',
            transition: 'all var(--transition)'
          }}
        >
          <span style={{ fontSize: '2.8rem' }}>💬</span>
          <div>
            <h3 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--text-main)' }}>Check-in Emocional</h3>
            <p style={{ margin: '4px 0 0', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Identifica tus emociones paso a paso</p>
          </div>
        </button>

        <button
          onClick={() => navigate('/activities')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '18px',
            backgroundColor: 'var(--bg-secondary)',
            padding: '20px',
            borderRadius: 'var(--radius-card)',
            border: 'none',
            boxShadow: 'var(--shadow-soft)',
            cursor: 'pointer',
            textAlign: 'left',
            transition: 'all var(--transition)'
          }}
        >
          <span style={{ fontSize: '2.8rem' }}>🧘‍♂️</span>
          <div>
            <h3 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--text-main)' }}>Actividades & Respiración</h3>
            <p style={{ margin: '4px 0 0', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Pausas guiadas, Lo-Fi y Google Académico</p>
          </div>
        </button>

      </div>

      {/* Quote / Reflection Card */}
      <Card style={{ marginTop: '20px', backgroundColor: 'var(--surface)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <h4 style={{ fontSize: '0.9rem', color: 'var(--primary-color)', textTransform: 'uppercase', letterSpacing: '1px', margin: 0 }}>
            💡 Reflexión del día
          </h4>
          <TextToSpeech text={dailyQuote} size={16} />
        </div>
        <p style={{ fontStyle: 'italic', fontSize: '1rem', color: 'var(--text-main)', margin: 0 }}>
          "{dailyQuote}"
        </p>
      </Card>

    </div>
  );
};

export default DashboardPage;
