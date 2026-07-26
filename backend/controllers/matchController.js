import { connectDB } from '../utils/database.js';
import PriceMatch from '../models/PriceMatch.js';

export const createMatch = async (req, res) => {
  await connectDB();
  const { productName, productRef, store, price, city, sourceUrl } = req.body;

  if (!productName || !store || typeof price !== 'number') {
    return res.status(400).json({ success: false, message: 'productName, store and numeric price are required' });
  }

  try {
    const doc = new PriceMatch({
      productName,
      productRef,
      store,
      price,
      city,
      sourceUrl
    });
    await doc.save();
    res.status(201).json({ success: true, match: doc });
  } catch (err) {
    console.error('createMatch error:', err.message);
    res.status(500).json({ success: false, message: err.message });
  }
};

export const listMatches = async (req, res) => {
  await connectDB();
  const { productName, city, limit = 50 } = req.query;
  const q = {};
  if (productName) q.productName = { $regex: productName, $options: 'i' };
  if (city) q.city = { $regex: `^${city}$`, $options: 'i' };

  try {
    const items = await PriceMatch.find(q).sort({ scrapedAt: -1 }).limit(Number(limit)).lean();
    res.json({ success: true, count: items.length, items });
  } catch (err) {
    console.error('listMatches error:', err.message);
    res.status(500).json({ success: false, message: err.message });
  }
};
