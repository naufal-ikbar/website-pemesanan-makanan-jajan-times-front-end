import { useCallback, useState } from 'react';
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
  const [authNotice, setAuthNotice] = useState('');

  const handleLogout = useCallback((notice = '') => {
    localStorage.removeItem('jajan_times_token');
    localStorage.removeItem('jajan_times_user');
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
    setAuthNotice(typeof notice === 'string' ? notice : '');
    setUser(null);
  }, []);

  if (user) {
    return <Dashboard user={user} onLogout={handleLogout} />;
  }

  return (
    <Login
      onLoginSuccess={(loggedInUser) => {
        setAuthNotice('');
        setUser(loggedInUser);
      }}
      noticeMessage={authNotice}
    />
  );
}

export default App;