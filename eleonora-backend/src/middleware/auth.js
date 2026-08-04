import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export async function requireAuth(req, res, next) {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'ავტორიზაცია საჭიროა.' });
  }
  try {
    const token = header.split(' ')[1];
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(payload.id).select('-password');
    if (!user) return res.status(401).json({ message: 'მომხმარებელი ვერ მოიძებნა.' });
    req.user = user;
    next();
  } catch {
    return res.status(401).json({ message: 'ტოკენი არასწორია ან ვადაგასულია.' });
  }
}

export function requireAdmin(req, res, next) {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ message: 'მხოლოდ ადმინისთვის.' });
  }
  next();
}
