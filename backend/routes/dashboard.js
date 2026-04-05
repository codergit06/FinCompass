const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET /api/dashboard-summary
router.get('/', async (req, res) => {
  try {
    const userId = req.user.id;
    
    // Get total income
    const incomeResult = await pool.query(
      'SELECT SUM(amount) as target FROM transactions WHERE "userId" = $1 AND type = $2',
      [userId, 'income']
    );
    const totalIncome = parseFloat(incomeResult.rows[0].target || 0);

    // Get total expenses
    const expenseResult = await pool.query(
      'SELECT SUM(amount) as target FROM transactions WHERE "userId" = $1 AND type = $2',
      [userId, 'expense']
    );
    const totalExpenses = parseFloat(expenseResult.rows[0].target || 0);

    const totalBalance = totalIncome - totalExpenses;

    res.json({
      totalBalance,
      totalIncome,
      totalExpenses,
      investableSurplus: Math.max(0, totalBalance) // Simplified logic
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch dashboard summary' });
  }
});

module.exports = router;
