import { connectDB } from '../utils/database.js';
import mongoose from 'mongoose';

async function seed() {
  const conn = await connectDB();
  if (!conn && mongoose.connection.readyState !== 1) {
    console.error('MongoDB not connected. Set MONGODB_URI in .env and try again.');
    process.exit(1);
  }

  const Product = (await import('../models/Product.js')).default;
  const PriceMatch = (await import('../models/PriceMatch.js')).default;

  // Sample products
  const products = [
    { name: 'Organic Milk 1L', category: 'Dairy', price: 3.99, store: 'Fresh Mart', city: 'New York', source: 'seed' },
    { name: 'Bananas 1 lb', category: 'Produce', price: 0.59, store: 'Fresh Mart', city: 'New York', source: 'seed' },
    { name: 'Whole Wheat Bread', category: 'Bakery', price: 2.49, store: 'Fresh Mart', city: 'New York', source: 'seed' }
  ];

  try {
    await Product.deleteMany({ source: 'seed' });
    const created = await Product.insertMany(products);

    // Create some PriceMatch entries referencing created products
    const matches = [];
    for (const p of created) {
      matches.push({ productName: p.name, productRef: p._id, store: p.store, price: p.price, city: p.city, sourceUrl: 'seed' });
      // add a cheaper match from a competitor
      matches.push({ productName: p.name, store: 'Value Shop', price: Number((p.price - 0.2).toFixed(2)), city: p.city, sourceUrl: 'seed' });
    }

    await PriceMatch.deleteMany({ sourceUrl: 'seed' });
    const createdMatches = await PriceMatch.insertMany(matches);

    console.log(`Seeded ${created.length} products and ${createdMatches.length} matches.`);
    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err.message);
    process.exit(1);
  }
}

seed();
