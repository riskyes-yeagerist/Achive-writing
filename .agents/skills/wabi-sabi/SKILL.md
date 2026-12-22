---
name: wabi-sabi
description: Panduan desain editorial "Wabi-Sabi × Vintage Scrapbook Journal" untuk website arsip "Perjalanan Menawar Racun" (Astro + Pages CMS). Gunakan skill ini saat membuat, mengedit, atau memperbaiki tampilan UI/UX, tipografi, lapisan background kolase jurnal, animasi, layout halaman, atau schema konten proyek ini.
---

# Perjalanan Menawar Racun — Wabi-Sabi × Vintage Scrapbook Journal

## 1. Identitas Situs
- **Nama Situs:** `Perjalanan Menawar Racun` (dapat diubah via `src/content/settings/site.md` / Pages CMS menu *Pengaturan Situs*).
- **Header Kiri:** Nama reguler diikuti aksen italic (`<em>Racun</em>`, warna `#4F6354`), satu baris di desktop dan membungkus rapi di mobile.
- **Header Kanan:** Menu ringkas `ARSIP`, `GALERI`, `TENTANG`.

## 2. Prinsip Desain (Anti-Template AI)
- **Ma (Ruang Kosong Lega):** Berikan whitespace yang luas di sekitar judul, bait puisi, dan foto. Hindari menumpuk elemen dalam kotak-kotak padat.
- **Kesederhanaan Organik × Scrapbook Halus:** Tidak ada drop shadow tebal, gradasi mencolok, warna neon, atau kartu warna-warni. Gunakan kontras ruang, tipografi, garis tipis (`1px solid #DDDAD0`), serta elemen kolase jurnal vintage yang tenang (sobekan kertas kraft, washi tape tipis, dan bingkai foto tempel analog).
- **Nuansa:** Tenang, hening, analog, bertema hujan, bunga kering, dedaunan, dan buku harian lama.

## 3. Design Tokens
Gunakan variabel warna ini secara konsisten:
- Background utama: `#F3F1EA` (Mist Parchment)
- Surface / area baca: `#FAF9F5` (Warm Linen)
- Teks utama: `#2B302C` (Wet Slate)
- Teks sekunder / metadata: `#6C736B` (Moss Grey)
- Aksen link / hover: `#4F6354` (Rainy Sage)
- Aksen halus (tag / bunga kering): `#A87C7C` (Dried Rose)
- Aksen kraft / sepia scrapbook (tipis): `#B89F82` dan `#8C735B`
- Hairline border: `#DDDAD0`

Tipografi (Google Fonts):
- **Judul & isi puisi/tulisan:** `Cormorant Garamond`, gunakan *italic* untuk aksen puitis.
- **Metadata (tanggal, lokasi, cuaca, tag, navigasi):** `IBM Plex Mono`, ukuran kecil (`11px–12px`), `text-transform: uppercase`, `letter-spacing: 0.08em`.

## 4. Aturan Kolase Hero & Background Jurnal
- **Slot Foto Background Asli (`/images/bg-journal.jpg`):**
  - Tampil 100% murni (`opacity: 1` default, `position: fixed; inset: 0; z-index: 0; background-size: cover; background-position: center bottom; filter: none;`), tanpa CSS `filter`, `mix-blend-mode`, veil Mist Parchment, maupun tekstur *paper grain* di atasnya.
  - Fallback `#F3F1EA` diletakkan hanya di `html`; `body` dan `.site-shell` (`z-index: 1`) wajib `background: transparent` dan jangan gunakan `z-index: -1`.
  - Nilai `bgOpacity` dapat diatur dari CMS (`1` default, `0.35`, `0.25`, `0.18`, `0.12`, `0.08`, `0`).
- **Komponen Hero Kolase (`HeroCollage.astro`):**
  - Bingkai analog krem tipis (`#FAF9F5`, `1px solid #DDDAD0`, sudut `0–2px`), miring ringan `-2deg` (tegak menjadi `rotate(0deg)` saat hover `600ms ease-out`), dengan lapisan kertas kraft menyembul di belakang, *washi tape* tipis di atasnya, dan caption monospace kecil di bawah foto.
  - Mengarah ke `/images/hero-collage.jpg` (atau gambar pilihan dari CMS) dengan warna asli tanpa filter sepia, serta *fallback* kertas film tenang jika file belum tersedia—jangan gunakan SVG daun kaku.
  - Posisi foto hero (`right` / `left` / `hidden`) dan opsi `enableWashiTape` dikendalikan dari *Pengaturan Situs*.
- **Keterbacaan & Tekstur:**
  - *Paper grain* SVG noise (`opacity: 0.035`, `pointer-events: none`) dibatasi hanya di dalam kotak `.reading-sheet`, jangan menutupi foto background.
  - Jaga keterbacaan di atas foto: header memakai frosted tipis (`rgba(255, 255, 255, 0.65)`, `backdrop-filter: blur(4px)`), `.reading-sheet` solid Warm Linen (`#FAF9F5`), sedangkan `.journal-intro`, `.archive-panel`, `.gallery-panel`, `.back-link-pill`, `.entry-pagination`, dan `.site-footer` memakai alas Warm Linen semi-transparan (`rgba(250, 249, 245, 0.86–0.92)`).
  - Wajib `overflow-x: hidden` pada `html`/`body` dan susun kolom hero secara vertikal di layar mobile agar tidak memotong teks.

## 5. Aturan Layout & Baca
- **Puisi & Tulisan:** Kolom baca fokus (`max-width: 60–65ch`, `line-height: 1.85–1.9` untuk puisi) di atas Warm Linen (`#FAF9F5`) berborder `1px solid #DDDAD0`, dan **wajib mempertahankan baris baru (*line breaks*)** pada bait puisi.
- **Foto Perjalanan:** Sudut tajam (`border-radius: 0–2px`), tanpa shadow tebal. Mendukung pilihan layout `masonry` (asimetris), `2`, atau `3` kolom dari *Pengaturan Situs*, serta lightbox minimalis (caption, tanggal, lokasi).
- **Animasi:** Sangat pelan dan tenang (`500ms–900ms`, `cubic-bezier(0.22, 1, 0.36, 1)`), hormati `prefers-reduced-motion`.

## 6. Aturan Teknis Astro & Pages CMS
- Prioritaskan HTML semantik dan CSS ringan; gunakan JS klien seminimal mungkin (hanya filter kategori & lightbox).
- Simpan konten dalam Astro Content Collections (`src/content.config.ts`):
  - `src/content/settings/site.md` (single file pengaturan situs, teks halaman utama & Tentang, serta opsi layout)
  - `src/content/entries/` (Markdown `.md`: `title`, `date`, `category`, `location`, `weather`, `coverImage`, `excerpt`)
  - `src/content/gallery/` (data foto perjalanan: `title`, `image`, `date`, `location`, `caption`)
- Simpan aset gambar di `public/images/` agar kompatibel dengan `.pages.yml`.
- **Sinkronisasi CMS:** Setiap kali menambah, menghapus, atau mengubah field di `src/content.config.ts`, wajib perbarui `.pages.yml` agar upload lewat Pages CMS tidak error.
