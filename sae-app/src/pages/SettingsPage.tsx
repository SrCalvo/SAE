import React from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useAppContext } from '../contexts/AppContext';

const SettingsPage: React.FC = () => {
  const { state, updateState, resetSettings } = useAppContext();

  return (
    <Card style={{ marginTop: '20px' }}>
      <h2>Mi Espacio (Ajustes de diseño y accesibilidad)</h2>
      <p>Personaliza SAE para que sea tu refugio perfecto. Estos cambios solo se guardan en tu dispositivo.</p>

      {/* Themes */}
      <div style={{ marginBottom: '30px', marginTop: '20px' }}>
        <h3 style={{ borderBottom: '2px solid var(--bg-secondary)', paddingBottom: '10px', marginBottom: '15px' }}>🎨 Temas de Color</h3>
        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
          <ColorBtn bg="#4DB6AC" label="Menta" sel={state.theme === 'theme-menta'} onClick={() => updateState({ theme: 'theme-menta' })} />
          <ColorBtn bg="#D9CCF5" label="Lavanda" sel={state.theme === 'theme-lavanda'} onClick={() => updateState({ theme: 'theme-lavanda' })} />
          <ColorBtn bg="#FFC6A5" label="Atardecer" sel={state.theme === 'theme-atardecer'} onClick={() => updateState({ theme: 'theme-atardecer' })} />
          <ColorBtn bg="#81C784" label="Bosque" sel={state.theme === 'theme-bosque'} onClick={() => updateState({ theme: 'theme-bosque' })} />
          <ColorBtn bg="#9FA8DA" label="Cielo Noche" sel={state.theme === 'theme-noche'} onClick={() => updateState({ theme: 'theme-noche' })} />
        </div>
      </div>

      {/* Voice Speed & Reading */}
      <div style={{ marginBottom: '30px' }}>
        <h3 style={{ borderBottom: '2px solid var(--bg-secondary)', paddingBottom: '10px', marginBottom: '15px' }}>🔊 Lectura por Voz de Lumi</h3>
        <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', display: 'block', marginBottom: '12px' }}>
          Velocidad de reproducción de la voz sintética:
        </span>
        <div className="grid-3">
          <SelectBtn text="Lento 🐢" sel={state.voiceSpeed === 'slow'} onClick={() => updateState({ voiceSpeed: 'slow' })} />
          <SelectBtn text="Normal 💬" sel={state.voiceSpeed === 'normal'} onClick={() => updateState({ voiceSpeed: 'normal' })} />
          <SelectBtn text="Rápido ⚡" sel={state.voiceSpeed === 'fast'} onClick={() => updateState({ voiceSpeed: 'fast' })} />
        </div>
      </div>

      {/* Sakura Effect Toggle */}
      <div style={{ marginBottom: '30px' }}>
        <h3 style={{ borderBottom: '2px solid var(--bg-secondary)', paddingBottom: '10px', marginBottom: '15px' }}>🌸 Efectos de Fondo</h3>
        <div className="grid-2">
          <SelectBtn text="Lluvia de Sakura 🌸" sel={state.sakuraEnabled} onClick={() => updateState({ sakuraEnabled: true })} />
          <SelectBtn text="Sin Pétalos 🚫" sel={!state.sakuraEnabled} onClick={() => updateState({ sakuraEnabled: false })} />
        </div>
      </div>

      {/* Mode */}
      <div style={{ marginBottom: '30px' }}>
        <h3 style={{ borderBottom: '2px solid var(--bg-secondary)', paddingBottom: '10px', marginBottom: '15px' }}>🌓 Modo de Pantalla</h3>
        <div className="grid-2">
          <SelectBtn text="Modo Claro ☀️" sel={state.mode === 'light'} onClick={() => updateState({ mode: 'light' })} />
          <SelectBtn text="Modo Oscuro 🌙" sel={state.mode === 'dark-mode'} onClick={() => updateState({ mode: 'dark-mode' })} />
        </div>
      </div>

      {/* Card Style */}
      <div style={{ marginBottom: '30px' }}>
        <h3 style={{ borderBottom: '2px solid var(--bg-secondary)', paddingBottom: '10px', marginBottom: '15px' }}>🖼️ Estilo de Tarjetas</h3>
        <div className="grid-3">
          <SelectBtn text="Suave" sel={state.card === 'card-suave'} onClick={() => updateState({ card: 'card-suave' })} />
          <SelectBtn text="Compacto" sel={state.card === 'card-compacto'} onClick={() => updateState({ card: 'card-compacto' })} />
          <SelectBtn text="Ilustrado" sel={state.card === 'card-ilustrado'} onClick={() => updateState({ card: 'card-ilustrado' })} />
        </div>
      </div>

      {/* Backgrounds */}
      <div style={{ marginBottom: '30px' }}>
        <h3 style={{ borderBottom: '2px solid var(--bg-secondary)', paddingBottom: '10px', marginBottom: '15px' }}>✨ Fondos</h3>
        <div className="grid-3">
          <SelectBtn text="Limpio" sel={state.bg === 'bg-limpio'} onClick={() => updateState({ bg: 'bg-limpio' })} />
          <SelectBtn text="Formas suaves" sel={state.bg === 'bg-formas'} onClick={() => updateState({ bg: 'bg-formas' })} />
          <SelectBtn text="Ilustrado" sel={state.bg === 'bg-ilustrado'} onClick={() => updateState({ bg: 'bg-ilustrado' })} />
        </div>
      </div>

      {/* Typography & Accessibility */}
      <div style={{ marginBottom: '30px' }}>
        <h3 style={{ borderBottom: '2px solid var(--bg-secondary)', paddingBottom: '10px', marginBottom: '15px' }}>🔤 Accesibilidad y Tipografía</h3>
        <div className="grid-2">
          <SelectBtn text="Tipografía Estándar" sel={state.font === 'font-poppins'} onClick={() => updateState({ font: 'font-poppins' })} />
          <SelectBtn text="Lectura Fácil (Dislexia)" sel={state.font === 'font-dyslexic'} onClick={() => updateState({ font: 'font-dyslexic' })} />
        </div>
        <div className="grid-2">
          <SelectBtn text="Texto Normal" sel={state.text === 'text-normal'} onClick={() => updateState({ text: 'text-normal' })} />
          <SelectBtn text="Texto Grande" sel={state.text === 'text-large'} onClick={() => updateState({ text: 'text-large' })} />
        </div>
        <div className="grid-2">
          <SelectBtn text="Animaciones Activas" sel={state.motion === 'motion-normal'} onClick={() => updateState({ motion: 'motion-normal' })} />
          <SelectBtn text="Reducir Movimiento" sel={state.motion === 'motion-reduced'} onClick={() => updateState({ motion: 'motion-reduced' })} />
        </div>
      </div>

      <Button variant="outline" onClick={resetSettings} fullWidth>
        Restaurar Valores por Defecto
      </Button>
    </Card>
  );
};

const ColorBtn = ({ bg, label, sel, onClick }: any) => (
  <button
    onClick={onClick}
    title={label}
    style={{
      width: '48px', height: '48px', borderRadius: '50%',
      backgroundColor: bg,
      border: `3px solid ${sel ? 'var(--text-main)' : 'transparent'}`,
      transform: sel ? 'scale(1.12)' : 'scale(1)',
      cursor: 'pointer',
      transition: 'all 0.2s',
      boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
    }}
  />
);

const SelectBtn = ({ text, sel, onClick }: any) => (
  <button
    onClick={onClick}
    style={{
      backgroundColor: sel ? 'var(--primary-color)' : 'var(--bg-secondary)',
      color: sel ? 'var(--primary-text)' : 'var(--text-main)',
      border: `2px solid ${sel ? 'var(--primary-text)' : 'transparent'}`,
      padding: '15px',
      borderRadius: 'var(--radius-card)',
      cursor: 'pointer',
      fontWeight: 600,
      fontFamily: 'inherit',
      fontSize: '1rem',
      transition: 'all 0.2s'
    }}
  >
    {text}
  </button>
);

export default SettingsPage;
