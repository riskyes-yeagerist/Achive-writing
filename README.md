# Perjalanan Menawar Racun — Wabi-Sabi Poetry Journal

Website arsip pribadi statis untuk puisi, tulisan/esai, dan foto perjalanan menggunakan **Astro** + **Tailwind CSS**, dirancang dengan estetika *Wabi-Sabi × Vintage Scrapbook Journal* yang tenang, lega (*ma*), bernuansa kertas tua, hujan, bunga kering, dan dedaunan.

---

## Struktur Proyek

```text
├── .pages.yml                  # Konfigurasi Pages CMS (edit tanpa coding)
├── public/
│   └── images/                 # Semua foto & gambar upload tersimpan di sini
│       ├── bg-journal.jpg      # (Opsional) Foto latar belakang jurnal utama
│       └── hero-collage.jpg    # (Opsional) Foto bingkai kolase halaman depan
├── src/
│   ├── content.config.ts       # Schema Astro Content Collections
│   ├── content/
│   │   ├── settings/site.md    # Pengaturan situs, teks halaman depan/Tentang & layout
│   │   ├── entries/            # File Markdown puisi, tulisan, & catatan perjalanan
│   │   └── gallery/            # Data foto galeri perjalanan
│   ├── components/             # Header & Footer minimalis
│   ├── layouts/                # Layout utama + lapisan kolase & paper grain
│   ├── pages/
│   │   ├── index.astro         # Daftar arsip + filter kategori tanpa reload
│   │   ├── arsip/[slug].astro  # Halaman baca detail & navigasi sebelum/sesudah
│   │   ├── galeri.astro        # Grid asimetris + lightbox layar penuh
│   │   └── tentang.astro       # Halaman tentang arsip
│   ├── styles/
│   │   └── global.css          # Design tokens Wabi-Sabi, kolase scrapbook & tipografi
│   └── utils/
│       └── format.ts           # Helper tanggal Indonesia & label kategori
└── astro.config.mjs
```

---

## Menambahkan / Mengganti Foto Background Jurnal

Tampilan sudah dilengkapi lapisan kertas tua & kolase dekoratif bawaan, namun kamu bisa menambahkan foto tekstur atau kolase pribadi sebagai latar belakang lembut:

1. Siapkan foto beresolusi cukup (misalnya foto buku harian, meja kayu, atau tekstur kertas vintage).
2. Simpan file tersebut dengan nama **`bg-journal.jpg`** di dalam folder **`public/images/`** (path lengkap: `public/images/bg-journal.jpg`).
3. Website akan otomatis menampilkannya dengan efek sepia lembut dan lapisan penjaga kontras Mist Parchment tanpa mengubah kode apa pun.

---

## Menjalankan Secara Lokal

1. Pastikan **Node.js** (disarankan v18+) sudah terpasang.
2. Install dependensi:
   ```bash
   npm install
   ```
3. Jalankan server pengembangan lokal:
   ```bash
   npm run dev
   ```
   Lalu buka URL lokal yang muncul di terminal (biasanya `http://localhost:4321`).
4. Untuk memeriksa hasil build statis produksi:
   ```bash
   npm run build
   npm run preview
   ```

---

## Deploy Gratis ke Cloudflare Pages

1. Push proyek ini ke repository **GitHub** milikmu (bisa *public* atau *private*).
2. Buka [Cloudflare Dashboard](https://dash.cloudflare.com/) → pilih **Workers & Pages** → **Create** → tab **Pages** → **Connect to Git**.
3. Pilih repository GitHub proyek ini.
4. Atur konfigurasi build berikut:
   - **Framework preset**: `Astro`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
5. Klik **Save and Deploy**. Setiap kali kamu menambah puisi atau foto lewat Pages CMS (yang otomatis melakukan commit ke GitHub), Cloudflare Pages akan membangun ulang dan menayangkan situs secara otomatis.

---

## Menulis & Upload Foto Tanpa Coding lewat Pages CMS

File `.pages.yml` di root proyek sudah disesuaikan dengan schema `src/content.config.ts`.

1. Buka [https://app.pagescms.org](https://app.pagescms.org) dan login menggunakan akun **GitHub**.
2. Pilih repository proyek ini.
3. Dari dashboard Pages CMS kamu bisa langsung:
   - Mengubah nama situs, paragraf intro, teks halaman Tentang, foto kolase hero, foto background, serta opsi tata letak (`galleryColumns`, `heroPhotoPosition`, `enableWashiTape`, `bgOpacity`) pada menu **Pengaturan Situs**.
   - Menulis **Puisi**, **Tulisan**, atau catatan **Perjalanan** baru pada menu **Arsip (Puisi, Tulisan & Perjalanan)**.
   - Mengunggah foto perjalanan dan mengisi tanggal, lokasi, serta catatan pada menu **Galeri Foto Perjalanan**.
   - Semua gambar yang diunggah otomatis masuk ke folder `public/images/` dan dirujuk sebagai `/images/...`.

> **Catatan:** Jika suatu saat kamu menambah atau mengubah field di `src/content.config.ts`, pastikan field yang sama juga diperbarui di `.pages.yml`.
