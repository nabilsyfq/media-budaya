# LokaNusa — Media Pengenalan Budaya & Wisata Daerah

Website multimedia interaktif untuk memperkenalkan kekayaan budaya, arsitektur adat, wisata alam, dan instrumen musik tradisional Nusantara dari Sabang hingga Merauke.

## Fitur Utama
- **Peta Interaktif Nusantara**: Klik wilayah pada peta SVG (Sumatera, Jawa, Bali & Nusa Tenggara, Kalimantan, Sulawesi, Papua & Maluku) untuk melihat profil budaya, rumah adat, tarian, dan kuliner khas.
- **Galeri Destinasi, Filter & Lightbox**: Saring destinasi berdasarkan kategori (*Wisata Alam*, *Sejarah & Candi*, *Adat & Tradisi*) dan wilayah pulau, cari kata kunci, simpan ke daftar Favorit, dan perbesar foto dengan Lightbox layar penuh.
- **Studio Musik Tradisional & Narasi Suara**: Sintesis bunyi 6 instrumen Nusantara (*Angklung, Gamelan, Rindik, Sasando, Sape', Tifa*) berbasis **Web Audio API** dengan visualisator frekuensi real-time serta narasi suara **Web Speech API**.
- **Kuis Interaktif Warisan Nusantara**: Uji wawasan budaya dengan umpan balik dan skor langsung.

## Cara Menjalankan

### 1. Menggunakan `npm run dev` (Rekomendasi)
Tidak perlu `npm install` karena server lokal menggunakan modul bawaan Node.js:
```bash
npm run dev
```
Lalu buka `http://localhost:3000` di browser Anda.

### 2. Membuka Langsung di Browser
Buka file `index.html` langsung di Chrome/Edge/Firefox.

## Struktur Proyek
```text
media-budaya/
├── index.html          # Halaman utama website
├── styles.css          # Gaya visual editorial Nusantara
├── server.js           # Server statis lokal (zero-dependency)
├── package.json        # Konfigurasi skrip npm run dev / npm start
├── js/
│   ├── data.js         # Data wilayah, destinasi, warisan & kuis
│   ├── audio.js        # Web Audio API synthesizer & Speech Synthesis
│   └── app.js          # Logika interaktif peta, filter, modal & kuis
└── assets/
    └── images/         # Aset gambar destinasi budaya Nusantara
```
