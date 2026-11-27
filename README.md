# Cafe Menu API

REST API katalog menu cafe dibuat dengan ExpressJS dan MongoDB.

**Nama:** Farrel Akhdaan Kentaro
**NIM:** 2610511166

## Fitur
- CRUD menu cafe
- Pencarian dan filter lewat query parameter
- Validasi data dan error handling

## Teknologi
Node.js, ExpressJS, MongoDB, Mongoose, dotenv, nodemon

## Instalasi
1. Clone repository
   ```
   git clone https://github.com/farrelakhdaan/backend-final-project-cafe-menu.git
   cd backend-final-project-cafe-menu
   ```
2. Install package
   ```
   npm install
   ```
3. Bikin file `.env` (lihat bagian Environment Variable)
4. Pastikan MongoDB lokal sudah jalan (bisa dicek lewat MongoDB Compass)
5. Isi data awal
   ```
   npm run seed
   ```

## Environment Variable
Salin `.env.example` jadi `.env`, lalu isi:

| Variable | Contoh |
|---|---|
| PORT | 3000 |
| MONGO_URI | mongodb://127.0.0.1:27017/cafe_menu |

## Menjalankan Server
```
npm run dev     # mode development (nodemon)
npm start       # mode biasa
```
Server jalan di `http://localhost:3000`.

## Daftar Endpoint
| Method | Endpoint | Keterangan |
|---|---|---|
| GET | /menus | Ambil semua menu |
| GET | /menus?search=latte | Cari menu berdasarkan nama |
| GET | /menus?category=coffee | Filter berdasarkan kategori |
| GET | /menus?minPrice=15000&maxPrice=25000 | Filter rentang harga |
| GET | /menus/:id | Ambil satu menu |
| POST | /menus | Tambah menu |
| PUT | /menus/:id | Ubah menu |
| DELETE | /menus/:id | Hapus menu |

Kategori yang valid: `coffee`, `non-coffee`, `tea`, `food`, `snack`.

### Contoh body POST/PUT
```json
{
  "name": "Es Kopi Susu",
  "description": "Kopi susu gula aren",
  "category": "coffee",
  "price": 22000
}
```

## Struktur Folder
```
src/
├── config/        koneksi database
├── controllers/   logika tiap endpoint
├── data/          data awal menu
├── models/        schema Mongoose
├── routes/        definisi route
└── seeds/         script isi data awal
postman/           collection Postman
docs/              file presentasi (PDF)
```

## Pengujian
Import file `postman/cafe-menu-api.postman_collection.json` ke Postman.

## Video Presentasi
https://youtu.be/UrZcacC0aEY?si=OLPVcyqKMzzivw4k