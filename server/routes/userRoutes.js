/*
  userRoutes.js
  -------------
  Routes for user profile and statistics.
  - GET  /api/user/stats        -> Get user dashboard stats
  - PUT  /api/user/profile      -> Update user profile
*/

const express = require('express');
const { updateProfile, getStats } = require('../controllers/userController');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/stats', auth, getStats);
router.put('/profile', auth, updateProfile);

module.exports = router;
