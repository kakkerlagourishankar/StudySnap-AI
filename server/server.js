/*
  server.js
  ---------
  This is the main entry point of the Express backend.
  It:
  1. Loads environment variables from .env
  2. Connects to MongoDB using Mongoose
  3. Sets up middleware (CORS, JSON parsing, static uploads)
  4. Mounts all API routes under /api
  5. Starts the server on the configured PORT
*/

require('dotenv').config(); // Load .env variables
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();

// Import route files
const authRoutes = require('./routes/authRoutes');
const summaryRoutes = require('./routes/summaryRoutes');
const historyRoutes = require('./routes/historyRoutes');
const userRoutes = require('./routes/userRoutes');

// Import global error handler middleware
const errorHandler = require('./middleware/errorHandler');

// Middleware
// Allow the React client to talk to the API
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true
}));

// Parse JSON request bodies
app.use(express.json({ limit: '10mb' }));

// Serve uploaded files statically (so the client can view PDFs if needed)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// API routes
app.use('/api/auth', authRoutes);       // Login, register, logout
app.use('/api/summary', summaryRoutes); // Upload + process PDFs
app.use('/api/history', historyRoutes); // View / delete history
app.use('/api/user', userRoutes);       // Profile, stats, etc.

// Health check route (optional, useful for deployment)
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'StudySnap server is running!' });
});

// Global error handler (must be last)
app.use(errorHandler);

// Connect to MongoDB and start the server
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error('ERROR: MONGO_URI is missing in server/.env');
  process.exit(1);
}

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('MongoDB connected successfully');
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });
