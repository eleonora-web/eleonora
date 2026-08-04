import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// Like requireAuth, but never blocks the request — used for guest checkout.
// If a valid token is present, req.user is set; otherwise the request
// continues with req.user left undefined.
export async function attachUserIfPresent(req, res, next) {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) return next();
  try {
    const token = header.split(' ')[1];
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(payload.id).select('-password');
  } catch {
    // invalid/expired token on a guest-allowed route — just proceed as guest
  }
  next();
}
