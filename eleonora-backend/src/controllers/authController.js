import jwt from 'jsonwebtoken';
import User from '../models/User.js';

function signToken(user) {
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '30d' });
}

export async function register(req, res) {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'სახელი, ელფოსტა და პაროლი სავალდებულოა.' });
  }
  const exists = await User.findOne({ email: email.toLowerCase() });
  if (exists) return res.status(409).json({ message: 'ეს ელფოსტა უკვე დარეგისტრირებულია.' });

  const user = await User.create({ name, email, password });
  res.status(201).json({ token: signToken(user), user: user.toSafeObject() });
}

export async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email: email?.toLowerCase() });
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ message: 'ელფოსტა ან პაროლი არასწორია.' });
  }
  res.json({ token: signToken(user), user: user.toSafeObject() });
}

export async function me(req, res) {
  res.json({ user: req.user.toSafeObject() });
}

export async function listUsers(req, res) {
  const users = await User.find().select('-password').sort({ createdAt: -1 });
  res.json(users.map((u) => u.toSafeObject()));
}

// One-time helper: promote the currently logged-in user to admin.
// Guarded by ADMIN_SETUP_KEY so a stranger can't call it. See README
// "Creating your first admin user".
export async function promoteToAdmin(req, res) {
  const { setupKey } = req.body;
  if (!process.env.ADMIN_SETUP_KEY || setupKey !== process.env.ADMIN_SETUP_KEY) {
    return res.status(403).json({ message: 'setupKey არასწორია.' });
  }
  req.user.role = 'admin';
  await req.user.save();
  res.json({ user: req.user.toSafeObject() });
}
