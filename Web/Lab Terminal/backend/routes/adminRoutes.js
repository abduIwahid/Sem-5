const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { isAuthenticated, isAdmin } = require('../middleware/auth');

// Admin Ledger dashboard statistics (real DB aggregates).
router.get('/stats', isAuthenticated, isAdmin, adminController.dashboardStats);

module.exports = router;
