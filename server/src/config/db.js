import mongoose from 'mongoose';
import User from '../models/User.js';
import Product from '../models/Product.js';
import Category from '../models/Category.js';
import Order from '../models/Order.js';
import { initialUsers, initialProducts, initialCategories, initialOrders } from '../utils/mockStore.js';

let isMongooseConnected = false;

export const connectDB = async () => {
  if (process.env.VERCEL && !process.env.MONGO_URI) {
    isMongooseConnected = false;
    return;
  }

  const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/nexus_ecommerce';
  
  try {
    console.log(`📡 Connecting to MongoDB at: ${mongoURI.replace(/:([^:@]{4})[^:@]*@/, ':$1***@')} ...`);
    
    // Connect with a 3 second timeout so the server boots immediately
    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 3000,
      connectTimeoutMS: 3000
    });

    isMongooseConnected = true;
    console.log(`✅ MongoDB Connected Successfully: ${mongoose.connection.host}`);

    // Auto-seed database if empty
    await autoSeedDatabase();
  } catch (error) {
    isMongooseConnected = false;
    console.warn(`\n⚠️  Local MongoDB not running or connection timeout (${error.message}).`);
    console.log(`🚀 [DEV MODE AUTO-FALLBACK ACTIVATED]: Running seamlessly on built-in Resilient Store!`);
    console.log(`   To connect real MongoDB: Provide valid MONGO_URI in server/.env or start local mongod.\n`);
  }
};

export const getDbStatus = () => isMongooseConnected;

const autoSeedDatabase = async () => {
  try {
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      console.log('🌱 Seeding initial demo data to MongoDB...');
      await User.insertMany(initialUsers);
      await Product.insertMany(initialProducts);
      await Category.insertMany(initialCategories);
      await Order.insertMany(initialOrders);
      console.log('✅ MongoDB Demo Data Seeded (Admin: admin@nexus.com / password123)');
    }
  } catch (seedErr) {
    console.error('Error auto-seeding MongoDB:', seedErr.message);
  }
};
