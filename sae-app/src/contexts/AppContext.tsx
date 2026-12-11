import React, { createContext, useContext, useState, useEffect } from 'react';

type Theme = 'theme-menta' | 'theme-lavanda' | 'theme-atardecer';
type Mode = 'light' | 'dark-mode';
type CardStyle = 'card-suave' | 'card-compacto' | 'card-ilustrado';
type BgStyle = 'bg-limpio' | 'bg-formas' | 'bg-ilustrado';
type TextStyle = 'text-normal' | 'text-large';
type MotionStyle = 'motion-normal' | 'motion-reduced';
type AgeGroup = 'none' | '3-6' | '7-11' | '12-15';

interface AppState {
  theme: Theme;
  mode: Mode;
  card: CardStyle;
  bg: BgStyle;
  text: TextStyle;
  motion: MotionStyle;
  sakuraEnabled: boolean;
  ageGroup: AgeGroup;
  alias: string;
}

interface AppContextType {
  state: AppState;
  updateState: (updates: Partial<AppState>) => void;
  resetSettings: () => void;
}

const defaultState: AppState = {
  theme: 'theme-menta',
  mode: 'light',
  card: 'card-suave',
  bg: 'bg-limpio',
  text: 'text-normal',
  motion: 'motion-normal',
  sakuraEnabled: true,
  ageGroup: 'none',
  alias: ''
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    try {
      const saved = localStorage.getItem('sae-prefs');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Do not persist ageGroup and alias for safety
        return { ...defaultState, ...parsed, ageGroup: 'none', alias: '' };
      }
    } catch (e) {
      console.warn('LocalStorage error');
    }
    return defaultState;
  });

  useEffect(() => {
    // Save visual preferences (exclude sensitive/session data)
    const { ageGroup, alias, ...visualPrefs } = state;
    localStorage.setItem('sae-prefs', JSON.stringify(visualPrefs));

    // Apply classes to body
    document.body.className = `${state.theme} ${state.mode} ${state.card} ${state.bg} ${state.text} ${state.motion}`;
  }, [state]);

  const updateState = (updates: Partial<AppState>) => {
    setState(prev => ({ ...prev, ...updates }));
  };

  const resetSettings = () => {
    setState(prev => ({
      ...defaultState,
      ageGroup: prev.ageGroup,
      alias: prev.alias
    }));
  };

  return (
    <AppContext.Provider value={{ state, updateState, resetSettings }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};
