/*
  auth.js
  -------
  Middleware to protect private routes.
  It reads the JWT token from the Authorization header,
  verifies it, and attaches the decoded user id to req.userId.
*/

const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  // Get the Authorization header value
  const authHeader = req.headers.authorization;

  // Check if token exists and starts with "Bearer "
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Access denied. No token provided.'
    });
  }

  // Extract the token after "Bearer "
  const token = authHeader.split(' ')[1];

  try {
    // Verify token using JWT_SECRET from .env
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Add user id to the request object so controllers can use it
    req.userId = decoded.userId;

    // Continue to the next middleware or route handler
    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired token. Please login again.'
    });
  }
};

module.exports = auth;
