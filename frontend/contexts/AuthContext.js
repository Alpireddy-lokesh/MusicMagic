import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(null);

  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

  // Initialize auth state
  useEffect(() => {
    const initializeAuth = async () => {
      const storedToken = localStorage.getItem('musicmagic_token');
      const storedUser = localStorage.getItem('musicmagic_user');

      if (storedToken && storedUser) {
        try {
          // Verify token is still valid
          const response = await axios.post(`${API_BASE_URL}/auth/verify`, {}, {
            headers: { Authorization: `Bearer ${storedToken}` }
          });

          if (response.data.valid) {
            setToken(storedToken);
            setUser(JSON.parse(storedUser));
            axios.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;
          } else {
            // Token is invalid, clear storage
            localStorage.removeItem('musicmagic_token');
            localStorage.removeItem('musicmagic_user');
          }
        } catch (error) {
          console.error('Token verification failed:', error);
          localStorage.removeItem('musicmagic_token');
          localStorage.removeItem('musicmagic_user');
        }
      }
      setLoading(false);
    };

    initializeAuth();
  }, []);

  const login = async (email, password) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/auth/login`, {
        email,
        password
      });

      const { token: newToken, user: userData } = response.data;

      // Store in localStorage
      localStorage.setItem('musicmagic_token', newToken);
      localStorage.setItem('musicmagic_user', JSON.stringify(userData));

      // Update state
      setToken(newToken);
      setUser(userData);

      // Set default axios header
      axios.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;

      return { success: true, user: userData };
    } catch (error) {
      console.error('Login error:', error);
      const errorMessage = error.response?.data?.error || 'Login failed';
      return { success: false, error: errorMessage };
    }
  };

  const signup = async (username, email, password) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/auth/signup`, {
        username,
        email,
        password
      });

      const { token: newToken, user: userData } = response.data;

      // Store in localStorage
      localStorage.setItem('musicmagic_token', newToken);
      localStorage.setItem('musicmagic_user', JSON.stringify(userData));

      // Update state
      setToken(newToken);
      setUser(userData);

      // Set default axios header
      axios.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;

      return { success: true, user: userData };
    } catch (error) {
      console.error('Signup error:', error);
      const errorMessage = error.response?.data?.error || 'Registration failed';
      return { success: false, error: errorMessage };
    }
  };

  const logout = () => {
    // Clear localStorage
    localStorage.removeItem('musicmagic_token');
    localStorage.removeItem('musicmagic_user');

    // Clear state
    setToken(null);
    setUser(null);

    // Remove axios default header
    delete axios.defaults.headers.common['Authorization'];
  };

  const value = {
    user,
    token,
    loading,
    login,
    signup,
    logout,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
