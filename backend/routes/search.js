import express from 'express';
import { searchProducts } from '../controllers/searchController.js';

const router = express.Router();

// GET /api/search - Search for grocery products
// Query params: ?query=<search_term>&city=<city_name>
router.get('/search', searchProducts);

export default router;
