import { Router } from 'express';
import { createOrder, listMyOrders, listAllOrders, updateOrderStatus } from '../controllers/orderController.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';

const router = Router();

// Guest checkout allowed — requireAuth is intentionally NOT applied here.
// If a valid token is sent, attachUserIfPresent below fills req.user;
// otherwise the order is saved without a user reference.
import { attachUserIfPresent } from '../middleware/attachUserIfPresent.js';

router.post('/', attachUserIfPresent, createOrder);
router.get('/mine', requireAuth, listMyOrders);
router.get('/', requireAuth, requireAdmin, listAllOrders);
router.patch('/:id/status', requireAuth, requireAdmin, updateOrderStatus);

export default router;
