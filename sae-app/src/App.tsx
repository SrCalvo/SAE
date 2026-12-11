import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './contexts/AppContext';

// Layouts & Global Components
import AppLayout from './components/layout/AppLayout';
import CookieBanner from './components/layout/CookieBanner';

// Pages
import WelcomePage from './pages/WelcomePage';
import AgeSelectPage from './pages/AgeSelectPage';
import DashboardPage from './pages/DashboardPage';
import EmotionsPage from './pages/EmotionsPage';
import ChatPage from './pages/ChatPage';
import ActivitiesPage from './pages/ActivitiesPage';
import SettingsPage from './pages/SettingsPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          {/* Rutas sin Navigation Bar */}
          <Route path="/" element={<WelcomePage />} />
          <Route path="/age-select" element={<AgeSelectPage />} />

          {/* Rutas con Navigation Bar */}
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/emotions" element={<EmotionsPage />} />
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/activities" element={<ActivitiesPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
        <CookieBanner />
      </Router>
    </AppProvider>
  );
}

export default App;
