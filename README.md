# Portofolio Muhamad Ivan Fadilah

Website portofolio pribadi saya sebagai lulusan S2 Sistem Informasi Telkom University (Enterprise System Development). Dibangun dengan **HTML, CSS, dan JavaScript murni tanpa framework**, tanpa proses build, dan bisa langsung tayang di GitHub Pages.

**Demo:** https://muhamadivan1.github.io (aktif setelah langkah di [Panduan Git](docs/PANDUAN_GIT.md) selesai)

![Halaman depan tema gelap](docs/screenshots/beranda-gelap.png)

## Yang membedakan

Halaman depan tidak hanya berisi perkenalan. Ada **demo interaktif inti tesis saya**: dua payload tensimeter dengan struktur berbeda dikirim ke satu endpoint, dipilihkan adapter berdasarkan isinya, dipetakan ke satu skema kanonik, divalidasi, lalu diberi hash untuk mencegah data ganda. Pengunjung bisa mengubah angkanya (misalnya `sys` menjadi 400) dan melihat sendiri respons `422` beserta alasannya.

## Fitur

- **Demo adapter** yang meniru alur `POST /api/v1/ingest` pada proyek Flowbeat
- **Daftar proyek** dengan filter kategori dan jendela detail (masalah, solusi, peran, hasil, teknologi)
- **Dua bahasa** (Indonesia dan Inggris) untuk seluruh isi
- **Tema gelap dan terang**, mengikuti pengaturan perangkat dan bisa diganti manual
- **Command palette** ala editor kode. Tekan `Ctrl + K` atau `/` untuk melompat ke bagian atau proyek mana pun
- **Daftar repository terbaru** diambil langsung dari GitHub API, jadi selalu mengikuti isi akun GitHub
- **Responsif** sampai layar HP, ramah keyboard, dan menghormati pengaturan kurangi animasi
- **Satu sumber data.** Semua isi ada di `assets/js/data.js`, dan `npm test` memeriksa kelengkapannya

| Detail proyek | Command palette |
|---|---|
| ![Detail proyek](docs/screenshots/detail-proyek.png) | ![Command palette](docs/screenshots/command-palette.png) |

| Tema terang, bahasa Inggris | Tampilan HP |
|---|---|
| ![Tema terang](docs/screenshots/beranda-terang-en.png) | <img src="docs/screenshots/mobile.png" width="240" alt="Tampilan HP"> |

## Proyek yang ditampilkan

| Proyek | Ringkasan | Teknologi utama |
|---|---|---|
| Flowbeat | Model integrasi data berbasis API untuk Remote Patient Monitoring (tesis S2) | Laravel 11, REST API, MySQL, PHPUnit, k6 |
| Kasir Toko Mahyu | Aplikasi kasir offline-first untuk toko kelontong keluarga | JavaScript, IndexedDB, PWA |
| LifeTrack | Habit tracker dan financial tracker | Python, Flask, SQLite, pytest |
| Rekap Lamaran | Pelacak lamaran kerja dua bahasa | JavaScript, SheetJS |
| Accident Compensation Data Review | Rekonsiliasi dan analisis data publik santunan kecelakaan | SQL, pandas, Excel |
| Sistem Pesanan Penggilingan Padi | Prototipe pemesanan jasa giling padi | JavaScript |

## Cara menjalankan

Tidak perlu instalasi apa pun. Pilih salah satu cara.

**Cara 1, paling cepat.** Klik dua kali `index.html`.

**Cara 2, lewat server lokal (disarankan saat mengembangkan).**

```bash
git clone https://github.com/muhamadivan1/muhamadivan1.github.io.git
cd muhamadivan1.github.io
python -m http.server 8000
```

Lalu buka http://localhost:8000 di browser.

**Cara 3, VS Code.** Pasang ekstensi *Live Server*, klik kanan `index.html`, pilih *Open with Live Server*.

Panduan lengkap ada di [docs/PANDUAN_MENJALANKAN.md](docs/PANDUAN_MENJALANKAN.md).

## Menjalankan test

Butuh Node.js versi 18 atau lebih baru. Tidak ada dependensi yang perlu dipasang.

```bash
npm test
```

Ada 13 test yang memeriksa kelengkapan data, kelengkapan teks dua bahasa, dan logika demo adapter.

## Mengubah isi

Semua isi ada di satu file, yaitu `assets/js/data.js`.

1. Ubah atau tambah isi di `assets/js/data.js`. Teks ditulis dalam dua bahasa: `{ id: "...", en: "..." }`.
2. Jalankan `npm test`.
3. Commit dan push. GitHub Pages memperbarui website dalam satu sampai dua menit.

Contoh menambah link repository sebuah proyek:

```js
repo: "https://github.com/muhamadivan1/lifetrack",
```

## Struktur folder

```
.
├── index.html                 Kerangka halaman (wadah kosong)
├── assets/
│   ├── css/style.css          Seluruh tampilan, tema gelap dan terang
│   ├── js/
│   │   ├── data.js            Isi portofolio (satu-satunya sumber data)
│   │   ├── i18n.js            Teks antarmuka dua bahasa
│   │   ├── adapter-demo.js    Logika demo adapter (tanpa DOM, bisa diuji)
│   │   └── app.js             Menggambar halaman dan menangani interaksi
│   └── img/favicon.svg
├── tests/run-tests.mjs        Test otomatis
├── docs/
│   ├── PRD.md                 Product Requirements Document
│   ├── ARCHITECTURE.md        Arsitektur dan keputusan desain
│   ├── UML.md                 Use case, class, sequence, activity, state, deployment
│   ├── PANDUAN_MENJALANKAN.md Cara menjalankan dan mengubah isi
│   ├── PANDUAN_GIT.md         Langkah commit dan push sampai tayang online
│   └── screenshots/
├── package.json               Perintah npm start dan npm test
├── .nojekyll                  Memberi tahu GitHub Pages agar menyajikan file apa adanya
└── LICENSE
```

## Dokumentasi

| Dokumen | Isi |
|---|---|
| [PRD](docs/PRD.md) | Latar belakang, tujuan, pengguna sasaran, kebutuhan fungsional dan non-fungsional |
| [Arsitektur](docs/ARCHITECTURE.md) | Komponen, alur data, keputusan desain, keamanan, dan pengujian |
| [UML](docs/UML.md) | Enam diagram UML dalam format Mermaid |
| [Panduan menjalankan](docs/PANDUAN_MENJALANKAN.md) | Menjalankan, mengubah isi, dan mengatasi masalah umum |
| [Panduan Git](docs/PANDUAN_GIT.md) | Dari folder di laptop sampai tayang di GitHub Pages |

## Teknologi

- HTML5, CSS3 (custom properties, grid), JavaScript ES2020 tanpa framework
- Elemen `<dialog>` bawaan browser untuk jendela detail dan command palette
- Web Crypto API untuk hash SHA-256 di demo
- GitHub REST API untuk daftar repository
- Node.js (`node:assert`) untuk test
- GitHub Pages untuk hosting

## Pengembangan berikutnya

- Halaman studi kasus terpisah untuk Flowbeat dengan diagram arsitektur
- Tangkapan layar di setiap detail proyek
- Tombol unduh CV versi PDF

## Lisensi

[MIT](LICENSE) © 2026 Muhamad Ivan Fadilah
