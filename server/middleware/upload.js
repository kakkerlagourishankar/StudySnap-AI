/*
  upload.js
  ---------
  Multer configuration for handling PDF uploads.
  - Stores files in the server/uploads folder
  - Limits file size to 20MB
  - Allows only PDF files
*/

const multer = require('multer');
const path = require('path');

// Storage configuration: keep original name + timestamp to avoid collisions
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // Save to uploads folder
  },
  filename: (req, file, cb) => {
    // Example: notes-1719234567890.pdf
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const safeName = file.originalname.replace(/\s+/g, '_');
    cb(null, uniqueSuffix + '-' + safeName);
  }
});

// File filter: only accept PDFs
const fileFilter = (req, file, cb) => {
  if (file.mimetype === 'application/pdf') {
    cb(null, true); // Accept file
  } else {
    cb(new Error('Only PDF files are allowed'), false); // Reject file
  }
};

// 20MB size limit in bytes
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 20 * 1024 * 1024
  }
});

module.exports = upload;
