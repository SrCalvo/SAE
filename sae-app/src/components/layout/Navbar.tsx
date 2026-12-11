import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { HomeIcon, HeadphonesIcon, SettingsIcon, ShieldIcon } from '../ui/Icons';
import './Navbar.css';

interface NavbarProps {
  onSosClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onSosClick }) => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="nav-brand">SAE</div>
      <div className="nav-actions">
        <button
          onClick={() => navigate('/dashboard')}
          aria-label="Ir al inicio"
          title="Inicio"
          className={location.pathname === '/dashboard' ? 'active' : ''}
        >
          <HomeIcon size={22} />
          <span>Inicio</span>
        </button>
        <button
          onClick={() => navigate('/activities')}
          aria-label="Ir a actividades"
          title="Actividades"
          className={location.pathname === '/activities' ? 'active' : ''}
        >
          <HeadphonesIcon size={22} />
          <span>Relajar</span>
        </button>
        <button
          onClick={() => navigate('/settings')}
          aria-label="Mi espacio (Configuración)"
          title="Mi espacio"
          className={location.pathname === '/settings' ? 'active' : ''}
        >
          <SettingsIcon size={22} />
          <span>Espacio</span>
        </button>
        <button
          onClick={onSosClick}
          className="btn-sos"
          aria-label="Ayuda rápida SOS"
        >
          <ShieldIcon size={18} color="white" />
          <span>SOS</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
