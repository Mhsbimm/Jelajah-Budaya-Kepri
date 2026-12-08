# Jelajah Budaya Kepri

Website statis 4 halaman (HTML + Tailwind CSS v4 + JavaScript) dari desain Figma.

## Struktur
```
index.html      Beranda        budaya.html   Rumah adat & tari
kuliner.html    Makanan/minuman   tentang.html  Visi & misi
css/tailwind.css (hasil build)  css/style.css (gaya tambahan)  src/input.css (tema Tailwind)
js/data.js (konten)  js/layout.js (navbar, footer, cari, login)  js/catalog.js (filter kartu)
assets/img/     gambar (lihat README di dalamnya)
```

## Menjalankan
1. Isi gambar (pilih satu): `node download-assets.mjs` (semua OS), `powershell -ExecutionPolicy Bypass -File .\download-assets.ps1` (Windows), atau `bash download-assets.sh`. Gagal? Ekspor manual, lihat `assets/img/README.md`.
2. Buka `index.html`, atau `npx serve .`.
3. Ubah tampilan lalu `npm install && npm run build` (atau `npm run watch`).

## Interaksi (mengikuti alur prototype)
- Navbar: Beranda / Budaya / Kuliner / Tentang kami, dengan garis penanda halaman aktif.
- "Mulai Jelajah" membuka Budaya; kartu Kategori Utama membuka halaman + filter sesuai (Rumah Adat, Tari, Makanan).
- Chip Semua / Rumah adat / Tari tradisional / Makanan / Minuman memfilter; kategori milik halaman lain berpindah halaman otomatis.
- Ikon cari: pencarian semua konten. Tombol Login: modal login demo (tanpa server).
- Ikon sosial di footer membuka YouTube, Instagram, TikTok, Facebook.

## Deploy ke Vercel
Situs ini statis dan tidak butuh build command. Pilih salah satu:
- CLI: `npm i -g vercel`, lalu `vercel --prod` di folder ini.
- Dashboard: unggah ke GitHub, Add New Project, Framework Preset: Other.
