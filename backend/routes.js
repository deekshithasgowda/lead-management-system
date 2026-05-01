const express = require('express');
const router = express.Router();
const pool = require('./db');

// ✅ GET
router.get('/', async (req, res) => {
  try{
    const result = await pool.query('SELECT * FROM leads ORDER BY id DESC');
  res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch leads' });
  }
});

// ✅ POST
router.post('/', async (req, res) => {
  const { name, email } = req.body;
  let status = "New";

if (email.includes("gmail")) {
  status = "Interested";
} else if (email.includes("company") || email.includes("corp")) {
  status = "Contacted";
}

  try {
    const result = await pool.query(
    'INSERT INTO leads (name, email, status, phone, source) VALUES ($1, $2, $3, $4, $5) RETURNING *',
    [name, email, status, null, null]
);

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to insert lead' });
  }
});

router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query('DELETE FROM leads WHERE id = $1', [id]);
    res.json({ message: 'Lead deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Delete failed' });
  }
});
router.put('/:id', async (req, res) => {
  const { status } = req.body;

  try {
    await pool.query(
      'UPDATE leads SET status=$1 WHERE id=$2',
      [status, req.params.id]
    );

    res.json({ message: "Updated" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update status" });
  }
});

module.exports = router;