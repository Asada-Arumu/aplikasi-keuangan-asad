# Buku Kas — Aplikasi Catatan Keuangan Pribadi

Nama: Muhammad Asad Al-Mursalin, NIM: 23552011461, Kelas: TIF RM 23B, Tema Aplikasi: Productivity Tools (Catatan Keuangan Pribadi) 

## Deskripsi

**Buku Kas** adalah aplikasi web full-stack untuk mencatat dan memantau keuangan pribadi. Pengguna dapat membuat **Kategori** (contoh: Gaji, Makan, Transportasi) yang ditandai sebagai pemasukan atau pengeluaran, lalu mencatat **Transaksi** yang terhubung ke kategori tersebut. Dashboard menampilkan ringkasan total pemasukan, pengeluaran, saldo, dan grafik total per kategori.

Aplikasi ini dibuat untuk memenuhi tugas UAS Pemrograman Web 2 — Program Studi Teknik Informatika, Universitas Teknologi Bandung.

### Fitur Utama

- **CRUD Kategori**: tambah, lihat, ubah, hapus kategori pemasukan/pengeluaran.
- **CRUD Transaksi**: tambah, lihat, ubah, hapus transaksi, masing-masing terhubung ke satu kategori (relasi one-to-many).
- **Dashboard**: ringkasan total pemasukan, pengeluaran, saldo, dan grafik batang per kategori.
- Tampilan bertema "buku kas" dengan garis ledger, palet hijau tua & emas.


### Struktur Relasi Database

```
Kategori (1) ────< (banyak) Transaksi
  id                  id
  nama                kategoriId (FK -> Kategori.id)
  tipe                jumlah
                       tanggal
                       keterangan
```

---

## Panduan Menjalankan di Lokal

### 1. Prasyarat

- Node.js v18 atau lebih baru (termasuk npm)
- PostgreSQL v13 atau lebih baru, sudah berjalan di komputer
- Git

### 2. Siapkan Database

Buka `psql` atau pgAdmin, lalu buat database baru:

```sql
CREATE DATABASE catatan_keuangan;
```

### 3. Jalankan Backend

```bash
cd backend
npm install
cp .env.example .env
```

Buka file `.env` dan sesuaikan `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT` dengan kredensial PostgreSQL kamu. Lalu jalankan:

```bash
npm run dev
```

Backend akan berjalan di `http://localhost:5000` dan otomatis membuat tabel `kategori` dan `transaksi` di database (via `sequelize.sync`).

Cek apakah API aktif dengan membuka `http://localhost:5000` di browser atau Postman — harus muncul `{ "message": "API Catatan Keuangan Pribadi aktif" }`.

### 4. Jalankan Frontend

Buka terminal baru (biarkan backend tetap berjalan):

```bash
cd frontend
npm install
npm run dev
```

Frontend akan berjalan di `http://localhost:5173`. Buka URL tersebut di browser.

### Aplikasi Sudah Bisa digunakan




## Daftar Endpoint API

| Method | Endpoint                | Keterangan                          |
| ------ | ------------------------ | ------------------------------------ |
| GET    | /api/kategori             | Ambil semua kategori                 |
| GET    | /api/kategori/:id         | Ambil satu kategori + transaksinya   |
| POST   | /api/kategori             | Tambah kategori                      |
| PUT    | /api/kategori/:id         | Ubah kategori                        |
| DELETE | /api/kategori/:id         | Hapus kategori                       |
| GET    | /api/transaksi            | Ambil semua transaksi                |
| GET    | /api/transaksi/:id        | Ambil satu transaksi                 |
| POST   | /api/transaksi            | Tambah transaksi                     |
| PUT    | /api/transaksi/:id        | Ubah transaksi                       |
| DELETE | /api/transaksi/:id        | Hapus transaksi                      |
| GET    | /api/dashboard/summary    | Ringkasan total & per kategori       |
