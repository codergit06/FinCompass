const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET /api/user - Get the current user profile
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM users WHERE id = $1', [req.user.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

// PUT /api/user - Update the current user profile
router.put('/', async (req, res) => {
  const { name, role, incomeType, monthlyIncome, annualCTC } = req.body;
  
  // Basic fallback parsing for numbers, ensuring they aren't undefined
  const parsedMonthly = monthlyIncome ? monthlyIncome : 0;
  const parsedCTC = annualCTC ? annualCTC : 0;

  try {
    const result = await pool.query(
      `UPDATE users 
       SET name = COALESCE($1, name), 
           role = COALESCE($2, role), 
           incometype = COALESCE($3, incometype), 
           monthlyincome = COALESCE($4, monthlyincome), 
           annualctc = COALESCE($5, annualctc) 
       WHERE id = $6 RETURNING *`,
      [name, role, incomeType, parsedMonthly, parsedCTC, req.user.id]
    );
    
    if (result.rows.length === 0) {
       return res.status(404).json({ error: 'User not found to update' });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to update user' });
  }
});

// DELETE /api/user - Delete user account and related records
router.delete('/', async (req, res) => {
  try {
    // Delete related records first to avoid foreign key constraints
    await pool.query('DELETE FROM transactions WHERE "userId" = $1', [req.user.id]);
    await pool.query('DELETE FROM goals WHERE "userId" = $1', [req.user.id]);
    await pool.query('DELETE FROM users WHERE id = $1', [req.user.id]);
    
    res.json({ message: 'User account deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to delete user' });
  }
});

module.exports = router;
