const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET /api/insights
router.get('/', async (req, res) => {
  try {
    const userId = req.user.id;

    // Fetch user details
    const userRes = await pool.query('SELECT * FROM users WHERE id = $1', [userId]);
    const user = userRes.rows[0];

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const monthlyIncome = parseFloat(user.monthlyincome || user.monthlyIncome || 0);

    // Fetch Income and Expenses
    const incomeRes = await pool.query(
      'SELECT SUM(amount) as total FROM transactions WHERE "userId" = $1 AND type = $2',
      [userId, 'income']
    );
    const totalIncome = parseFloat(incomeRes.rows[0].total || 0);

    const expenseRes = await pool.query(
      'SELECT SUM(amount) as total FROM transactions WHERE "userId" = $1 AND type = $2',
      [userId, 'expense']
    );
    const totalExpenses = parseFloat(expenseRes.rows[0].total || 0);

    const remainingBalance = totalIncome - totalExpenses;

    // Fetch Goals
    const goalsRes = await pool.query(
      'SELECT SUM("targetAmount") as total FROM goals WHERE "userId" = $1 AND "isCompleted" = false',
      [userId]
    );
    const totalGoalsAmount = parseFloat(goalsRes.rows[0].total || 0);

    // Business Logic Constraints

    // 1. Investment Trigger: If (Income - Expenses) > (MonthlyIncome * 0.25)
    let investmentTrigger = null;
    if (remainingBalance > (monthlyIncome * 0.25)) {
      investmentTrigger = "You have a healthy surplus. We recommend looking into a High-Yield Savings Account or Mutual Fund.";
    }

    // 2. Over-Spending Alert: If "Bucket List" items for the month exceed remaining balance
    let overSpendingAlert = null;
    if (totalGoalsAmount > remainingBalance) {
      overSpendingAlert = "Warning: Your upcoming financial goals exceed your remaining balance. Consider adjusting your target dates or saving more.";
    }

    res.json({
      financialStatus: {
        totalIncome,
        totalExpenses,
        remainingBalance,
        totalGoalsAmount
      },
      insights: {
        investmentTrigger,
        overSpendingAlert,
        goalsProgressPercentage: totalGoalsAmount > 0 
          ? Math.min(100, Math.round((remainingBalance / totalGoalsAmount) * 100)) 
          : 100
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to generate insights' });
  }
});

module.exports = router;
