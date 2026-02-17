import express from 'express';
import { authMiddleware } from '../middleware/auth.js';
import {
  getAllProducts,
  getVendorProducts,
  getProductById,
  createProduct,
  updateProduct,
  updateProductStatus,
  deleteProduct,
} from '../controllers/productController.js';

const router = express.Router();

// Public routes
router.get('/', getAllProducts);
router.get('/:id', getProductById);

// Protected routes
router.use(authMiddleware);

router.get('/vendor/my', getVendorProducts);
router.post('/', createProduct);
router.put('/:id', updateProduct);
router.put('/:id/status', updateProductStatus);
router.delete('/:id', deleteProduct);

export default router;
