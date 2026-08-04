import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema(
  {
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    name: String,
    price: Number,
    quantity: Number,
    size: String,
    color: String,
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // null for guest checkout
    items: { type: [orderItemSchema], required: true },
    subtotal: { type: Number, required: true },
    shipping: {
      name: String,
      email: String,
      address: String,
      country: String,
    },
    // 'card' payments are not wired to a real processor yet — see README.
    // Everything ships as "cash_on_delivery" / "bank_transfer" until a
    // payment gateway is added.
    paymentMethod: { type: String, enum: ['cash_on_delivery', 'bank_transfer', 'card'], default: 'cash_on_delivery' },
    status: { type: String, enum: ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'], default: 'pending' },
  },
  {
    timestamps: true,
    toJSON: {
      transform(doc, ret) {
        ret.id = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
  }
);

export default mongoose.model('Order', orderSchema);
