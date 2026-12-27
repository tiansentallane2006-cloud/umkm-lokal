# NiagaLokal — Katalog & Inventaris Produk UMKM

Proyek aplikasi web fullstack perkuliahan untuk mengelola **katalog dan inventaris produk toko UMKM** (dibangun bertahap mulai Bab 2 HTML & Minggu 3 CSS hingga pekan ke-14).

## Daftar Halaman

1. **`index.html`** — Halaman utama & daftar inventaris produk (ringkasan statistik, form filter/pencarian, tabel inventaris lengkap dengan `caption`, `thead`, `tbody`, `tfoot`, serta etalase kartu produk unggulan).
2. **`tambah-produk.html`** — Formulir tambah/edit produk lengkap dengan `<fieldset>`, `<legend>`, `<label for="">`, validasi HTML5 dasar, upload foto, serta panel panduan SKU.
3. **`detail-produk.html`** — Halaman detail produk (`Kopi Arabika Gayo 250g`) dengan `<figure>`, `<dl>` ringkasan cepat, tabel spesifikasi, info pemasok, tabel riwayat mutasi stok, dan produk lainnya.
4. **`kategori.html`** — Halaman kategori produk & mitra pemasok beserta form tambah kategori baru.

## Struktur Folder

```text
katalog-inventaris-umkm/
├── index.html
├── tambah-produk.html
├── detail-produk.html
├── kategori.html
├── css/
│   └── style.css
├── assets/
│   └── img/
│       ├── logo-niagalokal.svg
│       ├── kopi-gayo.svg
│       ├── keripik-tempe.svg
│       ├── madu-hutan.svg
│       ├── batik-tulis.svg
│       ├── sambal-bawang.svg
│       └── tas-anyaman.svg
├── docs/
│   └── screenshots/
│       └── README.md
├── .gitignore
└── README.md
```

## Checklist Tugas Bab 2 (HTML) & Minggu 3 (CSS)

- [x] Studi kasus konsisten: Katalog & Inventaris Produk Toko (UMKM).
- [x] Minimal 3 halaman HTML (tersedia **4 halaman** saling terhubung).
- [x] Elemen HTML dasar lengkap: heading berjenjang, paragraf, hyperlink, tabel data tabular, gambar (`<img>`), dan form (`input`, `label`, `select`, `textarea`, `button`, `fieldset`, `legend`).
- [x] Semantic HTML5: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<figure>`, `<figcaption>`, `<footer>`, `<time>`.
- [x] Aksesibilitas dasar: `lang="id"`, *skip link*, atribut `alt` deskriptif pada setiap `<img>`, `<label for>` terhubung dengan `id` setiap input, `aria-current="page"`, `scope="col"` / `scope="row"`, kontras warna WCAG AA, dan indikator `:focus-visible`.
- [x] Styling CSS eksternal terpisah (`css/style.css`) dengan Custom Properties, CSS Grid, Flexbox, dan responsive media queries.

## Screenshot Halaman

Letakkan tangkapan layar setiap halaman di folder `docs/screenshots/`, lalu tampilkan di bagian ini:

- `docs/screenshots/01-daftar-produk.png`
- `docs/screenshots/02-tambah-produk.png`
- `docs/screenshots/03-detail-produk.png`
- `docs/screenshots/04-kategori.png`

> **Tips untuk pengumpulan Bab 2 (jika dosen meminta SS tanpa CSS):** cukup beri komentar sementara pada baris `<link rel="stylesheet" href="css/style.css">` di tiap file HTML untuk mengambil screenshot versi HTML murni, lalu buka komentarnya lagi untuk Minggu 3 (CSS).

## Cara Menjalankan Secara Lokal

Buka file `index.html` langsung di browser (Chrome/Edge/Firefox) atau jalankan server lokal sederhana:

```bash
python -m http.server 8000
```

Lalu kunjungi `http://localhost:8000` di browser.

## Rencana Pengembangan Selanjutnya

- **Minggu 4**: Migrasi/eksplorasi styling menggunakan Bootstrap / Tailwind CSS.
- **Pekan Berikutnya**: Interaktivitas JavaScript, REST API / Backend, Database, dan fitur CRUD penuh.
