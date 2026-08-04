import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';

/*
  Why Cloudinary and not local disk: most free hosts (Render, Railway free
  tiers) wipe the filesystem on every redeploy/restart. Local `uploads/`
  storage would lose every admin-uploaded photo the next time the service
  restarts. Cloudinary's free tier persists files and also handles resizing.
*/

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'eleonora/products',
    allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
    transformation: [{ width: 1600, height: 2000, crop: 'limit' }],
  },
});

export default cloudinary;
