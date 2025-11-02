import { useState, useEffect } from 'react';
import { authAPI } from '../services/api';

export function useAuth() {
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    setToken(savedToken);
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    const token = await authAPI.login({ email, password });
    localStorage.setItem('token', token);
    setToken(token);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  return {
    isAuthenticated: !!token,
    loading,
    login,
    logout,
  };
}
