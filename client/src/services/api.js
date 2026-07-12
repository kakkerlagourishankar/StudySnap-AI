/*
  api.js
  ------
  Base Axios instance for making HTTP requests to the backend.
  It reads the JWT token from localStorage and adds it to every request.
*/

import axios from 'axios';

// Base URL for the backend API
// In development, the proxy in package.json forwards to http://localhost:5000
const API_URL = process.env.REACT_APP_API_URL || '/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor: attach token to every request if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: handle common errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // If token is invalid or expired, clear it and redirect to login
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
