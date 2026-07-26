import { chromium } from '@playwright/test';
import { insertProduct, clearAllProducts, getProductCount } from './db.js';

// Import store scrapers (to be implemented)
import { scrapeGroceryStore } from './scrapers/groceryStore.js';

async function runAllScrapers() {
  const browser = await chromium.launch({ headless: true });

  try {
    console.log('Starting web scrapers...\n');

    // Clear old data before scraping
    clearAllProducts();

    // Run scrapers for different stores
    console.log('Scraping stores...');
    // await scrapeGroceryStore(browser);
    // Add more store scrapers here

    console.log(`\n✓ Scraping complete!`);
    console.log(`✓ Total products in database: ${getProductCount()}`);
  } catch (err) {
    console.error('Scraper error:', err);
  } finally {
    await browser.close();
  }
}

// Run on script execution
if (import.meta.url === `file://${process.argv[1]}`) {
  runAllScrapers();
}

export { runAllScrapers };
