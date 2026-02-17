import express from 'express';
import { authMiddleware, adminMiddleware } from '../middleware/auth.js';
import {
  getAllMemberships,
  getMembershipById,
  createMembership,
  updateMembership,
  extendMembership,
  cancelMembership,
} from '../controllers/membershipController.js';

const router = express.Router();

router.use(authMiddleware, adminMiddleware);

router.get('/', getAllMemberships);
router.get('/:id', getMembershipById);
router.post('/', createMembership);
router.put('/:id', updateMembership);
router.put('/:id/extend', extendMembership);
router.put('/:id/cancel', cancelMembership);

export default router;
