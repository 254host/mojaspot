
import React, { useState, useEffect } from 'react';
import { AppMode, UserSession } from './types';
import CaptivePortal from './components/CaptivePortal';
import UserDashboard from './components/UserDashboard';
import AdminDashboard from './components/AdminDashboard';
import Login from './components/Login';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>('PORTAL');
  const [currentUser, setCurrentUser] = useState<UserSession | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  // Persistence mock
  useEffect(() => {
    const savedUser = localStorage.getItem('moja_user');
    const savedAdmin = localStorage.getItem('moja_admin');
    if (savedAdmin === 'true') {
      setIsAdmin(true);
      setMode('ADMIN_DASHBOARD');
    } else if (savedUser) {
      const parsed = JSON.parse(savedUser);
      // Basic check for expiry if needed, for now just load
      setCurrentUser(parsed);
      setMode('USER_DASHBOARD');
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('moja_user');
    localStorage.removeItem('moja_admin');
    setIsAdmin(false);
    setCurrentUser(null);
    setMode('PORTAL');
  };

  const handleRewardAccess = (user: UserSession) => {
    setCurrentUser(user);
    localStorage.setItem('moja_user', JSON.stringify(user));
    setMode('USER_DASHBOARD');
  };

  const renderContent = () => {
    switch (mode) {
      case 'PORTAL':
        return <CaptivePortal onLogin={() => setMode('LOGIN')} onRewardAccess={handleRewardAccess} />;
      case 'LOGIN':
        return (
          <Login 
            onAdminSuccess={() => {
              setIsAdmin(true);
              localStorage.setItem('moja_admin', 'true');
              setMode('ADMIN_DASHBOARD');
            }} 
            onUserSuccess={(user) => {
              setCurrentUser(user);
              localStorage.setItem('moja_user', JSON.stringify(user));
              setMode('USER_DASHBOARD');
            }}
            onBack={() => setMode('PORTAL')}
          />
        );
      case 'USER_DASHBOARD':
        return currentUser ? <UserDashboard user={currentUser} onLogout={handleLogout} /> : null;
      case 'ADMIN_DASHBOARD':
        return isAdmin ? <AdminDashboard onLogout={handleLogout} /> : null;
      default:
        return <CaptivePortal onLogin={() => setMode('LOGIN')} onRewardAccess={handleRewardAccess} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 transition-colors duration-500">
      {renderContent()}
    </div>
  );
};

export default App;
