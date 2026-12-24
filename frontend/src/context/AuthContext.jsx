import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(localStorage.getItem('token')));

  useEffect(() => {
    if (!loading) return;
    api.get('/auth/me').then((r) => setUser(r.data.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const signIn = async (path, form) => {
    const { data } = await api.post(`/auth/${path}`, form);
    localStorage.setItem('token', data.data.token);
    setUser(data.data.user);
  };
  const logout = () => { localStorage.removeItem('token'); setUser(null); };
  return <AuthContext.Provider value={{ user, loading, signIn, logout }}>{children}</AuthContext.Provider>;
}
