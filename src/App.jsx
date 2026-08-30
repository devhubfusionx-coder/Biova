import React from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import SignupPage from './pages/SignupPage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import PublicStorefrontPage from './pages/PublicStorefrontPage';

/**
 * Main Application Router
 * Configured with React Router DOM for clean path navigation:
 * - /               -> Landing Page
 * - /signup         -> Creator Signup & Onboarding
 * - /login          -> Creator Command Center Login
 * - /dashboard      -> Creator Dashboard Hub
 * - /store          -> Public Creator Bio Storefront (biova.me/tobi)
 * - /store/:handle  -> Dynamic Public Storefront
 */
export default function App() {
  const navigate = useNavigate();

  const navigateToHome = () => {
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToSignup = () => {
    navigate('/signup');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToLogin = () => {
    navigate('/login');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToDashboard = () => {
    navigate('/dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Routes>
      <Route
        path="/"
        element={
          <LandingPage
            onNavigateToSignup={navigateToSignup}
            onNavigateToLogin={navigateToLogin}
            onNavigateToDashboard={navigateToDashboard}
          />
        }
      />

      <Route
        path="/signup"
        element={
          <SignupPage
            onNavigateToLogin={navigateToLogin}
            onNavigateToDashboard={navigateToDashboard}
          />
        }
      />

      <Route
        path="/login"
        element={
          <LoginPage
            onNavigateToSignup={navigateToSignup}
            onNavigateToDashboard={navigateToDashboard}
          />
        }
      />

      <Route
        path="/dashboard"
        element={
          <DashboardPage
            onNavigateToHome={navigateToHome}
          />
        }
      />

      {/* Public Buyer-Facing Storefront Pages */}
      <Route
        path="/store"
        element={
          <PublicStorefrontPage
            onNavigateToSignup={navigateToSignup}
            onNavigateToDashboard={navigateToDashboard}
          />
        }
      />

      <Route
        path="/store/:handle"
        element={
          <PublicStorefrontPage
            onNavigateToSignup={navigateToSignup}
            onNavigateToDashboard={navigateToDashboard}
          />
        }
      />

      {/* Fallback to home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
