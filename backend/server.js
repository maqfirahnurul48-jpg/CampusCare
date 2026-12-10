
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const db = require('./config/db');
const authRoutes = require('./routes/auth');
const complaintRoutes = require('./routes/complaints');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'CampusCare API berhasil berjalan!',
  });
});

app.get('/api/test-db', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT DATABASE() AS database_name'
    );

    res.json({
      message: 'Koneksi database berhasil!',
      database: rows[0].database_name,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Koneksi database gagal.',
      error: error.message,
    });
  }
});

app.use('/api/auth', authRoutes);
app.use('/api/complaints', complaintRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`CampusCare API berjalan di http://localhost:${PORT}`);
});
