import express from 'express';
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} from '../controllers/productController.js';
import validateProduct from '../middleware/validateProduct.js';
import requireAuth from '../middleware/requireAuth.js';

const router = express.Router();

router.get('/', getAllProducts);
router.get('/:id', getProductById);
router.post('/', requireAuth, validateProduct, createProduct);
router.put('/:id', requireAuth, validateProduct, updateProduct);
router.delete('/:id', requireAuth, deleteProduct);

export default router;
