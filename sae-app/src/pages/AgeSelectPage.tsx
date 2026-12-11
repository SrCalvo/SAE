import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { VoiceInput } from '../components/ui/VoiceInput';
import { useAppContext } from '../contexts/AppContext';
import SakuraPetals from '../components/ui/SakuraPetals';

const AgeSelectPage: React.FC = () => {
  const navigate = useNavigate();
  const { state, updateState } = useAppContext();
  const [alias, setAlias] = useState(state.alias);
  const [ageGroup, setAgeGroup] = useState<string>(state.ageGroup);

  const handleContinue = () => {
    updateState({
      alias: alias.trim() || 'amigo',
      ageGroup: ageGroup as any
    });
    navigate('/dashboard');
  };

  const handleVoiceAlias = (transcript: string) => {
    setAlias(transcript);
  };

  return (
    <>
      <SakuraPetals />
      <div className="container" style={{ textAlign: 'center', paddingTop: '4vh', maxWidth: '600px', position: 'relative', zIndex: 2 }}>
        <h2>Primero, vamos a configurar tu espacio</h2>

        <div style={{ textAlign: 'left', marginBottom: '30px', marginTop: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>
            ¿Cómo te gustaría llamarte aquí? (Escribe o habla por micrófono)
          </label>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <input
              type="text"
              value={alias}
              onChange={(e) => setAlias(e.target.value)}
              placeholder="Tu alias o apodo..."
              autoComplete="off"
              style={{
                flexGrow: 1,
                padding: '14px',
                border: '2px solid var(--bg-secondary)',
                borderRadius: '12px',
                fontFamily: 'inherit',
                fontSize: '1rem',
                backgroundColor: 'var(--surface)',
                color: 'var(--text-main)'
              }}
            />
            <VoiceInput onTranscript={handleVoiceAlias} />
          </div>
        </div>

        <h3 style={{ marginBottom: '15px' }}>Selecciona tu edad:</h3>

        <div className="flex-col" style={{ gap: '15px', marginBottom: '30px' }}>
          <AgeCard
            emoji="🧸"
            text="3 a 6 años"
            selected={ageGroup === '3-6'}
            onClick={() => setAgeGroup('3-6')}
          />
          <AgeCard
            emoji="🎒"
            text="7 a 11 años"
            selected={ageGroup === '7-11'}
            onClick={() => setAgeGroup('7-11')}
          />
          <AgeCard
            emoji="📱"
            text="12 a 15 años"
            selected={ageGroup === '12-15'}
            onClick={() => setAgeGroup('12-15')}
          />
        </div>

        <Button onClick={handleContinue} disabled={ageGroup === 'none'} fullWidth>
          Continuar
        </Button>
      </div>
    </>
  );
};

const AgeCard = ({ emoji, text, selected, onClick }: any) => {
  return (
    <button
      onClick={onClick}
      style={{
        backgroundColor: selected ? 'var(--primary-color)' : 'var(--bg-secondary)',
        color: selected ? 'var(--primary-text)' : 'var(--text-main)',
        border: `2px solid ${selected ? 'var(--primary-text)' : 'transparent'}`,
        borderRadius: 'var(--radius-card)',
        padding: '20px',
        textAlign: 'center',
        cursor: 'pointer',
        fontSize: '1.2rem',
        fontWeight: 600,
        transition: 'all var(--transition)',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '15px'
      }}
    >
      <span style={{ fontSize: '2rem' }}>{emoji}</span>
      {text}
    </button>
  );
};

export default AgeSelectPage;
