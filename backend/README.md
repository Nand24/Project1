# Grocery Compare Backend - Phase 2

## Overview
Node.js + Express backend for the Grocery Price Comparison Platform. Provides API endpoints for searching products across stores.

## Tech Stack
- **Runtime**: Node.js (ES Modules)
- **Framework**: Express.js
- **CORS**: Enabled for frontend integration

## Setup

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Environment Variables
Copy `.env.example` to `.env` and update if needed:
```bash
cp .env.example .env
```

Default: Port 5000, localhost:5173 CORS allowed

### 3. Run Backend

**Development Mode** (with auto-restart):
```bash
npm run dev
```

**Production Mode**:
```bash
npm start
```

Server runs on `http://localhost:5000`

## API Endpoints

### Health Check
```
GET /api/health
```
Verify backend is running.

### Search Products (Dummy Data)
```
GET /api/search?query=milk&city=New%20York
```

**Query Parameters:**
- `query` (required): Search term (e.g., "milk", "bananas", "bread")
- `city` (optional): Filter by city (e.g., "New York")

**Response Example:**
```json
{
  "success": true,
  "query": "milk",
  "city": "New York",
  "resultsCount": 3,
  "results": [
    {
      "id": 1,
      "name": "Organic Milk 1L",
      "category": "Dairy",
      "price": 3.99,
      "store": "Fresh Mart",
      "city": "New York",
      "timestamp": "2026-07-23T..."
    },
    ...
  ],
  "timestamp": "2026-07-23T..."
}
```

## Dummy Data
Currently includes mock products:
- Organic Milk (3 stores)
- Bananas (2 stores)
- Bread (2 stores)

**Phase 3+ will replace with real web scraping.**

## Integration with Frontend
Frontend should fetch from:
```javascript
fetch(`http://localhost:5000/api/search?query=milk`)
  .then(res => res.json())
  .then(data => console.log(data));
```

## Next Steps (Phase 3)
- [ ] Add web scraper with Playwright
- [ ] Integrate real store data
- [ ] Add database (SQLite)
- [ ] Store and cache product prices
