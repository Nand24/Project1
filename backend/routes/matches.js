import express from 'express';
import { createMatch, listMatches } from '../controllers/matchController.js';

const router = express.Router();

// POST /api/matches - create a pricing match entry
router.post('/matches', createMatch);

// GET /api/matches - list matches
router.get('/matches', listMatches);

export default router;
