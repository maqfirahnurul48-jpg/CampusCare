
const express = require('express');
const db = require('../config/db');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Memastikan hanya Admin yang bisa mengakses fitur Admin
const adminMiddleware = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({
      message: 'Akses ditolak. Khusus Admin.',
    });
  }

  next();
};

// =====================================
// ADMIN: TAMPILKAN SEMUA PENGADUAN
// =====================================
router.get('/admin/all', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const [complaints] = await db.query(
      `SELECT
        c.*,
        u.name AS user_name,
        u.identity_number,
        u.email AS user_email
       FROM complaints c
       JOIN users u ON c.user_id = u.id
       ORDER BY c.created_at DESC`
    );

    res.json({
      message: 'Seluruh pengaduan berhasil diambil.',
      complaints,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Gagal mengambil seluruh pengaduan.',
    });
  }
});

// =====================================
// ADMIN: DETAIL SEMUA PENGADUAN
// =====================================
router.get('/admin/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const [complaints] = await db.query(
      `SELECT
        c.*,
        u.name AS user_name,
        u.identity_number,
        u.email AS user_email
       FROM complaints c
       JOIN users u ON c.user_id = u.id
       WHERE c.id = ?`,
      [req.params.id]
    );

    if (complaints.length === 0) {
      return res.status(404).json({
        message: 'Pengaduan tidak ditemukan.',
      });
    }

    const [history] = await db.query(
      `SELECT status, note, created_at
       FROM complaint_status_history
       WHERE complaint_id = ?
       ORDER BY created_at ASC`,
      [req.params.id]
    );

    res.json({
      complaint: complaints[0],
      history,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Gagal mengambil detail pengaduan.',
    });
  }
});

// =====================================
// ADMIN: UBAH STATUS PENGADUAN
// =====================================
router.put(
  '/admin/:id/status',
  authMiddleware,
  adminMiddleware,
  async (req, res) => {
    let connection;

    try {
      const { status, note } = req.body;
      const cleanNote = typeof note === 'string' ? note.trim() : '';

      const allowedStatus = [
        'Diverifikasi',
        'Diproses',
        'Selesai',
        'Ditolak',
      ];

      if (!allowedStatus.includes(status)) {
        return res.status(400).json({
          message: 'Status pengaduan tidak valid.',
        });
      }

      if (status === 'Ditolak' && !cleanNote) {
        return res.status(400).json({
          message: 'Alasan penolakan wajib diisi.',
        });
      }

      connection = await db.getConnection();
      await connection.beginTransaction();

      // Ambil status saat ini dan kunci data selama transaksi
      const [complaints] = await connection.query(
        `SELECT id, status
         FROM complaints
         WHERE id = ?
         FOR UPDATE`,
        [req.params.id]
      );

      if (complaints.length === 0) {
        await connection.rollback();

        return res.status(404).json({
          message: 'Pengaduan tidak ditemukan.',
        });
      }

      const currentStatus = complaints[0].status;

      // Jika status sama dan catatan kosong, jangan simpan riwayat
      if (currentStatus === status && !cleanNote) {
        await connection.rollback();

        return res.json({
          message: `Status pengaduan sudah ${status}. Tidak ada perubahan yang disimpan.`,
          status,
          changed: false,
        });
      }

      // Jika status berubah, perbarui status di tabel complaints
      if (currentStatus !== status) {
        await connection.query(
          `UPDATE complaints
           SET status = ?, updated_at = CURRENT_TIMESTAMP
           WHERE id = ?`,
          [status, req.params.id]
        );
      }

      // Simpan riwayat hanya jika status berubah atau ada catatan baru
      const historyNote = cleanNote ||
        `Pengaduan telah diperbarui menjadi ${status}.`;

      await connection.query(
        `INSERT INTO complaint_status_history
         (complaint_id, status, note)
         VALUES (?, ?, ?)`,
        [req.params.id, status, historyNote]
      );

      await connection.commit();

      res.json({
        message: currentStatus === status
          ? 'Catatan admin berhasil ditambahkan.'
          : 'Status pengaduan berhasil diperbarui.',
        status,
        changed: true,
      });
    } catch (error) {
      if (connection) {
        await connection.rollback();
      }

      console.error(error);
      res.status(500).json({
        message: 'Gagal memperbarui status pengaduan.',
      });
    } finally {
      if (connection) {
        connection.release();
      }
    }
  }
);

// =====================================
// MAHASISWA: TAMBAH PENGADUAN
// =====================================
router.post('/', authMiddleware, async (req, res) => {
  try {
    const {
      type,
      category,
      title,
      description,
      location,
    } = req.body;

    if (!type || !category || !title || !description) {
      return res.status(400).json({
        message: 'Semua data wajib diisi.',
      });
    }

    if (!['Pribadi', 'Umum'].includes(type)) {
      return res.status(400).json({
        message: 'Jenis pengaduan tidak valid.',
      });
    }

    if (type === 'Umum' && !location) {
      return res.status(400).json({
        message: 'Lokasi wajib diisi untuk pengaduan umum.',
      });
    }

    const complaintCode = 'CC-' + Date.now().toString().slice(-10);

    const [result] = await db.query(
      `INSERT INTO complaints
       (user_id, complaint_code, type, category,
        title, description, location, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'Dikirim')`,
      [
        req.user.id,
        complaintCode,
        type,
        category,
        title,
        description,
        location || null,
      ]
    );

    await db.query(
      `INSERT INTO complaint_status_history
       (complaint_id, status, note)
       VALUES (?, 'Dikirim', 'Pengaduan berhasil dikirim.')`,
      [result.insertId]
    );

    res.status(201).json({
      message: 'Pengaduan berhasil dikirim.',
      complaint_code: complaintCode,
      id: result.insertId,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Gagal menyimpan pengaduan.',
    });
  }
});

// =====================================
// PENGGUNA: TAMPILKAN PENGADUAN MILIKNYA
// =====================================
router.get('/', authMiddleware, async (req, res) => {
  try {
    const [complaints] = await db.query(
      `SELECT * FROM complaints
       WHERE user_id = ?
       ORDER BY created_at DESC`,
      [req.user.id]
    );

    res.json({
      message: 'Data pengaduan berhasil diambil.',
      complaints,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Gagal mengambil data pengaduan.',
    });
  }
});

// =====================================
// PENGGUNA: DETAIL PENGADUAN MILIKNYA
// =====================================
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const [complaints] = await db.query(
      `SELECT * FROM complaints
       WHERE id = ? AND user_id = ?`,
      [req.params.id, req.user.id]
    );

    if (complaints.length === 0) {
      return res.status(404).json({
        message: 'Pengaduan tidak ditemukan.',
      });
    }

    const [history] = await db.query(
      `SELECT status, note, created_at
       FROM complaint_status_history
       WHERE complaint_id = ?
       ORDER BY created_at ASC`,
      [req.params.id]
    );

    res.json({
      complaint: complaints[0],
      history,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Gagal mengambil detail pengaduan.',
    });
  }
});

// =====================================
// PENGGUNA: EDIT PENGADUAN
// =====================================
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const {
      type,
      category,
      title,
      description,
      location,
    } = req.body;

    if (!type || !category || !title || !description) {
      return res.status(400).json({
        message: 'Semua data wajib diisi.',
      });
    }

    if (!['Pribadi', 'Umum'].includes(type)) {
      return res.status(400).json({
        message: 'Jenis pengaduan tidak valid.',
      });
    }

    if (type === 'Umum' && !location) {
      return res.status(400).json({
        message: 'Lokasi wajib diisi untuk pengaduan umum.',
      });
    }

    const [result] = await db.query(
      `UPDATE complaints
       SET type = ?, category = ?, title = ?,
           description = ?, location = ?
       WHERE id = ? AND user_id = ? AND status = 'Dikirim'`,
      [
        type,
        category,
        title,
        description,
        location || null,
        req.params.id,
        req.user.id,
      ]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: 'Pengaduan tidak ditemukan atau tidak dapat diedit.',
      });
    }

    res.json({
      message: 'Pengaduan berhasil diperbarui.',
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Gagal memperbarui pengaduan.',
    });
  }
});

// =====================================
// PENGGUNA: HAPUS PENGADUAN
// =====================================
router.delete('/:id', authMiddleware, async (req, res) => {
  let connection;

  try {
    connection = await db.getConnection();
    await connection.beginTransaction();

    const [complaints] = await connection.query(
      `SELECT id FROM complaints
       WHERE id = ? AND user_id = ? AND status = 'Dikirim'
       FOR UPDATE`,
      [req.params.id, req.user.id]
    );

    if (complaints.length === 0) {
      await connection.rollback();

      return res.status(404).json({
        message: 'Pengaduan tidak ditemukan atau tidak dapat dihapus.',
      });
    }

    await connection.query(
      `DELETE FROM complaint_status_history
       WHERE complaint_id = ?`,
      [req.params.id]
    );

    await connection.query(
      `DELETE FROM complaints
       WHERE id = ? AND user_id = ?`,
      [req.params.id, req.user.id]
    );

    await connection.commit();

    res.json({
      message: 'Pengaduan berhasil dihapus.',
    });
  } catch (error) {
    if (connection) {
      await connection.rollback();
    }

    console.error(error);
    res.status(500).json({
      message: 'Gagal menghapus pengaduan.',
    });
  } finally {
    if (connection) {
      connection.release();
    }
  }
});

module.exports = router;
