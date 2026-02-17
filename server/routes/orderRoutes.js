import express from 'express';
import { authMiddleware } from '../middleware/auth.js';
import {
  getUserOrders,
  getVendorOrders,
  getOrderById,
  createOrder,
  cancelOrder,
  updateOrderStatus,
} from '../controllers/orderController.js';

const router = express.Router();

router.use(authMiddleware);

router.get('/', (req, res, next) => {
  if (req.user.role === 'vendor') {
    getVendorOrders(req, res);
  } else {
    getUserOrders(req, res);
  }
});

router.get('/:id', getOrderById);
router.post('/', createOrder);
router.put('/:id/cancel', cancelOrder);
router.put('/:id/status', updateOrderStatus);

export default router;
