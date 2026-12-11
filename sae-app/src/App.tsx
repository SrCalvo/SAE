import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './contexts/AppContext';

// Layouts
import AppLayout from './components/layout/AppLayout';

// Pages
import WelcomePage from './pages/WelcomePage';
import AgeSelectPage from './pages/AgeSelectPage';
import DashboardPage from './pages/DashboardPage';
import EmotionsPage from './pages/EmotionsPage';
import ChatPage from './pages/ChatPage';
import ActivitiesPage from './pages/ActivitiesPage';
import SettingsPage from './pages/SettingsPage';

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
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;
