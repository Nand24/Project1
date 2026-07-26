# Database

JSON file storage for grocery product prices.

## Database File
- `products.json` - Main database (created when scrapers run)

## Storage Format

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

## Setup
1. Scrapers populate the database automatically
2. Backend API queries the database
3. See `../playwright/db.js` for database operations

## Database Location
`./products.json` (created in this directory when scrapers run)

## Notes
- Phase 3: JSON file storage (no dependencies)
- Phase 6+: Upgrade to SQLite for better performance

