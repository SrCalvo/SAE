import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { VoiceInput } from '../components/ui/VoiceInput';
import { ToyIcon, BackpackIcon, SmartphoneIcon } from '../components/ui/Icons';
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

        <h3 style={{ marginBottom: '15px' }}>Selecciona tu etapa o edad:</h3>

        <div className="flex-col" style={{ gap: '15px', marginBottom: '30px' }}>
          <AgeCard
            icon={<ToyIcon size={32} color={ageGroup === '3-6' ? 'var(--primary-text)' : 'var(--primary-color)'} />}
            text="3 a 6 años (Preescolar)"
            selected={ageGroup === '3-6'}
            onClick={() => setAgeGroup('3-6')}
          />
          <AgeCard
            icon={<BackpackIcon size={32} color={ageGroup === '7-11' ? 'var(--primary-text)' : 'var(--primary-color)'} />}
            text="7 a 11 años (Primaria)"
            selected={ageGroup === '7-11'}
            onClick={() => setAgeGroup('7-11')}
          />
          <AgeCard
            icon={<SmartphoneIcon size={32} color={ageGroup === '12-15' ? 'var(--primary-text)' : 'var(--primary-color)'} />}
            text="12 a 15 años (Secundaria)"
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

const AgeCard = ({ icon, text, selected, onClick }: any) => {
  return (
    <button
      onClick={onClick}
      style={{
        backgroundColor: selected ? 'var(--primary-color)' : 'var(--bg-secondary)',
        color: selected ? 'var(--primary-text)' : 'var(--text-main)',
        border: `2px solid ${selected ? 'var(--primary-text)' : 'transparent'}`,
        borderRadius: 'var(--radius-card)',
        padding: '18px 20px',
        textAlign: 'center',
        cursor: 'pointer',
        fontSize: '1.1rem',
        fontWeight: 600,
        transition: 'all var(--transition)',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '15px'
      }}
    >
      {icon}
      {text}
    </button>
  );
};

export default AgeSelectPage;
