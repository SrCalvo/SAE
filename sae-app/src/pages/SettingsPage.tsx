import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { TrashIcon, SunIcon, MoonIcon, RotateCcwIcon, SparklesIcon } from '../components/ui/Icons';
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
      <p>Personaliza SAE a tu gusto. Todos estos cambios se aplican al instante y se guardan únicamente en tu dispositivo.</p>

      {/* 1. Gender Selection */}
      <div style={{ marginBottom: '30px', marginTop: '20px' }}>
        <h3 style={{ borderBottom: '2px solid var(--bg-secondary)', paddingBottom: '10px', marginBottom: '15px' }}>👤 Identidad y Lenguaje</h3>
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

      {/* 2. Color Palettes (8 Themes) */}
      <div style={{ marginBottom: '30px' }}>
        <h3 style={{ borderBottom: '2px solid var(--bg-secondary)', paddingBottom: '10px', marginBottom: '15px' }}>🎨 Temas de Color (8 Paletas)</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
          <ColorPreviewBtn bg="#4DB6AC" label="Menta 🌿" sel={state.theme === 'theme-menta'} onClick={() => updateState({ theme: 'theme-menta' })} />
          <ColorPreviewBtn bg="#B39DDB" label="Lavanda 🪻" sel={state.theme === 'theme-lavanda'} onClick={() => updateState({ theme: 'theme-lavanda' })} />
          <ColorPreviewBtn bg="#FFAB91" label="Atardecer 🌅" sel={state.theme === 'theme-atardecer'} onClick={() => updateState({ theme: 'theme-atardecer' })} />
          <ColorPreviewBtn bg="#81C784" label="Bosque 🌲" sel={state.theme === 'theme-bosque'} onClick={() => updateState({ theme: 'theme-bosque' })} />
          <ColorPreviewBtn bg="#9FA8DA" label="Noche 🌌" sel={state.theme === 'theme-noche'} onClick={() => updateState({ theme: 'theme-noche' })} />
          <ColorPreviewBtn bg="#F48FB1" label="Sakura 🌸" sel={state.theme === 'theme-sakura'} onClick={() => updateState({ theme: 'theme-sakura' })} />
          <ColorPreviewBtn bg="#4DD0E1" label="Océano 🌊" sel={state.theme === 'theme-oceano'} onClick={() => updateState({ theme: 'theme-oceano' })} />
          <ColorPreviewBtn bg="#FBC02D" label="Sol Dorado ☀️" sel={state.theme === 'theme-sol'} onClick={() => updateState({ theme: 'theme-sol' })} />
        </div>
      </div>

      {/* 3. Screen Modes (5 Modes) */}
      <div style={{ marginBottom: '30px' }}>
        <h3 style={{ borderBottom: '2px solid var(--bg-secondary)', paddingBottom: '10px', marginBottom: '15px' }}>🌓 Modos de Pantalla (5 Modos)</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '10px' }}>
          <SelectBtn text="Claro ☀️" sel={state.mode === 'light' && !state.highContrast} onClick={() => updateState({ mode: 'light', highContrast: false })} />
          <SelectBtn text="Oscuro 🌙" sel={state.mode === 'dark-mode' && !state.highContrast} onClick={() => updateState({ mode: 'dark-mode', highContrast: false })} />
          <SelectBtn text="Sepia 📜" sel={state.mode === 'sepia-mode'} onClick={() => updateState({ mode: 'sepia-mode', highContrast: false })} />
          <SelectBtn text="OLED 🖤" sel={state.mode === 'oled-mode'} onClick={() => updateState({ mode: 'oled-mode', highContrast: false })} />
          <SelectBtn text="Contraste 🔲" sel={state.mode === 'contrast-mode' || state.highContrast} onClick={() => updateState({ mode: 'contrast-mode', highContrast: true })} />
        </div>
      </div>

      {/* 4. Card Styles (5 Styles) */}
      <div style={{ marginBottom: '30px' }}>
        <h3 style={{ borderBottom: '2px solid var(--bg-secondary)', paddingBottom: '10px', marginBottom: '15px' }}>🖼️ Estilos de Tarjetas (5 Estilos)</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '10px' }}>
          <SelectBtn text="Suave ☁️" sel={state.card === 'card-suave'} onClick={() => updateState({ card: 'card-suave' })} />
          <SelectBtn text="Compacto 📦" sel={state.card === 'card-compacto'} onClick={() => updateState({ card: 'card-compacto' })} />
          <SelectBtn text="Ilustrado 🎨" sel={state.card === 'card-ilustrado'} onClick={() => updateState({ card: 'card-ilustrado' })} />
          <SelectBtn text="Cristal 🧊" sel={state.card === 'card-glass'} onClick={() => updateState({ card: 'card-glass' })} />
          <SelectBtn text="Neón 💡" sel={state.card === 'card-neon'} onClick={() => updateState({ card: 'card-neon' })} />
        </div>
      </div>

      {/* 5. Background Styles (5 Styles) */}
      <div style={{ marginBottom: '30px' }}>
        <h3 style={{ borderBottom: '2px solid var(--bg-secondary)', paddingBottom: '10px', marginBottom: '15px' }}>✨ Estilos de Fondo</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '10px' }}>
          <SelectBtn text="Limpio ⚪" sel={state.bg === 'bg-limpio'} onClick={() => updateState({ bg: 'bg-limpio' })} />
          <SelectBtn text="Formas 🎨" sel={state.bg === 'bg-formas'} onClick={() => updateState({ bg: 'bg-formas' })} />
          <SelectBtn text="Degradado 🌄" sel={state.bg === 'bg-ilustrado'} onClick={() => updateState({ bg: 'bg-ilustrado' })} />
          <SelectBtn text="Aurora 🌌" sel={state.bg === 'bg-aurora'} onClick={() => updateState({ bg: 'bg-aurora' })} />
          <SelectBtn text="Ondas 🌊" sel={state.bg === 'bg-ondas'} onClick={() => updateState({ bg: 'bg-ondas' })} />
        </div>
      </div>

      {/* 6. Sakura Petals Density */}
      <div style={{ marginBottom: '30px' }}>
        <h3 style={{ borderBottom: '2px solid var(--bg-secondary)', paddingBottom: '10px', marginBottom: '15px' }}>🌸 Caída de Pétalos de Sakura</h3>
        <div className="grid-3">
          <SelectBtn text="Abundante 🌸🌸" sel={state.sakuraDensity === 'high' && state.sakuraEnabled} onClick={() => updateState({ sakuraEnabled: true, sakuraDensity: 'high' })} />
          <SelectBtn text="Normal 🌸" sel={state.sakuraDensity === 'normal' && state.sakuraEnabled} onClick={() => updateState({ sakuraEnabled: true, sakuraDensity: 'normal' })} />
          <SelectBtn text="Desactivado 🚫" sel={state.sakuraDensity === 'none' || !state.sakuraEnabled} onClick={() => updateState({ sakuraEnabled: false, sakuraDensity: 'none' })} />
        </div>
      </div>

      {/* 7. Button Styles */}
      <div style={{ marginBottom: '30px' }}>
        <h3 style={{ borderBottom: '2px solid var(--bg-secondary)', paddingBottom: '10px', marginBottom: '15px' }}>🔘 Estilo de Botoneras</h3>
        <div className="grid-3">
          <SelectBtn text="Cápsula 💊" sel={state.buttonStyle === 'btn-pill'} onClick={() => updateState({ buttonStyle: 'btn-pill' })} />
          <SelectBtn text="Redondeado 🟢" sel={state.buttonStyle === 'btn-rounded'} onClick={() => updateState({ buttonStyle: 'btn-rounded' })} />
          <SelectBtn text="Cuadrado ⬛" sel={state.buttonStyle === 'btn-square'} onClick={() => updateState({ buttonStyle: 'btn-square' })} />
        </div>
      </div>

      {/* 8. Voice Selection & Speed */}
      <div style={{ marginBottom: '30px' }}>
        <h3 style={{ borderBottom: '2px solid var(--bg-secondary)', paddingBottom: '10px', marginBottom: '15px' }}>🔊 Seleccionar Voz Femenina de Lumi</h3>

        {availableVoices.length > 0 && (
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '6px' }}>
              Voz femenina instalada en tu dispositivo:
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

      {/* 9. Typography & Accessibility */}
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

      {/* 10. Advanced Data Clear & Reset */}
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

const ColorPreviewBtn = ({ bg, label, sel, onClick }: any) => (
  <button
    type="button"
    onClick={onClick}
    style={{
      backgroundColor: 'var(--surface)',
      border: `2px solid ${sel ? bg : 'var(--bg-secondary)'}`,
      borderRadius: 'var(--radius-card)',
      padding: '12px 8px',
      cursor: 'pointer',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '8px',
      transition: 'all 0.2s',
      boxShadow: sel ? `0 4px 12px ${bg}44` : 'none',
      transform: sel ? 'scale(1.04)' : 'scale(1)'
    }}
  >
    <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: bg, border: '2px solid rgba(255,255,255,0.8)' }} />
    <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-main)' }}>{label}</span>
  </button>
);

const SelectBtn = ({ text, sel, onClick }: any) => (
  <button
    type="button"
    onClick={onClick}
    style={{
      backgroundColor: sel ? 'var(--primary-color)' : 'var(--bg-secondary)',
      color: sel ? 'var(--primary-text)' : 'var(--text-main)',
      border: `2px solid ${sel ? 'var(--primary-text)' : 'transparent'}`,
      padding: '14px',
      borderRadius: 'var(--radius-card)',
      cursor: 'pointer',
      fontWeight: 600,
      fontFamily: 'inherit',
      fontSize: '0.92rem',
      transition: 'all 0.2s'
    }}
  >
    {text}
  </button>
);

export default SettingsPage;
