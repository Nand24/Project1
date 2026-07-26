# Phase 3: Playwright Web Scraping & Database Integration

## Overview
Phase 3 adds:
- **Playwright web scrapers** for real grocery store data
- **JSON file storage** for storing product prices (upgradeable to SQLite later)
- **Database integration** with backend API
- **Fallback to dummy data** when database is empty

## Architecture

```
Project Structure:
├── frontend/           # React + Vite (Phase 1-2)
├── backend/            # Express API (Phase 2)
├── playwright/         # Web scrapers (Phase 3)
│   ├── db.js          # Database operations (JSON-based)
│   ├── scraper.js     # Main scraper orchestrator
│   └── scrapers/      # Individual store scrapers
└── database/          # Data storage
    └── products.json  # Created when scrapers run
```

## Setup

### 1. Install Playwright Dependencies

```bash
# Terminal 1: Playwright scrapers
cd playwright
npm install

# Backend already has dependencies installed
```

### 2. Start Services

```bash
# Terminal 1: Frontend (already running on 5174)
cd frontend && npm run dev

# Terminal 2: Backend (port 9000)
cd backend && npm run start

# Terminal 3: Scrapers (when ready)
cd playwright && npm run scrape
```

## How It Works

### Before Running Scrapers
- Backend searches **dummy data** (hardcoded)
- API response includes: `"dataSource": "dummy"`
- `products.json` doesn't exist yet

### After Running Scrapers
1. `npm run scrape` populates `products.json` file
2. Backend automatically switches to file-based search
3. Results show: `"dataSource": "database"`
4. API response includes `"totalProductsInDatabase": N`

### Data Flow
```
Playwright Scraper
    ↓
products.json (file storage)
    ↓
Backend (database.js utility)
    ↓
Frontend (via /api/search)
    ↓
User sees real prices
```

## Testing the Integration

### 1. Verify Dummy Data Works (before scraping)
```bash
curl "http://localhost:9000/api/search?query=milk"
# Response: dataSource: "dummy", results: 3 items
```

### 2. Run Scrapers
```bash
cd playwright
npm run scrape
# Creates products.json with real data
```

### 3. Verify Database Works (after scraping)
```bash
curl "http://localhost:9000/api/search?query=milk"
# Response: dataSource: "database", totalProductsInDatabase: N
```

### 4. Test in Frontend
- http://localhost:5174
- Search for product
- Results come from products.json (if scrapers ran)

## Data Storage Format

**File:** `database/products.json`

```json
[
  {
    "id": 1,
    "name": "Organic Milk 1L",
    "category": "Dairy",
    "price": 3.99,
    "store": "Fresh Mart",
    "city": "New York",
    "scraped_at": "2026-07-23T13:44:00Z",
    "updated_at": "2026-07-23T13:44:00Z"
  },
  ...
]
```

## Creating Your First Scraper

### Example: Scrape a Grocery Store

**File: `playwright/scrapers/example-store.js`**
```javascript
import { insertProduct } from '../db.js';

export async function scrapeExampleStore(browser) {
  const page = await browser.newPage();
  
  try {
    console.log('Scraping Example Store...');
    await page.goto('https://example-store.com/groceries');
    
    // Wait for products to load
    await page.waitForSelector('[data-product]');
    const products = await page.locator('[data-product]').all();
    
    for (const product of products) {
      const name = await product.locator('.name').textContent();
      const price = parseFloat(
        await product.locator('.price').textContent()
      );
      
      insertProduct(name, 'Grocery', price, 'Example Store', 'New York');
    }
    
    console.log('✓ Example Store scraping complete');
  } catch (err) {
    console.error('Example Store scraper failed:', err);
  } finally {
    await page.close();
  }
}
```

### Update `playwright/scraper.js`:
```javascript
import { scrapeExampleStore } from './scrapers/example-store.js';

// In runAllScrapers():
await scrapeExampleStore(browser);
```

## Backend Database Integration

The backend automatically detects database availability:

```javascript
// backend/utils/database.js
- searchProductsFromDB(query, city)  // Query JSON file
- getProductCount()                  // Get total products

// backend/controllers/searchController.js
- Tries: file-based search
- Falls back to: dummy data
- Response includes: dataSource indicator
```

## Next Steps (Phase 4+)

- [ ] Add real store selectors (dropdown)
- [ ] Implement city-based scraping
- [ ] Add price history tracking
- [ ] Schedule periodic scrapes (cron)
- [ ] Add comparison algorithms
- [ ] Implement user favorites
- [ ] Add alerts for price drops
- [ ] **Phase 6:** Upgrade to SQLite for better performance

## Troubleshooting

### "Database not available yet"
- Scrapers haven't run yet
- Backend falls back to dummy data
- This is expected behavior

### `npm install` fails in playwright
- Playwright only needs NPM packages (no native build)
- Should complete without errors
- Check internet connection if it fails

### Scrapers not finding products
- Check store URL and selectors
- Use Playwright Inspector: `npx playwright codegen https://store.com`
- Verify selectors match the current site structure

## See Also
- [Frontend README](../frontend/README.md)
- [Backend README](../backend/README.md)
- [Playwright Scrapers README](./README.md)
