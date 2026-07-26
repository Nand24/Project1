import mongoose from 'mongoose';

const { Schema, model } = mongoose;

const ProductSchema = new Schema({
  name: { type: String, required: true, index: true },
  category: { type: String, default: 'Unknown', index: true },
  price: { type: Number, required: true },
  store: { type: String },
  city: { type: String },
  source: { type: String },
  scrapedAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default model('Product', ProductSchema);
