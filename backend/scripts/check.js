import { connectDB } from '../utils/database.js';
import mongoose from 'mongoose';

async function check() {
  await connectDB();
  if (mongoose.connection.readyState !== 1) {
    console.error('MongoDB not connected.');
    process.exit(1);
  }

  const Product = (await import('../models/Product.js')).default;
  const PriceMatch = (await import('../models/PriceMatch.js')).default;

  const pCount = await Product.countDocuments();
  const mCount = await PriceMatch.countDocuments();
  console.log(`Products: ${pCount}, PriceMatches: ${mCount}`);
  process.exit(0);
}

check();
