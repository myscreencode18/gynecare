import React, { createContext, useContext, useState, useEffect } from 'react';
import { loginUser, getMe } from '../utils/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('gynecare_token');
    const stored = localStorage.getItem('gynecare_user');
    if (token && stored) {
      setUser(JSON.parse(stored));
      getMe().then(res => {
        setUser(res.data.user);
        localStorage.setItem('gynecare_user', JSON.stringify(res.data.user));
      }).catch(() => logout());
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const res = await loginUser({ email, password });
    const { token, user } = res.data;
    localStorage.setItem('gynecare_token', token);
    localStorage.setItem('gynecare_user', JSON.stringify(user));
    setUser(user);
    return user;
  };

  const logout = () => {
    localStorage.removeItem('gynecare_token');
    localStorage.removeItem('gynecare_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, isAdmin: user?.role === 'admin' }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
