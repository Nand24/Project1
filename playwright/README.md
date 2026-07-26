# Playwright Scrapers - Phase 3

## Overview
Web scrapers using Playwright to automatically collect grocery prices from various online stores.

## Setup

### 1. Install Dependencies
```bash
cd playwright
npm install
```

### 2. Run Scrapers
```bash
npm run scrape         # Run once
npm run scrape:watch   # Auto-restart on changes (development)
```

## Architecture

### Database Layer (`db.js`)
- **JSON file storage** (no native dependencies)
- Product CRUD operations
- Search functionality
- File: `../database/products.json`

### Scrapers (`scrapers/`)
- `groceryStore.js` - Template/stub for store scraper
- (More to be added for different stores)

### Main Scraper (`scraper.js`)
- Orchestrates all store scrapers
- Manages browser lifecycle
- Clears old data before new scrapes

## Database Storage

**File:** `../database/products.json`

**Format:**
```json
[
  {
    "id": 1,
    "name": "Organic Milk 1L",
    "category": "Dairy",
    "price": 3.99,
    "store": "Fresh Mart",
    "city": "New York",
    "scraped_at": "2026-07-23T...",
    "updated_at": "2026-07-23T..."
  },
  ...
]
```

## Database Functions

### Insert Products
```javascript
insertProduct(name, category, price, store, city);
```

### Search Products
```javascript
searchProducts(query, city = null);  // Returns array of matching products
```

### Get All Products
```javascript
getAllProducts();  // Returns all products ordered by store
getProductsByStore(store);  // Returns products from specific store
getProductCount();  // Returns total product count
```

### Clear Database
```javascript
clearAllProducts();  // Clears all products
```

## Creating a New Store Scraper

### Template:
```javascript
// scrapers/myStore.js
import { insertProduct } from '../db.js';

export async function scrapeMyStore(browser) {
  const page = await browser.newPage();
  
  try {
    console.log('Scraping My Store...');
    await page.goto('https://store-url.com');
    
    // Wait for products to load
    const products = await page.locator('[product-selector]').all();
    
    for (const product of products) {
      const name = await product.locator('.name').textContent();
      const price = parseFloat(
        await product.locator('.price').textContent()
      );
      
      insertProduct(name, 'Category', price, 'Store Name', 'City');
    }
    
    console.log('✓ My Store scraping complete');
  } catch (err) {
    console.error('My Store scraper failed:', err);
  } finally {
    await page.close();
  }
}
```

Then import in `scraper.js`:
```javascript
import { scrapeMyStore } from './scrapers/myStore.js';
// ... in runAllScrapers():
await scrapeMyStore(browser);
```

## Next Steps
- [ ] Implement scrapers for real grocery stores
- [ ] Add error handling and retry logic
- [ ] Implement price history tracking
- [ ] Schedule periodic scrapes (cron job)
- [ ] Add store selectors and city-based scraping
- [ ] Upgrade to SQLite for Phase 6+
