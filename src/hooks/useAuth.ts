import { useState, useEffect } from 'react';
import { useHistory } from 'react-router-dom';
import axios from 'axios';

interface AuthState {
  isAuthenticated: boolean;
  user: any;
  loading: boolean;
  error: string | null;
}

export const useAuth = () => {
  const [state, setState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
    loading: true,
    error: null
  });

  const history = useHistory();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get('/api/auth/user');
        setState({ isAuthenticated: true, user: response.data, loading: false, error: null });
      } catch (error) {
        setState({ isAuthenticated: false, user: null, loading: false, error: error.message });
      }
    };
    fetchUser();
  }, []);

  const login = async (email: string, password: string) => {
    setState(prev => ({ ...prev, loading: true }));
    try {
      const response = await axios.post('/api/auth/login', { email, password });
      setState({ isAuthenticated: true, user: response.data, loading: false, error: null });
      history.push('/dashboard');
    } catch (error) {
      setState({ isAuthenticated: false, user: null, loading: false, error: error.message });
    }
  };

  const logout = async () => {
    try {
      await axios.post('/api/auth/logout');
      setState({ isAuthenticated: false, user: null, loading: false, error: null });
      history.push('/login');
    } catch (error) {
      setState(prev => ({ ...prev, error: error.message }));
    }
  };

  return { ...state, login, logout };
};