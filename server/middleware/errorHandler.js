/*
  errorHandler.js
  ---------------
  Global error handler middleware.
  It catches errors from all routes and returns a clean JSON response.
  It also handles Multer-specific errors like file size limit.
*/

const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message || 'Internal Server Error';

  // Handle Multer file size error
  if (err.code === 'LIMIT_FILE_SIZE') {
    statusCode = 400;
    message = 'File too large. Maximum size is 20MB.';
  }

  // Handle Multer wrong file type (from our fileFilter)
  if (err.message === 'Only PDF files are allowed') {
    statusCode = 400;
    message = 'Only PDF files are allowed.';
  }

  // Log the error in development
  if (process.env.NODE_ENV === 'development') {
    console.error('Error:', err);
  }

  res.status(statusCode).json({
    success: false,
    message,
    // Only send stack trace in development mode
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
};

module.exports = errorHandler;
