import React, { createContext, useContext, useState, useEffect } from 'react';

export type Theme = 'theme-menta' | 'theme-lavanda' | 'theme-atardecer' | 'theme-bosque' | 'theme-noche' | 'theme-sakura' | 'theme-oceano' | 'theme-sol';
export type Mode = 'light' | 'dark-mode' | 'sepia-mode' | 'oled-mode' | 'contrast-mode';
export type CardStyle = 'card-suave' | 'card-compacto' | 'card-ilustrado' | 'card-glass' | 'card-neon';
export type BgStyle = 'bg-limpio' | 'bg-formas' | 'bg-ilustrado' | 'bg-aurora' | 'bg-ondas';
export type TextStyle = 'text-normal' | 'text-large';
export type FontFamily = 'font-poppins' | 'font-dyslexic';
export type MotionStyle = 'motion-normal' | 'motion-reduced';
export type VoiceSpeed = 'normal' | 'slow' | 'fast';
export type AgeGroup = 'none' | '3-6' | '7-11' | '12-15';
export type Gender = 'girl' | 'boy' | 'neutral';
export type ButtonStyle = 'btn-pill' | 'btn-rounded' | 'btn-square';
export type SakuraDensity = 'high' | 'normal' | 'none';

export interface CheckInContextData {
  emotion: string;
  nuance?: string;
  notes?: string;
  timestamp: number;
}

interface AppState {
  theme: Theme;
  mode: Mode;
  card: CardStyle;
  bg: BgStyle;
  text: TextStyle;
  font: FontFamily;
  motion: MotionStyle;
  sakuraEnabled: boolean;
  sakuraDensity: SakuraDensity;
  buttonStyle: ButtonStyle;
  highContrast: boolean;
  voiceSpeed: VoiceSpeed;
  autoReadVoice: boolean;
  selectedVoiceName: string;
  ageGroup: AgeGroup;
  gender: Gender;
  alias: string;
  activeCheckIn: CheckInContextData | null;
}

interface AppContextType {
  state: AppState;
  updateState: (updates: Partial<AppState>) => void;
  resetSettings: () => void;
  clearCheckIn: () => void;
  resetAppFromScratch: () => void;
}

const defaultState: AppState = {
  theme: 'theme-menta',
  mode: 'light',
  card: 'card-suave',
  bg: 'bg-limpio',
  text: 'text-normal',
  font: 'font-poppins',
  motion: 'motion-normal',
  sakuraEnabled: true,
  sakuraDensity: 'normal',
  buttonStyle: 'btn-pill',
  highContrast: false,
  voiceSpeed: 'normal',
  autoReadVoice: false,
  selectedVoiceName: '',
  ageGroup: 'none',
  gender: 'neutral',
  alias: '',
  activeCheckIn: null
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    try {
      const saved = localStorage.getItem('sae-prefs');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Do not persist session/emotional data in localStorage for privacy
        return { ...defaultState, ...parsed, ageGroup: 'none', alias: '', activeCheckIn: null };
      }
    } catch (e) {
      console.warn('LocalStorage error');
    }
    return defaultState;
  });

  useEffect(() => {
    // Save visual preferences (exclude sensitive/session data)
    const { ageGroup, alias, activeCheckIn, ...visualPrefs } = state;
    localStorage.setItem('sae-prefs', JSON.stringify(visualPrefs));

    // Apply classes to body
    const contrastClass = state.highContrast || state.mode === 'contrast-mode' ? 'high-contrast' : '';
    document.body.className = `${state.theme} ${state.mode} ${state.card} ${state.bg} ${state.text} ${state.font} ${state.buttonStyle} ${state.motion} ${contrastClass}`;
  }, [state]);

  const updateState = (updates: Partial<AppState>) => {
    setState(prev => ({ ...prev, ...updates }));
  };

  const clearCheckIn = () => {
    setState(prev => ({ ...prev, activeCheckIn: null }));
  };

  const resetAppFromScratch = () => {
    localStorage.clear();
    setState(defaultState);
  };

  const resetSettings = () => {
    setState(prev => ({
      ...defaultState,
      ageGroup: prev.ageGroup,
      gender: prev.gender,
      alias: prev.alias,
      activeCheckIn: null
    }));
  };

  return (
    <AppContext.Provider value={{ state, updateState, resetSettings, clearCheckIn, resetAppFromScratch }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};
