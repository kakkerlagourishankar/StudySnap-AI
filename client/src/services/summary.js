/*
  summary.js
  ----------
  API functions for PDF upload, summaries, and history.
*/

import api from './api';

export const summaryApi = {
  // Upload PDF file and get summary
  uploadPdf: (formData, onProgress) =>
    api.post('/summary/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      },
      // Axios progress event for upload progress bar
      onUploadProgress: (progressEvent) => {
        if (onProgress && progressEvent.total) {
          const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          onProgress(percent);
        }
      }
    }),

  // Get all summaries (with optional search query)
  getHistory: (search = '') => api.get('/history', { params: { search } }),

  // Get a single summary by ID
  getSummary: (id) => api.get(`/history/${id}`),

  // Delete a summary by ID
  deleteSummary: (id) => api.delete(`/history/${id}`),

  // Toggle favorite status
  toggleFavorite: (id) => api.patch(`/history/${id}/favorite`),

  // Get user stats
  getStats: () => api.get('/user/stats'),

  // Update user profile
  updateProfile: (data) => api.put('/user/profile', data)
};
