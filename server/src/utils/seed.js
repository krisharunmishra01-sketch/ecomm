import dotenv from 'dotenv';
import { connectDB } from '../config/db.js';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import User from '../models/User.js';

dotenv.config();

const products = [
  {
    name: 'Aero Daily Backpack',
    image: 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=900&q=80',
    brand: 'Northline',
    category: 'Bags',
    description: 'Weather-resistant everyday pack with a laptop sleeve and fast-access pockets.',
    price: 89,
    countInStock: 18,
    featured: true
  },
  {
    name: 'Studio Wireless Headphones',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
    brand: 'Pulse',
    category: 'Electronics',
    description: 'Balanced wireless sound, soft ear cups, and all-day battery life.',
    price: 129,
    countInStock: 24,
    featured: true
  },
  {
    name: 'Ceramic Pour-Over Set',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
    brand: 'Kanso',
    category: 'Home',
    description: 'A compact ceramic brewer and server for precise morning coffee.',
    price: 54,
    countInStock: 15,
    featured: true
  },
  {
    name: 'Trail Knit Runner',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    brand: 'Stride',
    category: 'Footwear',
    description: 'Lightweight knit runners with grippy soles for city walks and weekend trails.',
    price: 118,
    countInStock: 12,
    featured: true
  },
  {
    name: 'Desk Dock Pro',
    image: 'https://images.unsplash.com/photo-1619953942547-233eab5a70d6?auto=format&fit=crop&w=900&q=80',
    brand: 'Orbit',
    category: 'Electronics',
    description: 'USB-C dock with HDMI, ethernet, SD card, and high-speed charging.',
    price: 149,
    countInStock: 9
  },
  {
    name: 'Linen Weekender Shirt',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=80',
    brand: 'Field & Form',
    category: 'Apparel',
    description: 'Breathable linen shirt with a relaxed fit and durable stitching.',
    price: 72,
    countInStock: 20
  }
];

const importData = async () => {
  await connectDB();
  await Order.deleteMany();
  await Product.deleteMany();
  await User.deleteMany();

  await User.create({
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'password123',
    isAdmin: true
  });
  await User.create({
    name: 'Demo User',
    email: 'demo@example.com',
    password: 'password123'
  });
  await Product.insertMany(products);

  console.log('Seed data imported');
  process.exit();
};

const destroyData = async () => {
  await connectDB();
  await Order.deleteMany();
  await Product.deleteMany();
  await User.deleteMany();
  console.log('Data destroyed');
  process.exit();
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
