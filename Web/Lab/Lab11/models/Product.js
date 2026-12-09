// Lab Task 1: Product catalogue model.
// Validation follows the manual's pattern (Activity 3): min values with
// custom messages, required fields, and a default timestamp.
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  price: {
    type: Number,
    required: true,
    min: [0, 'Price cannot be negative']
  },
  category: { type: String, required: true, trim: true },
  stock: {
    type: Number,
    required: true,
    default: 0,
    min: [0, 'Stock cannot be negative']
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Product', productSchema);
