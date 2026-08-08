import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { JourneyPage } from './pages/JourneyPage';
import { ProfilePage } from './pages/ProfilePage';
import { ChallengeDayPage } from './pages/ChallengeDayPage';

export const App: React.FC = () => {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/journey" element={<JourneyPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/day/12" element={<ChallengeDayPage />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;
