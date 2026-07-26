import { searchProductsFromDB, getProductCount, connectDB } from '../utils/database.js';

// Dummy database with mock grocery data (fallback)
const DUMMY_PRODUCTS = [
  {
    id: 1,
    name: 'Organic Milk 1L',
    category: 'Dairy',
    price: 3.99,
    store: 'Fresh Mart',
    city: 'New York',
    timestamp: new Date().toISOString()
  },
  {
    id: 2,
    name: 'Organic Milk 1L',
    category: 'Dairy',
    price: 4.29,
    store: 'Whole Foods',
    city: 'New York',
    timestamp: new Date().toISOString()
  },
  {
    id: 3,
    name: 'Organic Milk 1L',
    category: 'Dairy',
    price: 3.79,
    store: 'Costco',
    city: 'New York',
    timestamp: new Date().toISOString()
  },
  {
    id: 4,
    name: 'Bananas 1 lb',
    category: 'Produce',
    price: 0.59,
    store: 'Fresh Mart',
    city: 'New York',
    timestamp: new Date().toISOString()
  },
  {
    id: 5,
    name: 'Bananas 1 lb',
    category: 'Produce',
    price: 0.69,
    store: 'Whole Foods',
    city: 'New York',
    timestamp: new Date().toISOString()
  },
  {
    id: 6,
    name: 'Bread Whole Wheat',
    category: 'Bakery',
    price: 2.49,
    store: 'Fresh Mart',
    city: 'New York',
    timestamp: new Date().toISOString()
  },
  {
    id: 7,
    name: 'Bread Whole Wheat',
    category: 'Bakery',
    price: 3.99,
    store: 'Whole Foods',
    city: 'New York',
    timestamp: new Date().toISOString()
  }
];

/**
 * Search products by query and optional city filter
 * Tries database first, falls back to dummy data
 * GET /api/search?query=milk&city=New%20York
 */
export const searchProducts = async (req, res) => {
  const { query, city } = req.query;

  // Validate input
  if (!query || query.trim() === '') {
    return res.status(400).json({
      error: 'Bad request',
      message: 'Query parameter is required'
    });
  }

  // Attempt to connect to DB (no-op if no URI configured)
  await connectDB();

  // Try to use real database first
  let results = await searchProductsFromDB(query, city);

  // Fallback to dummy data if database is unavailable or empty
  if (!results || results.length === 0) {
    let dummyResults = DUMMY_PRODUCTS.filter(product =>
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.category.toLowerCase().includes(query.toLowerCase())
    );

    if (city && city.trim() !== '') {
      dummyResults = dummyResults.filter(product =>
        product.city.toLowerCase() === city.toLowerCase()
      );
    }

    dummyResults.sort((a, b) => a.price - b.price);
    results = dummyResults;
  }

  // Get database status
  const dbCount = await getProductCount();
  const usingDatabase = dbCount > 0;

  // Return results
  res.json({
    success: true,
    query,
    city: city || 'All cities',
    resultsCount: results.length,
    results,
    dataSource: usingDatabase ? 'database' : 'dummy',
    totalProductsInDatabase: dbCount,
    timestamp: new Date().toISOString()
  });
};
