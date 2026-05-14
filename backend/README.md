# Finora Lite — Backend (Gin + GORM + MySQL + JWT)

Folder ini **berada di luar** `finora-lite/` karena `finora-lite/` khusus frontend Next.js.

## Struktur

```
backend/
├── config/       # env & konfigurasi
├── controllers/  # handler HTTP (tipis)
├── database/     # koneksi GORM + migrasi
├── middleware/   # JWT auth
├── models/       # struct GORM ↔ tabel MySQL
├── routes/       # definisi route REST
├── services/     # logika bisnis
├── utils/        # bcrypt + JWT
├── .env          # buat sendiri dari .env.example
├── go.mod
└── main.go
```

## Prasyarat

- Go 1.22+
- MySQL 8.x (atau kompatibel)

## MySQL — buat database

```sql
CREATE DATABASE finora CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'finora'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON finora.* TO 'finora'@'localhost';
FLUSH PRIVILEGES;
```

## Install dependensi Go

Dari folder **`backend/`** (bukan dari `finora-lite/`):

```bash
cd backend
go mod tidy
```

## Environment

```bash
cp .env.example .env
```

Isi minimal:

- `DATABASE_URL` — DSN MySQL (lihat contoh di `.env.example`)
- `JWT_SECRET` — string acak panjang untuk menandatangani JWT

## Menjalankan API

```bash
cd backend
go run .
```

Server default: `http://localhost:8080`  
Cek: `GET http://localhost:8080/health`

## JWT — ringkas

1. **Login/Register** mengembalikan `token` (string JWT).
2. Client menyimpan token (misalnya `localStorage`) dan mengirim header:
   `Authorization: Bearer <token>`
3. Middleware `JWTAuth` memverifikasi tanda tangan dan expiry, lalu menaruh `user_id` ke context Gin untuk query yang scoped per user.

## Middleware — ringkas

- **CORS**: mengizinkan origin frontend (`CORS_ALLOW_ORIGIN`).
- **JWTAuth**: memastikan route terproteksi hanya diakses dengan token valid.

## Contoh response API

**POST `/api/auth/register`**

```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": { "id": 1, "name": "Ayu", "email": "ayu@example.com" }
}
```

**POST `/api/auth/login`**

```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": { "id": 1, "name": "Ayu", "email": "ayu@example.com" }
}
```

**GET `/api/dashboard/summary`** (dengan header Authorization)

```json
{
  "total_income": 4200,
  "total_expense": 2100,
  "total_balance": 2100
}
```

**GET `/api/transactions`**

```json
{
  "transactions": [
    {
      "id": 1,
      "title": "Gaji",
      "amount": 5000,
      "type": "income",
      "category": "salary",
      "created_at": "2026-05-14T10:00:00Z",
      "user_id": 1
    }
  ]
}
```

## Menyambungkan ke frontend (`finora-lite`)

Di `finora-lite/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
```

Axios memakai `NEXT_PUBLIC_API_URL` sebagai `baseURL` dan menambahkan header `Authorization` dari token yang disimpan setelah login.

## Route ringkas

| Method | Path | Auth |
|--------|------|------|
| POST | `/api/auth/register` | Tidak |
| POST | `/api/auth/login` | Tidak |
| GET | `/api/auth/me` | JWT |
| GET | `/api/transactions` | JWT |
| POST | `/api/transactions` | JWT |
| PUT | `/api/transactions/:id` | JWT |
| DELETE | `/api/transactions/:id` | JWT |
| GET | `/api/dashboard/summary` | JWT |
