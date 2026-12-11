import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Lumi } from '../components/ui/Lumi';
import { useAppContext } from '../contexts/AppContext';

const EmotionsPage: React.FC = () => {
  const navigate = useNavigate();
  const { state } = useAppContext();
  const [emotion, setEmotion] = useState<string>('');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const isKid = state.ageGroup === '3-6';

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <Card style={{ textAlign: 'center', marginTop: '20px' }}>
        <div className="lumi-container">
          <Lumi state="empathy" />
        </div>
        <h2>Gracias por compartirlo conmigo.</h2>
        <p>Hablar de lo que sentimos es de valientes. Como esta es una versión de prueba, lo que escribiste se ha esfumado de forma segura y no se guardó en ningún lugar.</p>

        {!isKid && (
          <div style={{ marginTop: '20px', borderTop: '1px solid var(--bg-secondary)', paddingTop: '20px', textAlign: 'left' }}>
            <h3 style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>Simulación de IA (Offline):</h3>
            <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '15px', borderRadius: 'var(--radius-card)', marginTop: '10px' }}>
              Te entiendo. Aquí estoy para acompañarte. Si quieres podemos intentar relajarnos o buscar a alguien que te abrace.
            </div>
          </div>
        )}

        <div style={{ marginTop: '30px' }}>
          <Button variant="outline" onClick={() => navigate('/dashboard')}>Volver al Tablero</Button>
        </div>
      </Card>
    );
  }

  return (
    <Card style={{ marginTop: '20px' }}>
      <Button variant="back" onClick={() => navigate('/dashboard')}>⬅ Volver</Button>

      <h2 style={{ marginTop: '10px' }}>¿Cómo te sientes en este momento?</h2>

      <div className="grid-3">
        <EmotionBtn emoji="😊" text="Feliz" val="feliz" sel={emotion} set={setEmotion} />
        <EmotionBtn emoji="😐" text="Normal" val="normal" sel={emotion} set={setEmotion} />
        <EmotionBtn emoji="😢" text="Triste" val="triste" sel={emotion} set={setEmotion} />
        <EmotionBtn emoji="😠" text="Enojado" val="enojado" sel={emotion} set={setEmotion} />
        <EmotionBtn emoji="😨" text="Preocupado" val="miedo" sel={emotion} set={setEmotion} />
        <EmotionBtn emoji="🤔" text="No lo sé" val="nose" sel={emotion} set={setEmotion} />
      </div>

      {isKid ? (
        <div style={{ marginTop: '30px', textAlign: 'center' }}>
          <Button onClick={() => handleSubmit()} disabled={!emotion} fullWidth>
            Ya terminé
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ marginTop: '30px' }}>
          <p style={{ marginBottom: '15px' }}><em>(Opcional) Si quieres, puedes contarme un poco más:</em></p>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>
              Si quieres, escríbeme lo que estás pensando (nadie más leerá esto):
            </label>
            <textarea
              rows={4}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Escribe aquí tus pensamientos..."
              style={{
                width: '100%',
                padding: '14px',
                border: '2px solid var(--bg-secondary)',
                borderRadius: '12px',
                fontFamily: 'inherit',
                fontSize: '1rem',
                backgroundColor: 'var(--surface)',
                color: 'var(--text-main)',
                resize: 'vertical'
              }}
            />
          </div>

          <Button type="submit" disabled={!emotion && !details.trim()} fullWidth>
            Terminar y dejar ir
          </Button>
        </form>
      )}
    </Card>
  );
};

const EmotionBtn = ({ emoji, text, val, sel, set }: any) => {
  const isSelected = sel === val;
  return (
    <button
      type="button"
      onClick={() => set(val)}
      style={{
        backgroundColor: isSelected ? 'var(--primary-color)' : 'var(--bg-secondary)',
        color: isSelected ? 'var(--primary-text)' : 'var(--text-main)',
        border: `2px solid ${isSelected ? 'var(--primary-text)' : 'transparent'}`,
        borderRadius: 'var(--radius-card)',
        padding: '20px',
        textAlign: 'center',
        cursor: 'pointer',
        transition: 'all var(--transition)',
        fontWeight: 600
      }}
    >
      <span style={{ fontSize: '3rem', display: 'block', marginBottom: '10px' }}>{emoji}</span>
      {text}
    </button>
  );
};

export default EmotionsPage;
