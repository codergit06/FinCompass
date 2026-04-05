const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET /api/goals
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM goals WHERE "userId" = $1 ORDER BY priority DESC', [req.user.id]);
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch goals' });
  }
});

// POST /api/goals
router.post('/', async (req, res) => {
  const { goalName, targetAmount, targetDate, priority, isCompleted = false } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO goals ("userId", "goalName", "targetAmount", "targetDate", priority, "isCompleted") VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [req.user.id, goalName, targetAmount, targetDate, priority, isCompleted]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create goal' });
  }
});

// PUT /api/goals/:id
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { goalName, targetAmount, targetDate, priority, isCompleted } = req.body;
  try {
    const result = await pool.query(
      `UPDATE goals 
       SET "goalName" = COALESCE($1, "goalName"), 
           "targetAmount" = COALESCE($2, "targetAmount"), 
           "targetDate" = COALESCE($3, "targetDate"), 
           priority = COALESCE($4, priority), 
           "isCompleted" = COALESCE($5, "isCompleted") 
       WHERE id = $6 AND "userId" = $7 RETURNING *`,
      [goalName, targetAmount, targetDate, priority, isCompleted, id, req.user.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'Goal not found' });
    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to update goal' });
  }
});

// DELETE /api/goals/:id
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('DELETE FROM goals WHERE id = $1 AND "userId" = $2 RETURNING *', [id, req.user.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Goal not found' });
    res.json({ message: 'Goal deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to delete goal' });
  }
});

module.exports = router;
