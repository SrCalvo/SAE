import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Lumi } from '../components/ui/Lumi';
import { VoiceInput } from '../components/ui/VoiceInput';
import { useAppContext } from '../contexts/AppContext';

const NUANCED_WORDS: Record<string, string[]> = {
  feliz: ['Entusiasmado', 'Tranquilo', 'Con energía', 'Agradecido', 'Orgulloso'],
  normal: ['Calmado', 'Neutral', 'Pensativo', 'Con ganas de descansar'],
  triste: ['Solo', 'Nostálgico', 'Cansado', 'Con ganas de llorar', 'Apesadumbrado'],
  enojado: ['Frustrado', 'Molesto', 'Impaciente', 'Incomprendido'],
  miedo: ['Abrumado', 'Inseguro', 'Nervioso', 'Asustado'],
  nose: ['Confundido', 'Cansado', 'Buscando respuestas']
};

const EmotionsPage: React.FC = () => {
  const navigate = useNavigate();
  const { state, updateState } = useAppContext();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [emotion, setEmotion] = useState<string>('');
  const [nuance, setNuance] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [completed, setCompleted] = useState(false);

  const isKid = state.ageGroup === '3-6';

  const handleSelectEmotion = (val: string) => {
    setEmotion(val);
    if (isKid) {
      setStep(3); // Kids jump straight to self-regulation card
    } else {
      setStep(2);
    }
  };

  const handleFinish = () => {
    updateState({
      activeCheckIn: {
        emotion,
        nuance: nuance || undefined,
        notes: notes.trim() || undefined,
        timestamp: Date.now()
      }
    });
    setCompleted(true);
  };

  const handleVoiceTranscript = (text: string) => {
    setNotes(prev => prev ? `${prev} ${text}` : text);
  };

  if (completed) {
    return (
      <Card style={{ textAlign: 'center', marginTop: '20px', padding: '30px' }}>
        <div className="lumi-container">
          <Lumi state="empathy" />
        </div>
        <h2>¡Gracias por registrar cómo te sientes!</h2>
        <p style={{ fontSize: '1rem', color: 'var(--text-main)', marginTop: '10px' }}>
          Identificar tus emociones es un superpoder. Tus respuestas han preparado a Lumi para conversar contigo de forma personalizada.
        </p>

        <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '20px', borderRadius: 'var(--radius-card)', marginTop: '20px', textAlign: 'left' }}>
          <h4 style={{ margin: '0 0 10px', color: 'var(--primary-color)' }}>🌱 Resumen de tu Check-in:</h4>
          <p style={{ margin: '0 0 6px', fontSize: '0.95rem' }}>
            • <strong>Estado:</strong> {emotion.toUpperCase()} {nuance ? `(${nuance})` : ''}
          </p>
          {notes && (
            <p style={{ margin: 0, fontSize: '0.9rem', fontStyle: 'italic', color: 'var(--text-muted)' }}>
              "{notes}"
            </p>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '25px' }}>
          <Button onClick={() => navigate('/chat')} fullWidth style={{ backgroundColor: 'var(--primary-color)', color: 'var(--primary-text)' }}>
            🤖 Platicar con Lumi sobre cómo me siento
          </Button>
          <Button variant="outline" onClick={() => navigate('/activities')}>
            🧘 Ir a Ejercicios de Respiración
          </Button>
          <Button variant="outline" onClick={() => navigate('/dashboard')} style={{ border: 'none' }}>
            Volver al Tablero
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card style={{ marginTop: '20px' }}>

      {/* Top Step Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <Button variant="back" onClick={() => step > 1 ? setStep((step - 1) as any) : navigate('/dashboard')}>
          ⬅ {step > 1 ? 'Atrás' : 'Volver al inicio'}
        </Button>
        <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>
          Paso {step} de {isKid ? 2 : 3}
        </span>
      </div>

      {/* STEP 1: Main Emotion */}
      {step === 1 && (
        <>
          <h2>¿Cómo te sientes en este momento?</h2>
          <p>Tómate un segundo para sentir tu cuerpo y tu mente.</p>

          <div className="grid-3" style={{ marginTop: '20px' }}>
            <EmotionCard emoji="😊" text="Feliz" val="feliz" selected={emotion === 'feliz'} onClick={() => handleSelectEmotion('feliz')} />
            <EmotionCard emoji="😐" text="Normal / Bien" val="normal" selected={emotion === 'normal'} onClick={() => handleSelectEmotion('normal')} />
            <EmotionCard emoji="😢" text="Triste" val="triste" selected={emotion === 'triste'} onClick={() => handleSelectEmotion('triste')} />
            <EmotionCard emoji="😠" text="Enojado" val="enojado" selected={emotion === 'enojado'} onClick={() => handleSelectEmotion('enojado')} />
            <EmotionCard emoji="😨" text="Preocupado" val="miedo" selected={emotion === 'miedo'} onClick={() => handleSelectEmotion('miedo')} />
            <EmotionCard emoji="🤔" text="No lo sé" val="nose" selected={emotion === 'nose'} onClick={() => handleSelectEmotion('nose')} />
          </div>
        </>
      )}

      {/* STEP 2: Nuance selection */}
      {step === 2 && (
        <>
          <h2>¿Qué palabra describe mejor lo que sientes?</h2>
          <p>Elegir la palabra adecuada nos ayuda a entender nuestra mente.</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '20px' }}>
            {(NUANCED_WORDS[emotion] || NUANCED_WORDS['normal']).map((word) => (
              <button
                key={word}
                onClick={() => setNuance(word)}
                style={{
                  backgroundColor: nuance === word ? 'var(--primary-color)' : 'var(--bg-secondary)',
                  color: nuance === word ? 'var(--primary-text)' : 'var(--text-main)',
                  border: `2px solid ${nuance === word ? 'var(--primary-text)' : 'transparent'}`,
                  borderRadius: 'var(--radius-card)',
                  padding: '16px 20px',
                  fontSize: '1.05rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all var(--transition)'
                }}
              >
                {word}
              </button>
            ))}
          </div>

          <Button onClick={() => setStep(3)} style={{ marginTop: '25px' }} fullWidth>
            Siguiente
          </Button>
        </>
      )}

      {/* STEP 3: Reflection & Self-regulation */}
      {step === 3 && (
        <>
          <div style={{ textAlign: 'center', backgroundColor: 'var(--bg-secondary)', padding: '20px', borderRadius: 'var(--radius-card)', marginBottom: '20px' }}>
            <span style={{ fontSize: '3rem', display: 'block', marginBottom: '10px' }}>🧘‍♂️</span>
            <h3 style={{ margin: 0 }}>Tarjeta de Autorregulación</h3>
            <p style={{ margin: '8px 0 0', fontSize: '0.95rem' }}>
              "Está bien sentir lo que sientes. Puedo tomar aire profundo y encontrar mi calma interna."
            </p>
          </div>

          {!isKid && (
            <div style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <label style={{ fontWeight: 600 }}>
                  (Opcional) ¿Quieres escribir o hablar sobre lo que pasó?
                </label>
                <VoiceInput onTranscript={handleVoiceTranscript} />
              </div>
              <textarea
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Escribe o presiona el micrófono para hablar..."
                style={{
                  width: '100%',
                  padding: '14px',
                  border: '2px solid var(--bg-secondary)',
                  borderRadius: '12px',
                  fontFamily: 'inherit',
                  fontSize: '1rem',
                  backgroundColor: 'var(--surface)',
                  color: 'var(--text-main)'
                }}
              />
            </div>
          )}

          <Button onClick={handleFinish} fullWidth>
            Guardar y Conectar con Lumi
          </Button>
        </>
      )}

    </Card>
  );
};

const EmotionCard = ({ emoji, text, selected, onClick }: any) => (
  <button
    type="button"
    onClick={onClick}
    style={{
      backgroundColor: selected ? 'var(--primary-color)' : 'var(--bg-secondary)',
      color: selected ? 'var(--primary-text)' : 'var(--text-main)',
      border: `2px solid ${selected ? 'var(--primary-text)' : 'transparent'}`,
      borderRadius: 'var(--radius-card)',
      padding: '20px 10px',
      textAlign: 'center',
      cursor: 'pointer',
      transition: 'all var(--transition)',
      fontWeight: 600
    }}
  >
    <span style={{ fontSize: '2.8rem', display: 'block', marginBottom: '8px' }}>{emoji}</span>
    {text}
  </button>
);

export default EmotionsPage;
