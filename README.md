# Web Perpustakaan

Aplikasi manajemen perpustakaan berbasis web dengan arsitektur fullstack. Backend dibangun menggunakan **Laravel 10** sebagai REST API, sedangkan antarmuka pengguna dikembangkan menggunakan **React.js**.

---

## Struktur Proyek

```
web-perpustakaan/
├── laravel10-api/     # Backend REST API (Laravel 10)
└── react-crud/        # Frontend (React.js)
```

---

## Teknologi

| Lapisan    | Teknologi              |
|------------|------------------------|
| Backend    | PHP 8.1+, Laravel 10   |
| Frontend   | React.js, JavaScript   |
| Templating | Blade                  |
| Styling    | CSS                    |
| Database   | MySQL / MariaDB        |

---

## Fitur

- Manajemen data buku (tambah, lihat, ubah, hapus)
- Manajemen data anggota perpustakaan
- Pencatatan peminjaman dan pengembalian buku
- REST API terstruktur dengan Laravel 10
- Antarmuka pengguna responsif berbasis React.js

---

## Prasyarat

Pastikan perangkat pengembangan telah memiliki:

- PHP >= 8.1
- Composer
- Node.js >= 16
- npm atau yarn
- MySQL / MariaDB

---

## Instalasi

### 1. Clone Repository

```bash
git clone https://github.com/endrajanitra/web-perpustakaan.git
cd web-perpustakaan
```

### 2. Setup Backend (Laravel 10 API)

```bash
cd laravel10-api

# Install dependensi
composer install

# Salin file konfigurasi
cp .env.example .env

# Generate application key
php artisan key:generate

# Sesuaikan konfigurasi database di file .env
# kemudian jalankan migrasi
php artisan migrate --seed

# Jalankan server
php artisan serve
```

Server API akan berjalan di `http://localhost:8000`.

### 3. Setup Frontend (React.js)

```bash
cd ../react-crud

# Install dependensi
npm install

# Jalankan development server
npm run dev
```

Antarmuka pengguna akan tersedia di `http://localhost:5173`.

---

## Konfigurasi Environment

Sesuaikan file `.env` pada direktori `laravel10-api/` dengan konfigurasi berikut:

```env
APP_NAME=WebPerpustakaan
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=perpustakaan
DB_USERNAME=root
DB_PASSWORD=
```

---

## Referensi API

| Method | Endpoint          | Deskripsi             |
|--------|-------------------|-----------------------|
| GET    | `/api/books`      | Ambil semua buku      |
| POST   | `/api/books`      | Tambah buku baru      |
| GET    | `/api/books/{id}` | Ambil detail buku     |
| PUT    | `/api/books/{id}` | Perbarui data buku    |
| DELETE | `/api/books/{id}` | Hapus buku            |
| GET    | `/api/members`    | Ambil semua anggota   |

---

## Kontribusi

Kontribusi sangat disambut. Untuk berkontribusi:

1. Fork repositori ini
2. Buat branch fitur baru (`git checkout -b feature/nama-fitur`)
3. Commit perubahan (`git commit -m 'feat: deskripsi perubahan'`)
4. Push ke branch (`git push origin feature/nama-fitur`)
5. Buat Pull Request

---

## Lisensi

Proyek ini dilisensikan di bawah [MIT License](LICENSE).
