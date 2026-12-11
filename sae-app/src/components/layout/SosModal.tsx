import React from 'react';
import { Button } from '../ui/Button';
import './SosModal.css';

interface SosModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SosModal: React.FC<SosModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="modal">
      <div className="modal-content card-sos">
        <h2 style={{ color: 'var(--alert-color)' }}>No estás solo.</h2>
        <p>Lo que sientes es muy importante. SAE es un programa y no puede ayudarte en una emergencia real, pero hay personas que sí pueden y quieren escucharte.</p>
        <div className="sos-actions" style={{ marginTop: '20px' }}>
          <a href="tel:911" style={{ textDecoration: 'none' }}>
            <Button variant="sos" fullWidth>📞 Llamar al 911 (Emergencias)</Button>
          </a>
          <Button
            variant="outline"
            fullWidth
            style={{ borderColor: 'var(--alert-color)', color: 'var(--text-main)' }}
            onClick={() => alert("Simulación: Avisar a Adulto de Confianza.")}
          >
            👤 Avisar a mi Adulto de Confianza
          </Button>
        </div>
        <div style={{ marginTop: '20px' }}>
          <Button variant="outline" fullWidth onClick={onClose} style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-main)' }}>
            Volver a SAE
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SosModal;
