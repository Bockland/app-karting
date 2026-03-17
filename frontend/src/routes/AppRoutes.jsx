import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';
import { KartTransition } from '@/components/KartTransition/KartTransition';
import LoginPage from '@/pages/Login/LoginPage';
import HomePage from '@/pages/Home/HomePage';
import TeamsPage from '@/pages/Teams/TeamsPage';
import TeamFormPage from '@/pages/Teams/TeamFormPage';
import PilotsPage from '@/pages/Pilots/PilotsPage';
import PilotFormPage from '@/pages/Pilots/PilotFormPage';
import RacesPage from '@/pages/Races/RacesPage';
import RaceDetailPage from '@/pages/Races/RaceDetailPage';
import ScoreConfigsPage from '@/pages/ScoreConfigs/ScoreConfigsPage';
import ScoreConfigFormPage from '@/pages/ScoreConfigs/ScoreConfigFormPage';
import UsersPage from '@/pages/Users/UsersPage';
import UserFormPage from '@/pages/Users/UserFormPage';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
};

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <KartTransition>
      <Routes location={location} key={location.pathname}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
        <Route path="/teams" element={<ProtectedRoute><TeamsPage /></ProtectedRoute>} />
        <Route path="/teams/new" element={<ProtectedRoute><TeamFormPage /></ProtectedRoute>} />
        <Route path="/teams/:id/edit" element={<ProtectedRoute><TeamFormPage /></ProtectedRoute>} />
        <Route path="/pilots" element={<ProtectedRoute><PilotsPage /></ProtectedRoute>} />
        <Route path="/pilots/new" element={<ProtectedRoute><PilotFormPage /></ProtectedRoute>} />
        <Route path="/pilots/:id/edit" element={<ProtectedRoute><PilotFormPage /></ProtectedRoute>} />
        <Route path="/races" element={<ProtectedRoute><RacesPage /></ProtectedRoute>} />
        <Route path="/races/:id" element={<ProtectedRoute><RaceDetailPage /></ProtectedRoute>} />
        <Route path="/score-configs" element={<ProtectedRoute><ScoreConfigsPage /></ProtectedRoute>} />
        <Route path="/score-configs/new" element={<ProtectedRoute><ScoreConfigFormPage /></ProtectedRoute>} />
        <Route path="/score-configs/:id/edit" element={<ProtectedRoute><ScoreConfigFormPage /></ProtectedRoute>} />
        <Route path="/users" element={<ProtectedRoute><UsersPage /></ProtectedRoute>} />
        <Route path="/users/new" element={<ProtectedRoute><UserFormPage /></ProtectedRoute>} />
        <Route path="/users/:id/edit" element={<ProtectedRoute><UserFormPage /></ProtectedRoute>} />
      </Routes>
    </KartTransition>
  );
};

const AppRoutes = () => (
  <BrowserRouter>
    <AnimatedRoutes />
  </BrowserRouter>
);

export default AppRoutes;
