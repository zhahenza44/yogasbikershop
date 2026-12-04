# Yogas Bikershop

Situs resmi Yogas Bikershop untuk aksesoris motor harian, touring, dan adventure. Situs statis dengan katalog 29 produk, dua bahasa (Indonesia dan Inggris), serta panel admin berbasis Decap CMS supaya konten bisa diubah tanpa menyentuh kode.

## Isi situs

- Hero, katalog produk, keunggulan, kontak, dan footer.
- Filter kategori: lampu, pannier, dan aksesoris.
- Slider foto pada setiap produk.
- Tombol WhatsApp, Shopee, dan Tokopedia.
- Teks Indonesia dan Inggris. Pilihan bahasa disimpan di `localStorage` dengan kunci `yogasbikershop-lang`; kunjungan pertama memakai bahasa browser.
- Konten produk dan pengaturan situs dimuat dari `content/`. Kalau berkas gagal dimuat, halaman tetap memakai konten HTML bawaan.

## Teknologi

- HTML, CSS, dan JavaScript tanpa framework.
- Decap CMS 3.18.0 dengan backend Git Gateway dan Netlify Identity untuk panel admin.
- Cloudflare Pages untuk situs utama.
- Netlify untuk panel admin.
- GitHub Actions untuk deploy otomatis dari branch `main`.

## Struktur

```text
.
├── index.html
├── css/styles.css
├── js/main.js
├── content/
│   ├── site.json          # brand, tautan, teks hero
│   └── products.json      # 29 produk
├── admin/
│   ├── index.html         # pemuat Decap CMS
│   └── config.yml         # formulir admin
├── assets/                # foto produk, logo, unggahan CMS
├── scripts/
│   ├── build-site.js      # menghasilkan dist/
│   └── build-admin.js     # menghasilkan admin-dist/
├── netlify.toml
├── _redirects
├── robots.txt
├── sitemap.xml
└── .github/workflows/
```

## Menjalankan lokal

Situs memuat `content/*.json` lewat `fetch`, jadi jalankan server statis, bukan membuka `index.html` langsung.

```bash
python3 -m http.server 8080 --directory dist
# buka http://localhost:8080
```

Untuk pengembangan, jalankan build lalu server:

```bash
npm run build
python3 -m http.server 8080 --directory dist
```

Panel admin lokal:

```bash
npm run build:admin
python3 -m http.server 8080 --directory admin-dist
# buka http://localhost:8080/admin/
```

Login admin butuh Netlify Identity, jadi panel hanya bisa dipakai penuh setelah situs admin terhubung ke Netlify.

## Mengubah konten lewat admin

1. Buka `https://<situs-admin>/admin/` lalu login dengan akun yang diundang.
2. Pilih `Produk` untuk menambah, mengubah, mengurutkan, menyembunyikan, atau menghapus produk.
3. Pilih `Pengaturan situs` untuk mengubah brand, tautan marketplace, nomor WhatsApp, dan teks hero.
4. Klik `Publish`. Perubahan masuk ke repo sebagai commit dan memicu deploy ulang.

Catatan untuk produk:

- `ID produk` harus unik dan sebaiknya tidak diubah setelah dipakai. ID lama dipakai untuk mencocokkan kartu dan pesan WhatsApp.
- `Harga tunggal` dipakai kalau produk hanya punya satu harga. Untuk beberapa ukuran, isi `Daftar harga` dan kosongkan `Harga tunggal`.
- Foto baru diunggah ke `assets/uploads/`. Foto lama yang sudah ada tetap dirujuk lewat path aslinya.
- `Urutan tampil` memakai angka; angka kecil tampil lebih dulu.
- `Tampilkan di halaman` bisa dimatikan untuk menyembunyikan produk tanpa menghapusnya.

## Build

```bash
npm run build        # dist/ untuk Cloudflare Pages
npm run build:admin  # admin-dist/ untuk Netlify
```

`npm run build` menyalin `index.html`, `assets/`, `css/`, `js/`, `content/`, `robots.txt`, `sitemap.xml`, dan `_redirects` ke `dist/`. Folder besar seperti `GOLDRUNWAY/`, PDF katalog, dan arsip ZIP tidak ikut.

`npm run build:admin` menyalin panel admin dan membuat halaman pengalihan token undangan. Alamat admin diatur lewat variabel `ADMIN_URL`:

```bash
ADMIN_URL=https://admin.yogasbikershop.com npm run build:admin
```

## Deploy

### Cloudflare Pages

1. Buat project Pages `yogasbikershop` dengan build command `npm run build` dan output `dist`.
2. Tambahkan secret repo `CLOUDFLARE_API_TOKEN` dan `CLOUDFLARE_ACCOUNT_ID`.
3. Push ke `main`. Workflow `deploy-pages.yml` membangun dan mengunggah `dist`.
4. Hubungkan domain `yogasbikershop.com` dan `www.yogasbikershop.com` di project Pages. Nameserver domain harus memakai Cloudflare agar domain aktif.

### Netlify untuk admin

1. Buat situs Netlify dari repo yang sama. `netlify.toml` sudah mengatur build `npm run build:admin` dan publish `admin-dist`.
2. Aktifkan Identity dan Git Gateway. Git Gateway butuh token GitHub yang punya akses tulis ke repo.
3. Undang email admin lewat Identity.
4. Tambahkan secret repo `NETLIFY_AUTH_TOKEN` dan `NETLIFY_SITE_ID` agar workflow `deploy-admin.yml` bisa deploy.
5. Pasang domain admin, misalnya `admin.yogasbikershop.com`, lalu set `ADMIN_URL` saat build.

## Pemeriksaan aset

```bash
python3 tests/check_assets.py
```

Skrip ini memeriksa setiap gambar lokal yang dipakai `index.html` dan memastikan berkasnya ada.

## Sumber konten

Harga, spesifikasi, dan foto produk berasal dari katalog serta price list Gold Runway dan Omegamoto yang diberikan klien. Jangan mengubah angka atau klaim produk tanpa sumber baru. Foto hero memakai gambar Pexels.
