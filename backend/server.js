require('dotenv').config();
const express = require('express');
const cors = require('cors');

const authMiddleware = require('./middleware/auth');
const authRoutes = require('./routes/auth');
const transactionRoutes = require('./routes/transactions');
const goalRoutes = require('./routes/goals');
const dashboardRoutes = require('./routes/dashboard');
const marketRoutes = require('./routes/market');
const insightRoutes = require('./routes/insights');
const userRoutes = require('./routes/user');

const app = express();

app.use(cors());
app.use(express.json());

// Public routes
app.use('/api/auth', authRoutes);

// Apply JWT auth middleware for everything else
app.use('/api', authMiddleware);

// Protected Routes
app.use('/api/user', userRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/goals', goalRoutes);
app.use('/api/dashboard-summary', dashboardRoutes);
app.use('/api/market-trends', marketRoutes);
app.use('/api/insights', insightRoutes);

const pool = require('./db');
pool.connect()
  .then(() => console.log('✅ Connected to PostgreSQL Database!'))
  .catch((err) => console.error('❌ Database connection error', err.stack));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'FinCompass backend is running.' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
