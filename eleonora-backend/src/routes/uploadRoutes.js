import { Router } from 'express';
import { upload } from '../middleware/upload.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';

const router = Router();

router.post('/', requireAuth, requireAdmin, upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'ფაილი არ მოიძებნა.' });
  res.json({ url: req.file.path });
});

export default router;
