import React, { useState } from 'react';
import { DataProvider } from './context/DataContext';
import { LanguageProvider } from './context/LanguageContext';
import { AdminLogin } from './components/admin/AdminLogin';
import { AdminDashboard } from './components/admin/AdminDashboard';

const BusinessHubContent: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      return localStorage.getItem('divesafe_admin_auth') === 'true';
    } catch {
      return false;
    }
  });

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    try {
      localStorage.setItem('divesafe_admin_auth', 'true');
    } catch (e) {
      console.error(e);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    try {
      localStorage.removeItem('divesafe_admin_auth');
    } catch (e) {
      console.error(e);
    }
  };

  if (!isAuthenticated) {
    return <AdminLogin onLoginSuccess={handleLoginSuccess} />;
  }

  return <AdminDashboard onLogout={handleLogout} />;
};

export const BusinessHubApp: React.FC = () => {
  return (
    <DataProvider>
      <LanguageProvider>
        <BusinessHubContent />
      </LanguageProvider>
    </DataProvider>
  );
};

export default BusinessHubApp;
