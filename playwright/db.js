import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Database path (in database folder)
const DB_PATH = path.join(__dirname, '..', 'database', 'products.json');

// Ensure database directory exists
function ensureDir() {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

// Load data from file
function loadData() {
  ensureDir();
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

// Save data to file
function saveData(data) {
  ensureDir();
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error('Failed to save database:', err);
    return false;
  }
}

export function initializeDatabase() {
  ensureDir();
  console.log('✓ Database initialized (JSON file):', DB_PATH);
  return true;
}

export function insertProduct(name, category, price, store, city) {
  const data = loadData();
  const id = data.length > 0 ? Math.max(...data.map(p => p.id)) + 1 : 1;
  
  const product = {
    id,
    name,
    category,
    price,
    store,
    city,
    scraped_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };
  
  data.push(product);
  saveData(data);
  return product;
}

export function searchProducts(query, city = null) {
  const data = loadData();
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
}

export function getAllProducts() {
  return loadData().sort((a, b) => a.store.localeCompare(b.store) || a.name.localeCompare(b.name));
}

export function getProductsByStore(store) {
  return loadData()
    .filter(p => p.store.toLowerCase() === store.toLowerCase())
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function clearAllProducts() {
  saveData([]);
  console.log('✓ All products cleared');
}

export function getProductCount() {
  return loadData().length;
}
