// Lab Task 2: Order routes. The key route is GET /orders/:id, which uses
// .populate('product') so the response contains the full product document
// instead of only its ObjectId.
const express = require('express');
const Order = require('../models/Order');

const router = express.Router();

// CREATE an order (product = the _id of an existing Product)
router.post('/', async (req, res) => {
  try {
    const order = await Order.create(req.body);
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// READ ALL orders (populated, for convenience)
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find().populate('product');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ ONE order with the referenced product populated (Lab Task 2)
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('product');
    if (!order) return res.status(404).json({ error: 'Not found' });
    res.json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
