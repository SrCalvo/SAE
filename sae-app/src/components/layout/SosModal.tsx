import React, { useState } from 'react';
import { Button } from '../ui/Button';
import './SosModal.css';

interface SosModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SosModal: React.FC<SosModalProps> = ({ isOpen, onClose }) => {
  const [adultAlerted, setAdultAlerted] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="sos-title">
      <div className="modal-content card-sos">
        <h2 id="sos-title" style={{ color: 'var(--alert-color)', marginBottom: '10px' }}>
          No estás solo. Pedir ayuda es de valientes.
        </h2>
        <p style={{ fontSize: '0.95rem', color: 'var(--text-main)', marginBottom: '15px' }}>
          SAE es una herramienta digital de acompañamiento en modo demostración. <strong>No envía alertas automáticas a ninguna persona ni autoridad.</strong>
        </p>

        <div className="sos-actions" style={{ marginTop: '20px' }}>
          <a href="tel:911" style={{ textDecoration: 'none' }}>
            <Button variant="sos" fullWidth>📞 Llamar al 911 (Emergencias México)</Button>
          </a>

          <a href="tel:8009112000" style={{ textDecoration: 'none' }}>
            <Button variant="outline" fullWidth style={{ borderColor: 'var(--alert-color)', color: 'var(--text-main)' }}>
              💚 Línea de la Vida (800 911 2000)
            </Button>
          </a>

          {!adultAlerted ? (
            <Button
              variant="outline"
              fullWidth
              style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-main)', border: 'none' }}
              onClick={() => setAdultAlerted(true)}
            >
              👤 Avisar a mi Adulto de Confianza (Simulación)
            </Button>
          ) : (
            <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '12px', borderRadius: '12px', fontSize: '0.88rem', color: 'var(--text-main)' }}>
              ℹ️ <strong>Aviso de Demostración:</strong> En la versión de producción conectada con tutores, se notificará al contacto registrado. En este modo demostración no se ha enviado ningún mensaje.
            </div>
          )}
        </div>

        <div style={{ marginTop: '20px' }}>
          <Button variant="outline" fullWidth onClick={() => { setAdultAlerted(false); onClose(); }} style={{ border: 'none', color: 'var(--text-muted)' }}>
            Volver a SAE
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SosModal;
