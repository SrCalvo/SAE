import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Lumi } from '../components/ui/Lumi';
import SakuraPetals from '../components/ui/SakuraPetals';

const WelcomePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <>
      <SakuraPetals />
      <div className="container" style={{ textAlign: 'center', paddingTop: '10vh', position: 'relative', zIndex: 2 }}>
        <div className="lumi-container">
          <Lumi />
        </div>
        <h1 className="welcome-title" style={{ fontSize: '2.5rem', marginBottom: '20px' }}>
          Bienvenido a SAE
        </h1>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <p className="welcome-text">
            Soy tu acompañante virtual. No soy un doctor ni una persona real, pero estoy aquí para escucharte, ayudarte a respirar y acompañarte.
          </p>
          <p className="welcome-text" style={{ marginTop: '15px', marginBottom: '30px' }}>
            <strong>Recuerda:</strong> Si necesitas ayuda humana urgente, siempre podrás pedir auxilio.
          </p>
          <Button onClick={() => navigate('/age-select')}>Comenzar</Button>
        </div>
      </div>
    </>
  );
};

export default WelcomePage;
