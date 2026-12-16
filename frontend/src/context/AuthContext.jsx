import { createContext, useCallback, useContext, useEffect, useState } from 'react';

// Context lets any component read "who is logged in" without passing props down.
const AuthContext = createContext(null);

const readUser = () => {
  try {
    return JSON.parse(localStorage.getItem('cleanease_user'));
  } catch (error) {
    return null;
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readUser); // { token, name, email } or null

  const login = (data) => {
    localStorage.setItem('cleanease_user', JSON.stringify(data));
    setUser(data);
  };

  const logout = useCallback(() => {
    localStorage.removeItem('cleanease_user');
    setUser(null);
  }, []);

  // api.js sends this event when the token stops working
  useEffect(() => {
    const onLogout = () => logout();
    window.addEventListener('auth:logout', onLogout);
    return () => window.removeEventListener('auth:logout', onLogout);
  }, [logout]);

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
