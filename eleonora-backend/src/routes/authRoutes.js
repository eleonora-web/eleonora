import { Router } from 'express';
import { register, login, me, promoteToAdmin, listUsers } from '../controllers/authController.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', requireAuth, me);
router.get('/users', requireAuth, requireAdmin, listUsers);
router.post('/promote-to-admin', requireAuth, promoteToAdmin);

export default router;
