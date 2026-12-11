import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Lumi } from '../components/ui/Lumi';
import { useAppContext } from '../contexts/AppContext';

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { state } = useAppContext();

  const showChat = state.ageGroup === '12-15';

  return (
    <Card className="text-center" style={{ marginTop: '20px' }}>
      <div className="lumi-container">
        <Lumi />
      </div>

      <h1>¡Hola, {state.alias || 'amigo'}! Qué bueno verte.</h1>
      <p>¿Qué te gustaría hacer hoy?</p>

      <div style={{ display: 'grid', gap: '15px', marginTop: '30px' }}>
        <ActionCard
          emoji="💬"
          title="Quiero contarte cómo me siento"
          onClick={() => navigate('/emotions')}
        />

        {showChat && (
          <ActionCard
            emoji="📝"
            title="Quiero platicar un rato"
            onClick={() => navigate('/chat')}
          />
        )}

        <ActionCard
          emoji="🎨"
          title="Quiero hacer una actividad"
          outline
          onClick={() => navigate('/activities')}
        />
      </div>
    </Card>
  );
};

const ActionCard = ({ emoji, title, outline, onClick }: any) => {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: outline ? 'transparent' : 'var(--primary-color)',
        color: outline ? 'var(--text-main)' : 'var(--primary-text)',
        padding: '20px',
        borderRadius: 'var(--radius-card)',
        border: outline ? '2px solid var(--primary-color)' : 'none',
        cursor: 'pointer',
        fontFamily: 'inherit',
        fontSize: '1.1rem',
        fontWeight: 600,
        transition: 'all var(--transition)'
      }}
    >
      <span style={{ fontSize: '2.5rem', marginBottom: '10px' }}>{emoji}</span>
      <span>{title}</span>
    </button>
  );
};

export default DashboardPage;
