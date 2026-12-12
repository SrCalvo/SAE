import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { TrashIcon, SunIcon, MoonIcon, RotateCcwIcon } from '../components/ui/Icons';
import { useAppContext } from '../contexts/AppContext';
import { getFemaleSpanishVoices, speakFemaleText } from '../utils/speech';

const SettingsPage: React.FC = () => {
  const navigate = useNavigate();
  const { state, updateState, resetSettings, clearCheckIn, resetAppFromScratch } = useAppContext();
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

  const handleResetFromScratch = () => {
    resetAppFromScratch();
    navigate('/age-select');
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

      {/* Gender Selection */}
      <div style={{ marginBottom: '30px', marginTop: '20px' }}>
        <h3 style={{ borderBottom: '2px solid var(--bg-secondary)', paddingBottom: '10px', marginBottom: '15px' }}>👤 Identidad y Tratamiento de Lenguaje</h3>
        <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', display: 'block', marginBottom: '12px' }}>
          Adaptación del lenguaje de Lumi:
        </span>
        <div className="grid-3">
          <button
            type="button"
            onClick={() => updateState({ gender: 'girl' })}
            style={{
              backgroundColor: state.gender === 'girl' ? '#B39DDB' : 'var(--bg-secondary)',
              color: state.gender === 'girl' ? 'white' : 'var(--text-main)',
              border: `2px solid ${state.gender === 'girl' ? '#7E57C2' : 'transparent'}`,
              padding: '12px', borderRadius: 'var(--radius-card)', cursor: 'pointer', fontWeight: 700
            }}
          >
            👧 Niña (Bienvenida)
          </button>
          <button
            type="button"
            onClick={() => updateState({ gender: 'boy' })}
            style={{
              backgroundColor: state.gender === 'boy' ? '#90CAF9' : 'var(--bg-secondary)',
              color: state.gender === 'boy' ? '#1565C0' : 'var(--text-main)',
              border: `2px solid ${state.gender === 'boy' ? '#1565C0' : 'transparent'}`,
              padding: '12px', borderRadius: 'var(--radius-card)', cursor: 'pointer', fontWeight: 700
            }}
          >
            👦 Niño (Bienvenido)
          </button>
          <button
            type="button"
            onClick={() => updateState({ gender: 'neutral' })}
            style={{
              backgroundColor: state.gender === 'neutral' ? '#80CBC4' : 'var(--bg-secondary)',
              color: state.gender === 'neutral' ? '#004D40' : 'var(--text-main)',
              border: `2px solid ${state.gender === 'neutral' ? '#004D40' : 'transparent'}`,
              padding: '12px', borderRadius: 'var(--radius-card)', cursor: 'pointer', fontWeight: 700
            }}
          >
            🌟 Amigo / Neutro
          </button>
        </div>
      </div>

      {/* Themes */}
      <div style={{ marginBottom: '30px' }}>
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

      {/* Sakura Petals Density */}
      <div style={{ marginBottom: '30px' }}>
        <h3 style={{ borderBottom: '2px solid var(--bg-secondary)', paddingBottom: '10px', marginBottom: '15px' }}>🌸 Caída de Pétalos de Sakura</h3>
        <div className="grid-3">
          <SelectBtn text="Abundante 🌸🌸" sel={state.sakuraDensity === 'high' && state.sakuraEnabled} onClick={() => updateState({ sakuraEnabled: true, sakuraDensity: 'high' })} />
          <SelectBtn text="Normal 🌸" sel={state.sakuraDensity === 'normal' && state.sakuraEnabled} onClick={() => updateState({ sakuraEnabled: true, sakuraDensity: 'normal' })} />
          <SelectBtn text="Desactivado 🚫" sel={state.sakuraDensity === 'none' || !state.sakuraEnabled} onClick={() => updateState({ sakuraEnabled: false, sakuraDensity: 'none' })} />
        </div>
      </div>

      {/* Button Styles */}
      <div style={{ marginBottom: '30px' }}>
        <h3 style={{ borderBottom: '2px solid var(--bg-secondary)', paddingBottom: '10px', marginBottom: '15px' }}>🔘 Estilo de Botones</h3>
        <div className="grid-3">
          <SelectBtn text="Cápsula 💊" sel={state.buttonStyle === 'btn-pill'} onClick={() => updateState({ buttonStyle: 'btn-pill' })} />
          <SelectBtn text="Redondeado 🟢" sel={state.buttonStyle === 'btn-rounded'} onClick={() => updateState({ buttonStyle: 'btn-rounded' })} />
          <SelectBtn text="Cuadrado ⬛" sel={state.buttonStyle === 'btn-square'} onClick={() => updateState({ buttonStyle: 'btn-square' })} />
        </div>
      </div>

      {/* Mode */}
      <div style={{ marginBottom: '30px' }}>
        <h3 style={{ borderBottom: '2px solid var(--bg-secondary)', paddingBottom: '10px', marginBottom: '15px' }}>🌓 Modo de Pantalla & Contraste</h3>
        <div className="grid-2">
          <button
            type="button"
            onClick={() => updateState({ mode: 'light', highContrast: false })}
            style={{
              backgroundColor: state.mode === 'light' && !state.highContrast ? 'var(--primary-color)' : 'var(--bg-secondary)',
              color: state.mode === 'light' && !state.highContrast ? 'var(--primary-text)' : 'var(--text-main)',
              border: `2px solid ${state.mode === 'light' && !state.highContrast ? 'var(--primary-text)' : 'transparent'}`,
              padding: '15px', borderRadius: 'var(--radius-card)', cursor: 'pointer', fontWeight: 600,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
            }}
          >
            <SunIcon size={20} /> Modo Claro
          </button>
          <button
            type="button"
            onClick={() => updateState({ mode: 'dark-mode', highContrast: false })}
            style={{
              backgroundColor: state.mode === 'dark-mode' && !state.highContrast ? 'var(--primary-color)' : 'var(--bg-secondary)',
              color: state.mode === 'dark-mode' && !state.highContrast ? 'var(--primary-text)' : 'var(--text-main)',
              border: `2px solid ${state.mode === 'dark-mode' && !state.highContrast ? 'var(--primary-text)' : 'transparent'}`,
              padding: '15px', borderRadius: 'var(--radius-card)', cursor: 'pointer', fontWeight: 600,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
            }}
          >
            <MoonIcon size={20} /> Modo Oscuro
          </button>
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
          <TrashIcon size={22} color="var(--alert-color)" /> Configuración Avanzada & Empezar de 0
        </h3>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '15px' }}>
          Si deseas reiniciar todo el sistema local para volver a ingresar la edad, si es niña o niño y el alias desde el principio:
        </p>

        {clearedNotice && (
          <div style={{ backgroundColor: '#81C784', color: 'white', padding: '10px', borderRadius: '8px', marginBottom: '12px', textAlign: 'center', fontWeight: 600 }}>
            ✓ Se ha borrado toda la memoria local. Redirigiendo a registro inicial...
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <Button
            onClick={handleResetFromScratch}
            style={{ backgroundColor: 'var(--alert-color)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
          >
            <RotateCcwIcon size={20} color="white" /> Reiniciar Aplicación y Empezar de 0
          </Button>

          <Button
            onClick={handleClearMemory}
            variant="outline"
            fullWidth
            style={{ borderColor: 'var(--text-muted)', color: 'var(--text-main)' }}
          >
            Borrar Preferencias de Pantalla
          </Button>
        </div>
      </div>

      <Button variant="outline" onClick={resetSettings} fullWidth>
        Restaurar Ajustes por Defecto
      </Button>
    </Card>
  );
};

const ColorBtn = ({ bg, label, sel, onClick }: any) => (
  <button
    type="button"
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
    type="button"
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
