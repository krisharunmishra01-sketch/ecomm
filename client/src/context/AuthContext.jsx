import { createContext, useContext, useMemo, useState } from 'react';
import { api } from '../api/client.js';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user') || 'null'));

  const saveUser = (nextUser) => {
    setUser(nextUser);
    localStorage.setItem('user', JSON.stringify(nextUser));
  };

  const login = async (email, password) => {
    const data = await api('/users/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    saveUser(data);
    return data;
  };

  const register = async (name, email, password) => {
    const data = await api('/users/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password })
    });
    saveUser(data);
    return data;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const value = useMemo(() => ({ user, login, register, logout, saveUser }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
