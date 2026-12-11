import React, { useState, useEffect } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { TrashIcon, SunIcon, MoonIcon } from '../components/ui/Icons';
import { useAppContext } from '../contexts/AppContext';
import { getFemaleSpanishVoices, speakFemaleText } from '../utils/speech';

const SettingsPage: React.FC = () => {
  const { state, updateState, resetSettings, clearCheckIn } = useAppContext();
  const [clearedNotice, setClearedNotice] = useState(false);
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    const updateVoices = () => {
      const voices = getFemaleSpanishVoices();
      setAvailableVoices(voices);
    };

    updateVoices();
    if ('speechSynthesis' in window && window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = updateVoices;
    }
  }, []);

  const handleClearMemory = () => {
    localStorage.removeItem('sae-prefs');
    localStorage.removeItem('sae-cookie-notice');
    clearCheckIn();
    resetSettings();
    setClearedNotice(true);
    setTimeout(() => setClearedNotice(false), 4000);
  };

  const handleTestVoice = () => {
    speakFemaleText(
      "Hola, soy Lumi. Esta es mi voz femenina para acompañarte en tu día.",
      state.voiceSpeed,
      state.selectedVoiceName
    );
  };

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

      {/* Voice Selection & Speed */}
      <div style={{ marginBottom: '30px' }}>
        <h3 style={{ borderBottom: '2px solid var(--bg-secondary)', paddingBottom: '10px', marginBottom: '15px' }}>🔊 Seleccionar Voz Femenina de Lumi</h3>

        {availableVoices.length > 0 && (
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '6px' }}>
              Elige la voz femenina instalada en tu dispositivo:
            </label>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <select
                value={state.selectedVoiceName}
                onChange={(e) => updateState({ selectedVoiceName: e.target.value })}
                style={{
                  flexGrow: 1,
                  padding: '12px 14px',
                  borderRadius: '12px',
                  border: '2px solid var(--bg-secondary)',
                  backgroundColor: 'var(--surface)',
                  color: 'var(--text-main)',
                  fontSize: '0.95rem',
                  fontFamily: 'inherit'
                }}
              >
                <option value="">✨ Detección Automática (Mejor Voz Femenina)</option>
                {availableVoices.map((v) => (
                  <option key={v.name} value={v.name}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
              <Button onClick={handleTestVoice} style={{ padding: '12px 16px', minWidth: 'auto', fontSize: '0.9rem' }}>
                🔊 Probar
              </Button>
            </div>
          </div>
        )}

        <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', display: 'block', marginBottom: '12px' }}>
          Velocidad de reproducción de la voz:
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
          <button
            onClick={() => updateState({ mode: 'light' })}
            style={{
              backgroundColor: state.mode === 'light' ? 'var(--primary-color)' : 'var(--bg-secondary)',
              color: state.mode === 'light' ? 'var(--primary-text)' : 'var(--text-main)',
              border: `2px solid ${state.mode === 'light' ? 'var(--primary-text)' : 'transparent'}`,
              padding: '15px', borderRadius: 'var(--radius-card)', cursor: 'pointer', fontWeight: 600,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
            }}
          >
            <SunIcon size={20} /> Modo Claro
          </button>
          <button
            onClick={() => updateState({ mode: 'dark-mode' })}
            style={{
              backgroundColor: state.mode === 'dark-mode' ? 'var(--primary-color)' : 'var(--bg-secondary)',
              color: state.mode === 'dark-mode' ? 'var(--primary-text)' : 'var(--text-main)',
              border: `2px solid ${state.mode === 'dark-mode' ? 'var(--primary-text)' : 'transparent'}`,
              padding: '15px', borderRadius: 'var(--radius-card)', cursor: 'pointer', fontWeight: 600,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
            }}
          >
            <MoonIcon size={20} /> Modo Oscuro
          </button>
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

      {/* Advanced Data Clear & Privacy Section */}
      <div style={{ marginBottom: '30px', backgroundColor: 'var(--bg-secondary)', padding: '20px', borderRadius: 'var(--radius-card)' }}>
        <h3 style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <TrashIcon size={22} color="var(--alert-color)" /> Gestión de Memoria Local & Datos
        </h3>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '15px' }}>
          Para pruebas en navegador local, puedes purgar de forma inmediata todas las preferencias guardadas en tu memoria `localStorage`:
        </p>

        {clearedNotice && (
          <div style={{ backgroundColor: '#81C784', color: 'white', padding: '10px', borderRadius: '8px', marginBottom: '12px', textAlign: 'center', fontWeight: 600 }}>
            ✓ Se ha borrado toda la memoria local y reiniciado la sesión.
          </div>
        )}

        <Button
          onClick={handleClearMemory}
          variant="outline"
          fullWidth
          style={{ borderColor: 'var(--alert-color)', color: 'var(--alert-color)' }}
        >
          Borrar Memoria Local y Reiniciar Sesión
        </Button>
      </div>

      <Button variant="outline" onClick={resetSettings} fullWidth>
        Restaurar Ajustes por Defecto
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
