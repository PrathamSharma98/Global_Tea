import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// ── Security Middleware ─────────────────────────────────────────────────────
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'", "https://api.gdelt.org", "https://newsapi.org"],
    },
  },
}));

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  methods: ['GET'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(express.json({ limit: '10kb' }));

// ── Rate Limiting ───────────────────────────────────────────────────────────
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  message: { error: 'Too many requests. Please slow down.' },
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api/', limiter);

// ── Routes ──────────────────────────────────────────────────────────────────

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'operational', timestamp: new Date().toISOString() });
});

// Event feed proxy (avoids CORS issues from browser)
app.get('/api/events', async (req, res) => {
  try {
    const { category = 'all', limit = 20 } = req.query;
    // In production: fetch from GDELT/NewsAPI here
    res.json({
      events: [],
      meta: { category, limit: Number(limit), source: 'mock' }
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch events' });
  }
});

// Sentiment proxy
app.get('/api/sentiment', async (req, res) => {
  const { text } = req.query;
  if (!text) return res.status(400).json({ error: 'text query param required' });
  // Forward to sentiment-analysis module
  res.json({ sentiment: 'neutral', score: 0.5, text });
});

// ── Start ───────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`[GT Secure API] Running on http://localhost:${PORT}`);
});
