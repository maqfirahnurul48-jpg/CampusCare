# CampusCare – Layanan Pengaduan Kampus

CampusCare adalah aplikasi layanan pengaduan kampus berbasis Web dan Mobile yang dibuat untuk memudahkan mahasiswa dalam menyampaikan laporan permasalahan fasilitas maupun layanan kampus.

Aplikasi ini dirancang dengan tampilan sederhana, mudah digunakan, dan memiliki sistem pengelolaan pengaduan oleh administrator.

## Fitur Aplikasi

### Mahasiswa
- Registrasi dan login.
- Dashboard mahasiswa.
- Membuat pengaduan pribadi dan umum.
- Melihat riwayat pengaduan.
- Melihat detail dan status pengaduan.
- Mengedit dan menghapus pengaduan sesuai ketentuan status.

### Admin
- Login administrator.
- Melihat seluruh pengaduan pengguna.
- Melihat detail pengaduan dan identitas pelapor.
- Memperbarui status pengaduan.
- Melihat riwayat perubahan status.

## Teknologi yang Digunakan

**Frontend**
- React Native
- Expo
- React Native Web

**Backend**
- Node.js
- Express.js
- MySQL
- JSON Web Token (JWT)
- bcryptjs

**Tools**
- Visual Studio Code
- XAMPP
- phpMyAdmin
- Git dan GitHub

## Jenis Pengaduan

1. **Pengaduan Pribadi:** Permasalahan yang dialami pengguna secara pribadi, seperti masalah email mahasiswa atau akun akademik.
2. **Pengaduan Umum:** Permasalahan fasilitas dan layanan kampus, seperti AC, Wi-Fi, lampu, dan fasilitas ruangan.

## Status Pengaduan

- Dikirim
- Diverifikasi
- Diproses
- Selesai
- Ditolak

## Struktur Project

```text
CampusCare/
├── assets/
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── routes/
│   └── server.js
├── AdminScreen.js
├── App.js
├── ComplaintDetailScreen.js
├── ComplaintFormScreen.js
├── EditComplaintScreen.js
├── HistoryScreen.js
├── HomeScreen.js
├── SelectComplaintScreen.js
└── package.json
```

## Menjalankan Aplikasi

### 1. Persiapan
- Install Node.js.
- Install XAMPP.
- Aktifkan Apache dan MySQL melalui XAMPP.
- Clone repository CampusCare.

### 2. Menjalankan Database
- Buka phpMyAdmin.
- Buat database bernama `campuscare`.
- Buat tabel sesuai struktur database aplikasi.

### 3. Menjalankan Backend

Masuk ke folder backend:

```bash
cd backend
npm install
```

Buat file `.env` berdasarkan konfigurasi database lokal:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=campuscare
JWT_SECRET=ganti_dengan_secret_acak_yang_panjang
```

Jalankan backend:

```bash
npm run dev
```

### 4. Menjalankan Frontend

Buka terminal baru di folder utama CampusCare:

```bash
npm install
npx expo start
```

Untuk menjalankan versi Web:

```bash
npx expo start --web
```

## Pengembang

Project ini dibuat untuk memenuhi tugas Ujian Akhir Semester mata kuliah **Konsep Pengembangan Aplikasi Web & Mobile**.

**Project:** CampusCare  
**Repository:** https://github.com/maqfirahnurul48-jpg/CampusCare

---

© 2026 CampusCare. All rights reserved.
