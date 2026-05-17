const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const inspectionRoutes = require('./routes/inspection');
const pool = require('./config/db');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/inspections', inspectionRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'mParidarshan API running' });
});

// Keep Neon alive
setInterval(async () => {
  try {
    await pool.query('SELECT 1');
    console.log('DB keep-alive ping');
  } catch (err) {
    console.error('Keep-alive failed:', err);
  }
}, 4 * 60 * 1000);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});