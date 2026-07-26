import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import searchRoutes from './routes/search.js';
import matchRoutes from './routes/matches.js';
import { connectDB } from './utils/database.js';

const app = express();
dotenv.config();
const PORT = process.env.PORT || 9000;  // Use port 9000 by default

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'Backend is running', timestamp: new Date().toISOString() });
});

  // Routes
  app.use('/api', searchRoutes);
  app.use('/api', matchRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error', message: err.message });
});

// Start server
async function start() {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`✓ Backend server running on http://localhost:${PORT}`);
    console.log(`✓ Try: http://localhost:${PORT}/api/health`);
    console.log(`✓ Try: http://localhost:${PORT}/api/search?query=milk`);
  });
}

start().catch(err => {
  console.error('Failed to start server:', err.message);
  process.exit(1);
});
