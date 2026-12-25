const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { isAuthenticated, isAdmin } = require('../middleware/auth');

router.post('/', isAuthenticated, orderController.placeOrder);
router.get('/', isAuthenticated, orderController.myOrders);
router.get('/all', isAuthenticated, isAdmin, orderController.allOrders);

module.exports = router;
