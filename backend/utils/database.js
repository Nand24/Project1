import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

// Try to load env vars from project .env
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Database path (legacy JSON fallback)
const DB_PATH = path.join(__dirname, '..', '..', 'database', 'products.json');

// Mongoose models (lazy import to avoid circulars when not used)
let ProductModel;

const MONGO_URI = process.env.MONGODB_URI || process.env.MONGO_URI || null;

export async function connectDB() {
  if (!MONGO_URI) {
    console.info('No MONGODB_URI configured — using file-based fallback DB.');
    return null;
  }

  if (mongoose.connection.readyState === 1) return mongoose.connection;

  try {
    const conn = await mongoose.connect(MONGO_URI, {
      autoIndex: true
    });
    ProductModel = (await import('../models/Product.js')).default;
    console.info('Connected to MongoDB');
    return conn;
  } catch (err) {
    console.warn('MongoDB connection failed:', err.message);
    return null;
  }
}

function loadData() {
  try {
    if (fs.existsSync(DB_PATH)) {
      const data = fs.readFileSync(DB_PATH, 'utf-8');
      return JSON.parse(data);
    }
  } catch (err) {
    console.warn('Failed to load database:', err.message);
  }
  return [];
}

export async function searchProductsFromDB(query, city = null) {
  // If MongoDB is configured and connected, use it
  if (MONGO_URI && mongoose.connection.readyState === 1) {
    try {
      if (!ProductModel) ProductModel = (await import('../models/Product.js')).default;

      const q = {
        $or: [
          { name: { $regex: query, $options: 'i' } },
          { category: { $regex: query, $options: 'i' } }
        ]
      };

      if (city && city.trim() !== '') q.city = { $regex: `^${city}$`, $options: 'i' };

      const docs = await ProductModel.find(q).sort({ price: 1 }).lean();
      return docs;
    } catch (err) {
      console.warn('MongoDB query failed:', err.message);
      // fall through to file-based fallback
    }
  }

  // File-based fallback
  const data = loadData();
  if (!data || data.length === 0) return null;

  try {
    let results = data.filter(product =>
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.category.toLowerCase().includes(query.toLowerCase())
    );

    if (city) {
      results = results.filter(product =>
        product.city.toLowerCase() === city.toLowerCase()
      );
    }

    return results.sort((a, b) => a.price - b.price);
  } catch (err) {
    console.warn('Database query failed:', err.message);
    return null;
  }
}

export async function getProductCount() {
  if (MONGO_URI && mongoose.connection.readyState === 1) {
    try {
      if (!ProductModel) ProductModel = (await import('../models/Product.js')).default;
      return await ProductModel.countDocuments();
    } catch (err) {
      console.warn('MongoDB count failed:', err.message);
    }
  }

  const data = loadData();
  return data ? data.length : 0;
}
