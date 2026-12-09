# Planning: Inisialisasi Project Backend (Bun + ElysiaJS + Drizzle + MySQL)

## Ringkasan
Membuat fondasi project backend baru di direktori root saat ini menggunakan **Bun** sebagai runtime dan package manager, **ElysiaJS** sebagai web framework, **Drizzle ORM** sebagai ORM, dan **MySQL** sebagai database.

Dokumen ini disusun secara high-level sebagai panduan implementasi agar mudah dieksekusi dengan rapi dan konsisten tanpa kompleksitas berlebih.

---

## Tech Stack & Dependensi Utama
- **Runtime & Package Manager:** Bun
- **Web Framework:** `elysia`
- **ORM & Migration Tool:** `drizzle-orm` dan `drizzle-kit` (dev dependency)
- **Database Driver:** `mysql2`
- **Konfigurasi Environment:** `.env` (didukung langsung oleh Bun) dan `.env.example`

---

## Target Struktur Project (High-Level)
Susunan direktori yang disarankan agar kode tetap modular:

- `src/index.ts` — Entry point aplikasi dan inisialisasi server ElysiaJS
- `src/db/index.ts` — Inisialisasi koneksi pool MySQL dan instance Drizzle
- `src/db/schema.ts` — Definisi skema tabel database menggunakan Drizzle
- `src/routes/` — Direktori untuk memisahkan definisi endpoint/route
- `drizzle.config.ts` — Konfigurasi `drizzle-kit` untuk dialect MySQL
- `.env.example` — Template environment variable (tanpa kredensial asli)
- `.gitignore` — Mengecualikan `node_modules`, `.env`, dan file hasil build/sementara
- `package.json` & `tsconfig.json` — Konfigurasi project Bun & TypeScript
- `README.md` — Panduan singkat instalasi, migrasi, dan cara menjalankan project

---

## Rencana Implementasi

### 1. Inisialisasi Project & Dependensi
- Inisialisasi project Bun baru di folder root (pastikan `package.json` dan `tsconfig.json` terbentuk dengan konfigurasi TypeScript yang valid).
- Pasang dependensi utama: `elysia`, `drizzle-orm`, dan `mysql2`.
- Pasang dev dependency: `drizzle-kit` (serta type definitions untuk Bun bila belum ada).
- Buat file `.gitignore` dan `.env.example` yang memuat contoh variabel untuk port server dan koneksi MySQL (misalnya `PORT` dan `DATABASE_URL` atau konfigurasi host/port/user/password/database).
- Tambahkan script standar di `package.json` untuk menjalankan server (mode dev & start) serta script Drizzle untuk generate/push/migrate skema.

### 2. Konfigurasi Database (MySQL + Drizzle)
- Buat `drizzle.config.ts` dengan dialect `mysql` yang mengarah ke `src/db/schema.ts` serta direktori output migrasi.
- Buat modul koneksi database di `src/db/index.ts` menggunakan `mysql2` dan hubungkan dengan `drizzle-orm`.
- Buat satu skema tabel contoh yang sederhana di `src/db/schema.ts` (misalnya tabel `users` atau `health_checks` dasar) hanya untuk memverifikasi integrasi ORM dan migrasi berfungsi.

### 3. Setup Server ElysiaJS & Endpoint Dasar
- Inisialisasi aplikasi ElysiaJS di `src/index.ts` dan jalankan pada port yang diambil dari environment variable (dengan nilai default yang aman, misalnya `3000`).
- Buat endpoint dasar (misalnya `GET /` dan `GET /health`) yang mengembalikan respons JSON terstruktur dan memverifikasi koneksi ke database MySQL berhasil.
- Siapkan struktur modular untuk route di `src/routes/` serta error handling global sederhana agar respons error tetap konsisten dalam format JSON.

### 4. Verifikasi & Dokumentasi
- Pastikan TypeScript check / startup aplikasi tidak menghasilkan error.
- Verifikasi konfigurasi `drizzle-kit` dapat melakukan generate atau push skema ke MySQL.
- Verifikasi endpoint health check dapat diakses dan mengembalikan status sukses saat terkoneksi ke MySQL.
- Tulis dokumentasi singkat di `README.md` mencakup prasyarat (Bun & MySQL), setup `.env`, perintah migrasi, dan cara menjalankan server.

---

## Kriteria Selesai (Acceptance Criteria)
- [ ] Project Bun terinisialisasi di root folder dengan `package.json` dan `tsconfig.json`.
- [ ] Dependensi `elysia`, `drizzle-orm`, `mysql2`, dan `drizzle-kit` terpasang dengan benar.
- [ ] Tersedia `.gitignore` dan `.env.example` tanpa ada kredensial/secret asli yang ikut tersimpan.
- [ ] Koneksi Drizzle ke MySQL dan konfigurasi `drizzle-kit` sudah siap digunakan.
- [ ] Server ElysiaJS dapat dijalankan dan endpoint health check merespons dengan status sukses serta memvalidasi koneksi database.
- [ ] `README.md` memuat langkah setup dan cara menjalankan project secara ringkas.

---

## Catatan untuk Implementor
- Jaga implementasi tetap minimal dan fokus pada fondasi project (belum perlu membuat fitur bisnis yang kompleks).
- Gunakan tipe TypeScript yang rapi tanpa mengabaikan error kompilasi.
- Jangan menaruh kredensial database asli di dalam kode atau commit repository.
