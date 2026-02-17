import express from 'express';
import { authMiddleware, adminMiddleware } from '../middleware/auth.js';
import {
  getAllTransactions,
  getVendorTransactions,
  updateTransactionStatus,
  getTransactionStats,
} from '../controllers/transactionController.js';

const router = express.Router();

router.use(authMiddleware);

router.get('/stats', adminMiddleware, getTransactionStats);
router.get('/vendor', (req, res, next) => {
  if (req.user.role === 'vendor') {
    getVendorTransactions(req, res);
  } else {
    res.status(403).json({ message: 'Access denied' });
  }
});
router.get('/', adminMiddleware, getAllTransactions);
router.put('/:id/status', adminMiddleware, updateTransactionStatus);

export default router;
