# NiagaLokal — Katalog & Inventaris Produk UMKM

Proyek aplikasi web fullstack perkuliahan untuk mengelola **katalog dan inventaris produk toko UMKM** (dibangun bertahap mulai **Bab 2 — HTML**, **Bab 3 — CSS Native**, hingga pekan ke-14).

- **Repository GitHub:** https://github.com/tiansentallane2006-cloud/umkm-lokal
- **Studi Kasus:** Aplikasi Katalog & Inventaris Produk Toko UMKM (NiagaLokal)

## Identitas Mahasiswa

- **Nama:** `[Isi Nama Lengkap]`
- **NIM:** `[Isi NIM]`
- **Kelas / Mata Kuliah:** `[Isi Kelas / Pemrograman Web / Fullstack]`
- **Dosen Pengampu:** `[Isi Nama Dosen]`

## Daftar Halaman (4 Halaman)

1. **`index.html`** — Halaman utama & daftar inventaris produk (ringkasan statistik, form filter/pencarian, tabel inventaris lengkap dengan `caption`, `thead`, `tbody`, `tfoot`, serta etalase kartu produk unggulan).
2. **`tambah-produk.html`** — Formulir tambah/edit produk lengkap dengan `<fieldset>`, `<legend>`, `<label for="">`, validasi HTML5 dasar, upload foto, input tanggal, serta panel panduan SKU.
3. **`detail-produk.html`** — Halaman detail produk (`Kopi Arabika Gayo 250g`) dengan `<figure>`, `<figcaption>`, `<dl>` ringkasan cepat, tabel spesifikasi, catatan gudang & pemasok, tabel riwayat mutasi stok, dan produk lainnya.
4. **`kategori.html`** — Halaman kategori produk & mitra pemasok beserta form tambah kategori baru.

## Struktur Folder

```text
umkm-lokal/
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
│       ├── 01-daftar-produk.png           # Arsip Bab 2 (HTML murni)
│       ├── 02-tambah-produk.png           # Arsip Bab 2 (HTML murni)
│       ├── 03-detail-produk.png           # Arsip Bab 2 (HTML murni)
│       ├── 04-kategori.png                # Arsip Bab 2 (HTML murni)
│       ├── desktop/                       # Bab 3 CSS — Desktop (1280px)
│       │   ├── 01-daftar-produk-desktop.png
│       │   ├── 02-tambah-produk-desktop.png
│       │   ├── 03-detail-produk-desktop.png
│       │   └── 04-kategori-desktop.png
│       ├── mobile/                        # Bab 3 CSS — Mobile (390px)
│       │   ├── 01-daftar-produk-mobile.png
│       │   ├── 02-tambah-produk-mobile.png
│       │   ├── 03-detail-produk-mobile.png
│       │   └── 04-kategori-mobile.png
│       └── README.md
├── .gitignore
└── README.md
```

## Checklist Tugas Bab 3 — CSS Native

- [x] Melanjutkan file HTML dari tugas Minggu 2 tanpa mengubah struktur semantik utama.
- [x] Menggunakan satu external stylesheet **`css/style.css`** (CSS native tanpa framework) yang terhubung ke seluruh 4 halaman.
- [x] **Font properties (`font-family`, `font-size`, `font-weight`)**: diterapkan eksplisit dan konsisten pada `body`, `p`, `h1`–`h3`, `label`, navigasi, serta kode SKU (`.mono` dengan `white-space: nowrap`).
- [x] **Styling list (`ul`/`ol`)**: menu navigasi header (`.site-nav ul`), navigasi footer (`.site-footer nav ul`), breadcrumb dengan pemisah `/` (`.breadcrumb ol`), dan daftar panduan SKU dengan marker aksen terakota (`.guide-list`).
- [x] **Alignment teks (`text-align`)**: rata kiri pada judul/label/isi/caption tabel, rata kanan pada kolom angka (`.num`), serta rata tengah pada keterangan gambar (`.detail-media figcaption`), navigasi mobile, dan footer mobile.
- [x] **Identitas visual & warna konsisten**: skema warna berbasis CSS Custom Properties (`:root`) — latar krem hangat `#f7f4ee`, permukaan putih `#ffffff`, hijau tua utama `#1f4e3d`, aksen terakota `#b85d2b`, serta warna semantik status stok (`Tersedia`, `Stok Menipis`, `Habis`).
- [x] **Penggunaan `<div>` dan `<span>`**: mengelompokkan komponen untuk styling khusus (`.header-inner`, `.hero-copy`, `.hero-actions`, `.form-group`, `.product-grid`, `.product-card-body`, `.detail-summary`, `.brand-text`, `.badge`, `.required-mark`, `.product-stock`, dll.).
- [x] **Responsive `@media` query**:
  - `@media (max-width: 960px)`: grid statistik dan katalog produk menjadi 2 kolom, layout 2 kolom (form/detail/kategori) menjadi 1 kolom.
  - `@media (max-width: 640px)`: navigasi utama (`.site-nav ul`) berubah dari **horizontal ke vertikal** (full-width dengan indikator aktif jelas), header menjadi non-sticky, seluruh grid/form menjadi 1 kolom, footer tersusun vertikal rata tengah, serta grid item menggunakan `min-width: 0` agar bebas horizontal overflow di layar `390px`.
- [x] Screenshot **desktop (`1280px`)** dan **mobile (`390px`)** disertakan pada `docs/screenshots/` dan ditampilkan di bawah.
- [x] Dilanjutkan pada repository GitHub yang sama dengan commit baru (tidak menimpa histori commit sebelumnya).

## Screenshot Tugas Bab 3 — CSS Native (Desktop vs Mobile)

### 1. Daftar Produk & Inventaris (`index.html`)

| Desktop (1280px) | Mobile (390px) |
| :---: | :---: |
| ![Daftar produk desktop](docs/screenshots/desktop/01-daftar-produk-desktop.png) | ![Daftar produk mobile](docs/screenshots/mobile/01-daftar-produk-mobile.png) |

### 2. Formulir Tambah / Edit Produk (`tambah-produk.html`)

| Desktop (1280px) | Mobile (390px) |
| :---: | :---: |
| ![Tambah produk desktop](docs/screenshots/desktop/02-tambah-produk-desktop.png) | ![Tambah produk mobile](docs/screenshots/mobile/02-tambah-produk-mobile.png) |

### 3. Detail Produk (`detail-produk.html`)

| Desktop (1280px) | Mobile (390px) |
| :---: | :---: |
| ![Detail produk desktop](docs/screenshots/desktop/03-detail-produk-desktop.png) | ![Detail produk mobile](docs/screenshots/mobile/03-detail-produk-mobile.png) |

### 4. Kategori & Pemasok (`kategori.html`)

| Desktop (1280px) | Mobile (390px) |
| :---: | :---: |
| ![Kategori desktop](docs/screenshots/desktop/04-kategori-desktop.png) | ![Kategori mobile](docs/screenshots/mobile/04-kategori-mobile.png) |

## Arsip Checklist Tugas Bab 2 (HTML Murni)

- [x] Studi kasus konsisten: Katalog & Inventaris Produk Toko (UMKM).
- [x] 4 halaman HTML semantik (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<figure>`, `<figcaption>`, `<footer>`, `<time>`).
- [x] Aksesibilitas dasar: `lang="id"`, *skip link*, `alt` deskriptif pada seluruh `<img>`, `<label for>` terhubung ke `id`, `aria-current="page"`, serta `scope="col"` / `scope="row"` pada tabel.
- [x] Screenshot HTML murni tanpa CSS tersimpan di `docs/screenshots/01-daftar-produk.png` s.d. `04-kategori.png`.

## Cara Menjalankan Secara Lokal

Buka file `index.html` langsung di browser (Chrome/Edge/Firefox) atau jalankan server lokal sederhana:

```bash
python -m http.server 8000
```

Lalu kunjungi `http://localhost:8000` di browser.

## Rencana Pengembangan Selanjutnya

- **Minggu 4**: Migrasi/eksplorasi styling menggunakan Bootstrap / Tailwind CSS.
- **Pekan Berikutnya**: Interaktivitas JavaScript, REST API / Backend, Database, dan fitur CRUD penuh.
