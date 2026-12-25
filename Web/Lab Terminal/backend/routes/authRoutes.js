// Q2 auth routes + Q7 login rate limiting.
const express = require('express');
const rateLimit = require('express-rate-limit');
const router = express.Router();
const authController = require('../controllers/authController');
const { MAX_LOGIN_ATTEMPTS, LOGIN_WINDOW_MINUTES } = require('../config/security');

// Q7(5): maximum 5 login attempts in 10 minutes.
// To increase the max limit, change MAX_LOGIN_ATTEMPTS in
// backend/config/security.js and restart the backend.
const loginLimiter = rateLimit({
  windowMs: LOGIN_WINDOW_MINUTES * 60 * 1000,
  max: MAX_LOGIN_ATTEMPTS,
  skipSuccessfulRequests: true,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: `Too many login attempts. Please retry after ${LOGIN_WINDOW_MINUTES} minutes.`,
  },
});

router.post('/register', authController.register);
router.post('/login', loginLimiter, authController.login);
router.post('/logout', authController.logout);
router.get('/me', authController.me);
const { isAuthenticated } = require('../middleware/auth');
router.get('/profile', isAuthenticated, authController.profile);
router.put('/profile', isAuthenticated, authController.updateProfile);

module.exports = router;
