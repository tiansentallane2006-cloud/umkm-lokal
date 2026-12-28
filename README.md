# NiagaLokal — Katalog & Inventaris Produk UMKM

Proyek aplikasi web fullstack perkuliahan untuk mengelola **katalog dan inventaris produk toko UMKM** (dibangun bertahap mulai **Bab 2 — HTML**, **Bab 3 — CSS Native**, **Bab React Dasar (Frontend Skeleton)**, hingga pekan ke-14).

- **Repository GitHub:** https://github.com/tiansentallane2006-cloud/umkm-lokal
- **Studi Kasus:** Aplikasi Katalog & Inventaris Produk Toko UMKM (NiagaLokal)
- **Stack Frontend Saat Ini:** React 19 + Vite 6 + Tailwind CSS v4 + React Router (`HashRouter`) + Lucide Icons

## Identitas Mahasiswa

- **Nama:** `[Isi Nama Lengkap]`
- **NIM:** `[Isi NIM]`
- **Kelas / Mata Kuliah:** `[Isi Kelas / Pemrograman Web / Fullstack]`
- **Dosen Pengampu:** `[Isi Nama Dosen]`

## Tugas Bab React Dasar — Frontend Skeleton (`frontend/`)

Pada tahap ini, kerangka tampilan frontend dibangun ulang secara modular menggunakan **React** dan **Tailwind CSS** (tanpa koneksi backend/database; data disimpan sementara pada state React menggunakan *Context API*). Seluruh berkas statis Bab 2 & Bab 3 di *root* tetap dipertahankan sebagai arsip tahapan sebelumnya.

### Halaman & Fitur Utama

1. **Dashboard (`/` — `DashboardPage.jsx`)**
   - Layout grid responsif Tailwind: 4 kartu KPI (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`), panel 2 kolom prioritas restok & distribusi stok per kategori (`lg:grid-cols-3`), serta etalase kartu produk unggulan (`sm:grid-cols-2 lg:grid-cols-3`).
2. **Daftar Produk & Stok (`/produk` — `ProductListPage.jsx`)**
   - Tabel data inventaris responsif (`overflow-x-auto`) dengan `caption`, `thead`, `tbody`, dan `tfoot` dinamis.
   - Pencarian berdasarkan nama/SKU/pemasok, filter kategori & status stok, serta tombol beralih tampilan **Tabel / Kartu**.
3. **Formulir Tambah / Edit Produk (`/tambah-produk` & `/edit-produk/:sku` — `ProductFormPage.jsx`)**
   - Layout 2 kolom (formulir utama + panel panduan SKU).
   - Validasi sisi klien pada kolom wajib & pola SKU (`AAA-000`), radio/checkbox bergaya custom, serta pratinjau unggah foto langsung di browser.
4. **Detail Produk (`/produk/:sku` — `ProductDetailPage.jsx`)**
   - Ringkasan harga & margin kotor, tabel spesifikasi produk, catatan gudang/pemasok, tabel riwayat mutasi stok, dan produk terkait.
5. **Kategori & Pemasok (`/kategori` — `CategoryPage.jsx`)**
   - Tabel kategori aktif dan formulir mini untuk menambah kategori baru ke state aplikasi.
6. **Navigasi Responsif (`Navbar.jsx` & `Footer.jsx`)**
   - Navigasi horizontal lengkap di layar **desktop (`≥ 768px`)** dengan indikator halaman aktif.
   - Tombol hamburger yang membuka menu navigasi vertikal di layar **mobile (`< 768px`)**.

### Alasan Pemilihan Tailwind CSS

Proyek **NiagaLokal — Katalog & Inventaris Produk UMKM** memilih **Tailwind CSS** (bukan Bootstrap) dengan beberapa pertimbangan yang terkait langsung dengan karakteristik aplikasi:

1. **Konsistensi Identitas Visual UMKM:** NiagaLokal sudah memiliki sistem desain hangat khas toko lokal dari Bab 3 (latar krem `#f7f4ee`, hijau tua `#1f4e3d`, aksen terakota `#b85d2b`, serta warna status stok). Dengan Tailwind v4 (`@theme`), seluruh token warna dan tipografi dapat langsung dipetakan tanpa perlu menimpa gaya bawaan framework seperti pada Bootstrap.
2. **Fleksibilitas Layout Dashboard, Tabel, & Katalog:** Aplikasi inventaris memiliki variasi tata letak yang berbeda di tiap halaman (grid 4 KPI, panel 2:1, tabel data padat, kartu etalase, dan formulir multi-bagian). Utilitas `grid`, `flex`, serta *breakpoint* responsif (`sm:`, `md:`, `lg:`) memudahkan penyesuaian tampilan desktop dan mobile secara presisi langsung di dalam komponen React.
3. **Modular & Mudah Dikembangkan hingga Pekan ke-14:** Setiap komponen UI (`Badge`, `Navbar`, kartu KPI, baris tabel) menyimpan gaya visualnya sendiri sehingga mudah dipelihara saat fitur CRUD, autentikasi, dan integrasi API ditambahkan.
4. **Ukuran Bundle Produksi Ringkas:** Tailwind hanya menyertakan kelas CSS yang benar-benar dipakai pada hasil build produksi (`vite build`), sehingga performa muat halaman tetap ringan bagi pelaku UMKM yang mengakses dari perangkat seluler.

### Checklist Tugas Bab React Dasar

- [x] Studi kasus konsisten: **NiagaLokal — Katalog & Inventaris Produk UMKM**.
- [x] 1 halaman utama / **dashboard** dengan layout grid responsif Tailwind CSS.
- [x] 1 halaman **tabel / daftar data** produk (beserta fitur cari, filter, dan toggle Tabel/Kartu) + tabel kategori.
- [x] 1 halaman **formulir** tambah/edit produk dengan validasi sisi klien (tanpa backend/database).
- [x] **Navigasi responsif** (navbar horizontal di desktop, menu hamburger vertikal di mobile).
- [x] Diuji pada 2 ukuran layar: **desktop (`1280px`)** dan **mobile (`390px`)**, bebas *horizontal overflow* dan seluruh gambar termuat.
- [x] Alasan pemilihan **Tailwind CSS** dituliskan pada README ini.
- [x] Screenshot seluruh halaman & menu mobile disimpan di `docs/screenshots/react/`.
- [x] Dilanjutkan pada repository GitHub yang sama tanpa menghapus histori/arsip Bab 2 dan Bab 3.

## Screenshot Tugas Bab React Dasar (Desktop vs Mobile)

### 1. Dashboard (`#/`)

| Desktop (1280px) | Mobile (390px) |
| :---: | :---: |
| ![Dashboard desktop](docs/screenshots/react/desktop/01-dashboard-desktop.png) | ![Dashboard mobile](docs/screenshots/react/mobile/01-dashboard-mobile.png) |

### 2. Daftar Produk & Stok (`#/produk`)

| Desktop (1280px) | Mobile (390px) |
| :---: | :---: |
| ![Daftar produk React desktop](docs/screenshots/react/desktop/02-daftar-produk-desktop.png) | ![Daftar produk React mobile](docs/screenshots/react/mobile/02-daftar-produk-mobile.png) |

### 3. Formulir Tambah Produk (`#/tambah-produk`)

| Desktop (1280px) | Mobile (390px) |
| :---: | :---: |
| ![Tambah produk React desktop](docs/screenshots/react/desktop/03-tambah-produk-desktop.png) | ![Tambah produk React mobile](docs/screenshots/react/mobile/03-tambah-produk-mobile.png) |

### 4. Detail Produk (`#/produk/KOP-001`)

| Desktop (1280px) | Mobile (390px) |
| :---: | :---: |
| ![Detail produk React desktop](docs/screenshots/react/desktop/04-detail-produk-desktop.png) | ![Detail produk React mobile](docs/screenshots/react/mobile/04-detail-produk-mobile.png) |

### 5. Kategori & Pemasok (`#/kategori`)

| Desktop (1280px) | Mobile (390px) |
| :---: | :---: |
| ![Kategori React desktop](docs/screenshots/react/desktop/05-kategori-desktop.png) | ![Kategori React mobile](docs/screenshots/react/mobile/05-kategori-mobile.png) |

### 6. Navigasi Mobile Terbuka (`390px`)

| Menu Hamburger Mobile |
| :---: |
| ![Menu navigasi mobile terbuka](docs/screenshots/react/mobile/06-menu-mobile-terbuka.png) |

## Cara Menjalankan Aplikasi React Secara Lokal

Pastikan Node.js LTS sudah terpasang, lalu jalankan:

```bash
cd frontend
npm install
npm run dev
```

Untuk membuat hasil build produksi:

```bash
npm run build
npm run preview
```

## Struktur Folder Proyek

```text
umkm-lokal/
├── frontend/                              # Bab React Dasar (React + Vite + Tailwind CSS)
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── public/assets/img/                 # Aset logo & ilustrasi produk SVG
│   └── src/
│       ├── components/                    # Navbar, Footer, Layout, Badge
│       ├── context/                       # InventoryContext (state sementara)
│       ├── data/                          # Data dummy produk & kategori
│       ├── pages/                         # Dashboard, Daftar Produk, Form, Detail, Kategori
│       ├── utils/                         # Formatter Rupiah, tanggal, & status stok
│       ├── App.jsx
│       ├── index.css                      # Konfigurasi tema Tailwind CSS v4
│       └── main.jsx
├── index.html                             # Arsip Bab 2 & 3 (HTML/CSS statis)
├── tambah-produk.html
├── detail-produk.html
├── kategori.html
├── css/style.css
├── assets/img/
├── docs/screenshots/
│   ├── react/
│   │   ├── desktop/                       # Screenshot React — Desktop (1280px)
│   │   └── mobile/                        # Screenshot React — Mobile (390px)
│   ├── desktop/                           # Arsip Bab 3 — Desktop (1280px)
│   ├── mobile/                            # Arsip Bab 3 — Mobile (390px)
│   ├── 01-daftar-produk.png ...           # Arsip Bab 2 (HTML murni)
│   └── README.md
└── README.md
```

---

## Arsip Screenshot Tugas Bab 3 — CSS Native (Desktop vs Mobile)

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

## Rencana Pengembangan Selanjutnya

- Integrasi state persisten / REST API Backend (Node.js / Express) dan Database.
- Autentikasi admin toko & fitur CRUD produk penuh ke server.
- Laporan stok opname dan ekspor data inventaris.
