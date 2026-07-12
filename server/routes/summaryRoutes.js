/*
  summaryRoutes.js
  -----------------
  Routes for PDF upload and AI summarization.
  - POST /api/summary/upload  -> Upload PDF and generate summary (protected)
*/

const express = require('express');
const { uploadAndSummarize } = require('../controllers/summaryController');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

// Single PDF upload with multer, then generate summary
router.post('/upload', auth, upload.single('pdf'), uploadAndSummarize);

module.exports = router;
