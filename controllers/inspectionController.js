const pool = require('../config/db');

const getInspections = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM inspections WHERE inspector_id = $1 ORDER BY created_at DESC',
      [req.user.id]
    );
    return res.status(200).json(result.rows);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

const createInspection = async (req, res) => {
  const {
    district, circle, school, school_type,
    boys_present, girls_present,
    boys_absent, girls_absent,
    library_books,
  } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO inspections 
        (inspector_id, district, circle, school, school_type, boys_present, girls_present, boys_absent, girls_absent, library_books)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
       RETURNING *`,
      [req.user.id, district, circle, school, school_type,
       boys_present, girls_present, boys_absent, girls_absent, library_books]
    );
    return res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getInspections, createInspection };