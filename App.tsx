import React, { useState } from 'react';
import LoginPage from './LoginPage';
import Main from './Main';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // In a real app, this would involve a real auth check
  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    // In a real app, you would clear tokens, etc.
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return <Main onLogout={handleLogout} />;
};

export default App;
