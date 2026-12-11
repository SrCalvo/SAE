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
  const [gender, setGender] = useState<'girl' | 'boy' | 'neutral'>(state.gender || 'neutral');

  const handleContinue = () => {
    updateState({
      alias: alias.trim() || (gender === 'girl' ? 'amiga' : gender === 'boy' ? 'amigo' : 'amigo'),
      ageGroup: ageGroup as any,
      gender: gender
    });
    navigate('/dashboard');
  };

  const handleVoiceAlias = (transcript: string) => {
    setAlias(transcript);
  };

  return (
    <>
      <SakuraPetals />
      <div className="container" style={{ textAlign: 'center', paddingTop: '3vh', maxWidth: '640px', position: 'relative', zIndex: 2 }}>
        <h2>Configura tu perfil para un trato personal</h2>

        {/* Alias Input */}
        <div style={{ textAlign: 'left', marginBottom: '24px', marginTop: '15px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>
            1. ¿Cómo te gustaría llamarte aquí? (Escribe o dicta por voz)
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

        {/* Gender Selection */}
        <div style={{ textAlign: 'left', marginBottom: '24px' }}>
          <label style={{ display: 'block', marginBottom: '10px', fontWeight: 600 }}>
            2. ¿Eres Niña o Niño? (Para adaptar el lenguaje de Lumi)
          </label>
          <div className="grid-3" style={{ gap: '10px', margin: 0 }}>
            <button
              type="button"
              onClick={() => setGender('girl')}
              style={{
                backgroundColor: gender === 'girl' ? '#B39DDB' : 'var(--bg-secondary)',
                color: gender === 'girl' ? 'white' : 'var(--text-main)',
                border: `2px solid ${gender === 'girl' ? '#7E57C2' : 'transparent'}`,
                padding: '14px 10px',
                borderRadius: '16px',
                cursor: 'pointer',
                fontWeight: 700,
                fontSize: '1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                transition: 'all var(--transition)'
              }}
            >
              👧 Niña
            </button>
            <button
              type="button"
              onClick={() => setGender('boy')}
              style={{
                backgroundColor: gender === 'boy' ? '#90CAF9' : 'var(--bg-secondary)',
                color: gender === 'boy' ? '#1565C0' : 'var(--text-main)',
                border: `2px solid ${gender === 'boy' ? '#1565C0' : 'transparent'}`,
                padding: '14px 10px',
                borderRadius: '16px',
                cursor: 'pointer',
                fontWeight: 700,
                fontSize: '1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                transition: 'all var(--transition)'
              }}
            >
              👦 Niño
            </button>
            <button
              type="button"
              onClick={() => setGender('neutral')}
              style={{
                backgroundColor: gender === 'neutral' ? '#80CBC4' : 'var(--bg-secondary)',
                color: gender === 'neutral' ? '#004D40' : 'var(--text-main)',
                border: `2px solid ${gender === 'neutral' ? '#004D40' : 'transparent'}`,
                padding: '14px 10px',
                borderRadius: '16px',
                cursor: 'pointer',
                fontWeight: 700,
                fontSize: '0.92rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                transition: 'all var(--transition)'
              }}
            >
              🌟 Amigo / Neutro
            </button>
          </div>
        </div>

        {/* Age Group Selection */}
        <div style={{ textAlign: 'left', marginBottom: '24px' }}>
          <label style={{ display: 'block', marginBottom: '10px', fontWeight: 600 }}>
            3. Selecciona tu etapa de edad:
          </label>
          <div className="flex-col" style={{ gap: '12px' }}>
            <AgeCard
              icon={<ToyIcon size={30} color={ageGroup === '3-6' ? 'var(--primary-text)' : 'var(--primary-color)'} />}
              text="3 a 6 años (Preescolar)"
              selected={ageGroup === '3-6'}
              onClick={() => setAgeGroup('3-6')}
            />
            <AgeCard
              icon={<BackpackIcon size={30} color={ageGroup === '7-11' ? 'var(--primary-text)' : 'var(--primary-color)'} />}
              text="7 a 11 años (Primaria)"
              selected={ageGroup === '7-11'}
              onClick={() => setAgeGroup('7-11')}
            />
            <AgeCard
              icon={<SmartphoneIcon size={30} color={ageGroup === '12-15' ? 'var(--primary-text)' : 'var(--primary-color)'} />}
              text="12 a 15 años (Secundaria)"
              selected={ageGroup === '12-15'}
              onClick={() => setAgeGroup('12-15')}
            />
          </div>
        </div>

        <Button onClick={handleContinue} disabled={ageGroup === 'none'} fullWidth>
          Guardar y Comenzar
        </Button>
      </div>
    </>
  );
};

const AgeCard = ({ icon, text, selected, onClick }: any) => {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        backgroundColor: selected ? 'var(--primary-color)' : 'var(--bg-secondary)',
        color: selected ? 'var(--primary-text)' : 'var(--text-main)',
        border: `2px solid ${selected ? 'var(--primary-text)' : 'transparent'}`,
        borderRadius: 'var(--radius-card)',
        padding: '16px 20px',
        textAlign: 'center',
        cursor: 'pointer',
        fontSize: '1.05rem',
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
