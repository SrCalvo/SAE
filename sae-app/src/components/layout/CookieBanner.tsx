import React, { useState, useEffect } from 'react';
import './CookieBanner.css';

export const CookieBanner: React.FC = () => {
  const [accepted, setAccepted] = useState(true);

  useEffect(() => {
    const consent = localStorage.getItem('sae-cookie-notice');
    if (!consent) {
      setAccepted(false);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('sae-cookie-notice', 'true');
    setAccepted(true);
  };

  if (accepted) return null;

  return (
    <div className="cookie-banner" role="region" aria-label="Aviso de Privacidad y Almacenamiento Local">
      <div className="cookie-content">
        <span>
          🍪 <strong>Privacidad e Información:</strong> SAE utiliza únicamente almacenamiento local técnico en tu dispositivo para recordar tus colores y ajustes visuales. No utilizamos cookies de rastreo comercial ni publicidad.
        </span>
        <button onClick={handleAccept} className="cookie-btn">
          Entendido
        </button>
      </div>
    </div>
  );
};

export default CookieBanner;
