const express = require('express');
const router = express.Router();

// GET /api/market-trends
router.get('/', (req, res) => {
  // Mock data for market trends
  const marketData = {
    gold: {
      currentPrice: 7500, // per gram in INR (mock)
      percentageChange: -2.0,
      suggestion: "Gold is down 2%, consider buying."
    },
    silver: {
      currentPrice: 90000, // per kg in INR (mock)
      percentageChange: 1.5,
      suggestion: "Silver is up, hold your investments."
    },
    bankFD: {
      topRate: 7.5, // percentage
      suggestion: "Top Bank FDs are offering up to 7.5%. Great for safe returns."
    }
  };

  res.json(marketData);
});

module.exports = router;
