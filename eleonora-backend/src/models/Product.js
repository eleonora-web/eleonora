import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true }, // 'signature-dresses' | 'menswear' | 'daily-essentials' | ...
    price: { type: Number, required: true, min: 0, default: 0 },
    description: { type: String, default: '' },
    image: { type: String, default: '' },       // Cloudinary URL
    gallery: { type: [String], default: [] },   // additional Cloudinary URLs
    colors: { type: [String], default: [] },
    sizes: { type: [String], default: [] },
    craftHours: { type: Number },
    handFinishedDetails: { type: Number },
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

export default mongoose.model('Product', productSchema);
