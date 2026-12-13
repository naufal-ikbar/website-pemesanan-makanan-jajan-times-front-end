import { useState } from 'react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

function readStoredUser() {
  try {
    const stored = localStorage.getItem('jajan_times_user');
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

function App() {
  const [user, setUser] = useState(readStoredUser);

  const handleLogout = () => {
    localStorage.removeItem('jajan_times_token');
    localStorage.removeItem('jajan_times_user');
    setUser(null);
  };

  if (user) {
    return <Dashboard user={user} onLogout={handleLogout} />;
  }

  return <Login onLoginSuccess={setUser} />;
}

export default App;