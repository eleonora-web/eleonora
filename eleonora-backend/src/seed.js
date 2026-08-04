import 'dotenv/config';
import { connectDB } from './config/db.js';
import Product from './models/Product.js';
import User from './models/User.js';
import mongoose from 'mongoose';

// Same starter catalogue as the frontend's src/data/products.js, so the
// site looks identical the moment you switch it over to the real API.
const STARTER_PRODUCTS = [
  {
    name: 'Noir Corset Gown',
    category: 'signature-dresses',
    price: 0,
    description: '18 საათი ხელით შესრულებული დეტალი. კორსეტი, რომელიც იმეორებს სხეულის ბუნებრივ ხაზს.',
    colors: ['Obsidian', 'Champagne'],
    sizes: ['XS', 'S', 'M', 'L'],
    craftHours: 18,
    handFinishedDetails: 12,
  },
  {
    name: 'Ivory Structure Dress',
    category: 'signature-dresses',
    price: 0,
    description: 'ანატომიური სიზუსტით აგებული სილუეტი, ბიუსჰალტერის გარეშე სრული მხარდაჭერით.',
    colors: ['Ivory'],
    sizes: ['XS', 'S', 'M'],
    craftHours: 16,
    handFinishedDetails: 9,
  },
  {
    name: 'Tailored Charcoal Shirt',
    category: 'menswear',
    price: 0,
    description: 'კლასიკური ჭრა, მაღალი ხარისხის ქსოვილი.',
    colors: ['Deep Charcoal'],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    name: 'Clean Cut Denim',
    category: 'daily-essentials',
    price: 0,
    description: 'ქუჩის სტილი ELEONORA-ს სუფთა ხაზთან შერწყმული.',
    colors: ['Obsidian'],
    sizes: ['XS', 'S', 'M', 'L'],
  },
];

async function run() {
  await connectDB();

  await Product.deleteMany({});
  await Product.insertMany(STARTER_PRODUCTS);
  console.log(`Seeded ${STARTER_PRODUCTS.length} products.`);

  const adminEmail = process.env.SEED_ADMIN_EMAIL;
  const adminPassword = process.env.SEED_ADMIN_PASSWORD;
  if (adminEmail && adminPassword) {
    const exists = await User.findOne({ email: adminEmail });
    if (!exists) {
      await User.create({ name: 'Admin', email: adminEmail, password: adminPassword, role: 'admin' });
      console.log(`Created admin user: ${adminEmail}`);
    } else {
      console.log('Admin user already exists, skipping.');
    }
  } else {
    console.log('SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD not set — skipping admin creation (see README).');
  }

  await mongoose.disconnect();
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
