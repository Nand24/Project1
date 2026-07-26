import mongoose from 'mongoose';

const { Schema, model, Types } = mongoose;

const PriceMatchSchema = new Schema({
  productName: { type: String, required: true, index: true },
  productRef: { type: Types.ObjectId, ref: 'Product' },
  store: { type: String, required: true },
  price: { type: Number, required: true },
  city: { type: String },
  sourceUrl: { type: String },
  scrapedAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default model('PriceMatch', PriceMatchSchema);
