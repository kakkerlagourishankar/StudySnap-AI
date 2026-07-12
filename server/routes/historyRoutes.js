/*
  historyRoutes.js
  -----------------
  Routes for viewing and managing summary history.
  - GET    /api/history            -> Get all summaries
  - GET    /api/history/:id        -> Get single summary
  - DELETE /api/history/:id        -> Delete summary
  - PATCH  /api/history/:id/favorite -> Toggle favorite
*/

const express = require('express');
const {
  getHistory,
  getSummaryById,
  deleteSummary,
  toggleFavorite
} = require('../controllers/historyController');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, getHistory);
router.get('/:id', auth, getSummaryById);
router.delete('/:id', auth, deleteSummary);
router.patch('/:id/favorite', auth, toggleFavorite);

module.exports = router;
