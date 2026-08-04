import Order from '../models/Order.js';

export async function createOrder(req, res) {
  const { items, subtotal, shipping, paymentMethod } = req.body;
  if (!items?.length) return res.status(400).json({ message: 'კალათა ცარიელია.' });

  const order = await Order.create({
    user: req.user?._id,
    items,
    subtotal,
    shipping,
    paymentMethod: paymentMethod ?? 'cash_on_delivery',
  });
  res.status(201).json(order);
}

export async function listMyOrders(req, res) {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(orders);
}

export async function listAllOrders(req, res) {
  const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 });
  res.json(orders);
}

export async function updateOrderStatus(req, res) {
  const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  if (!order) return res.status(404).json({ message: 'შეკვეთა ვერ მოიძებნა.' });
  res.json(order);
}
