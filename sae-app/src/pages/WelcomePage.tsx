import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Lumi } from '../components/ui/Lumi';
import { TextToSpeech } from '../components/ui/TextToSpeech';
import SakuraPetals from '../components/ui/SakuraPetals';

const WelcomePage: React.FC = () => {
  const navigate = useNavigate();

  const welcomeText = "Bienvenido a SAE. Soy Lumi, tu acompañante virtual. No soy un doctor ni una persona real, pero estoy aquí para escucharte, ayudarte a respirar y sugerirte actividades tranquilas. Si necesitas ayuda humana urgente, siempre puedes presionar el botón SOS.";

  return (
    <>
      <SakuraPetals />
      <div className="container" style={{ textAlign: 'center', paddingTop: '4vh', maxWidth: '600px', position: 'relative', zIndex: 2 }}>

        <div className="lumi-hero-card">
          <Lumi />
          <h1 className="welcome-title" style={{ fontSize: '2.2rem', marginBottom: '8px' }}>
            Bienvenido a SAE
          </h1>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-main)', marginBottom: '10px' }}>
            Tu espacio seguro de acompañamiento emocional.
          </p>
          <div style={{ marginTop: '8px' }}>
            <TextToSpeech text={welcomeText} size={18} />
          </div>
        </div>

        <div className="card" style={{ padding: '25px', textAlign: 'left' }}>
          <p className="welcome-text" style={{ fontSize: '1rem', color: 'var(--text-main)', lineHeight: '1.6' }}>
            Soy <strong>Lumi</strong>, tu acompañante virtual. No soy un doctor ni una persona real, pero estoy aquí para escucharte, ayudarte a respirar y sugerirte actividades tranquilas.
          </p>
          <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '15px', borderRadius: '12px', marginTop: '15px', borderLeft: '4px solid var(--primary-color)' }}>
            <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-main)' }}>
              🛡️ <strong>Recuerda:</strong> Si necesitas ayuda humana urgente o te sientes en peligro, siempre puedes presionar el botón <strong>SOS</strong>.
            </p>
          </div>
        </div>

        <Button onClick={() => navigate('/age-select')} fullWidth style={{ marginTop: '15px' }}>
          Comenzar Experiencia
        </Button>
      </div>
    </>
  );
};

export default WelcomePage;
