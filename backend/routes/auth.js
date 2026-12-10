
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

const router = express.Router();

// REGISTER
router.post('/register', async (req, res) => {
  try {
    const {
      identity_number,
      name,
      email,
      password,
    } = req.body;

    if (!identity_number || !name || !email || !password) {
      return res.status(400).json({
        message: 'Semua data wajib diisi.',
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: 'Password minimal 8 karakter.',
      });
    }

    const [existingUser] = await db.query(
      'SELECT id FROM users WHERE identity_number = ? OR email = ?',
      [identity_number, email]
    );

    if (existingUser.length > 0) {
      return res.status(409).json({
        message: 'NIM/NIP atau email sudah terdaftar.',
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await db.query(
      `INSERT INTO users
      (identity_number, name, email, password, role)
      VALUES (?, ?, ?, ?, 'mahasiswa')`,
      [identity_number, name, email, hashedPassword]
    );

    res.status(201).json({
      message: 'Registrasi berhasil.',
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Terjadi kesalahan pada server.',
    });
  }
});

// LOGIN
router.post('/login', async (req, res) => {
  try {
    const { identity_number, password } = req.body;

    if (!identity_number || !password) {
      return res.status(400).json({
        message: 'Identitas dan password wajib diisi.',
      });
    }

    const [users] = await db.query(
      'SELECT * FROM users WHERE identity_number = ?',
      [identity_number]
    );

    if (users.length === 0) {
      return res.status(401).json({
        message: 'Identitas atau password salah.',
      });
    }

    const user = users[0];

    const passwordMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordMatch) {
      return res.status(401).json({
        message: 'Identitas atau password salah.',
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({
      message: 'Login berhasil.',
      token,
      user: {
        id: user.id,
        identity_number: user.identity_number,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Terjadi kesalahan pada server.',
    });
  }
});

module.exports = router;
