/*
  auth.js
  -------
  API functions for authentication.
*/

import api from './api';

export const authApi = {
  // Register a new user
  register: (data) => api.post('/auth/register', data),

  // Login existing user
  login: (data) => api.post('/auth/login', data),

  // Fetch current user details (requires token passed manually because base
  // interceptor uses localStorage, but here we accept it explicitly too)
  getMe: (token) =>
    api.get('/auth/me', {
      headers: { Authorization: `Bearer ${token}` }
    })
};
