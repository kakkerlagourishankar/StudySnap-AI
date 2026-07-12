/*
  AuthContext.js
  --------------
  React context for managing user authentication state.
  It provides login, register, logout functions and stores the JWT token.
*/

import React, { createContext, useState, useEffect, useContext } from 'react';
import { authApi } from '../services/auth';

// Create the context object
const AuthContext = createContext(null);

// Custom hook to use auth context easily
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  // State to store current user and loading status
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('token') || null);

  // When token changes, fetch user info from the server
  useEffect(() => {
    const fetchUser = async () => {
      if (!token) {
        setUser(null);
        setLoading(false);
        return;
      }

      try {
        const response = await authApi.getMe(token);
        if (response.data.success) {
          setUser(response.data.user);
        } else {
          logout();
        }
      } catch (err) {
        console.error('Failed to fetch user:', err);
        logout();
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [token]);

  // Login function: store token and user
  const login = async (email, password) => {
    const response = await authApi.login({ email, password });
    const { token, user } = response.data;

    localStorage.setItem('token', token);
    setToken(token);
    setUser(user);

    return response.data;
  };

  // Register function: store token and user after successful registration
  const register = async (name, email, password) => {
    const response = await authApi.register({ name, email, password });
    const { token, user } = response.data;

    localStorage.setItem('token', token);
    setToken(token);
    setUser(user);

    return response.data;
  };

  // Logout function: clear token and user state
  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  // Value provided to all consuming components
  const value = {
    user,
    token,
    login,
    register,
    logout,
    isAuthenticated: !!user,
    loading
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContext;
