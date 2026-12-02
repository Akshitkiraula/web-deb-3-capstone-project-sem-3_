import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Product from '../models/Product.js';
import Category from '../models/Category.js';
import Order from '../models/Order.js';
import { initialUsers, initialProducts, initialCategories, initialOrders } from './mockStore.js';

dotenv.config();

const seedDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/nexus_ecommerce';
    await mongoose.connect(mongoURI);
    console.log('Connected to MongoDB for explicit seeding...');

    await User.deleteMany();
    await Product.deleteMany();
    await Category.deleteMany();
    await Order.deleteMany();

    console.log('Old records cleared.');

    await User.insertMany(initialUsers);
    await Product.insertMany(initialProducts);
    await Category.insertMany(initialCategories);
    await Order.insertMany(initialOrders);

    console.log('✅ Database Seeded Successfully!');
    console.log('Admin Demo Login: admin@nexus.com / password123');
    console.log('Customer Demo Login: aarav@gmail.com / password123');
    process.exit();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDB();
