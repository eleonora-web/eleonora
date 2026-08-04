import multer from 'multer';
import { storage } from '../config/cloudinary.js';

// Product photo upload — goes straight to Cloudinary (see config/cloudinary.js
// for why local disk isn't used).
export const upload = multer({ storage, limits: { fileSize: 8 * 1024 * 1024 } });
