# Portofolio Muhamad Ivan Fadilah

Website portofolio pribadi saya sebagai lulusan S2 Sistem Informasi Telkom University (Enterprise System Development). Dibangun dengan **HTML, CSS, dan JavaScript murni tanpa framework**, tanpa proses build, dan bisa langsung tayang di GitHub Pages.

**Demo:** https://muhamadivan1.github.io

![Halaman depan tema gelap](docs/screenshots/beranda-gelap.png)

## Yang membedakan

Halaman depan tidak hanya berisi perkenalan. Ada **demo interaktif inti tesis saya**: dua payload tensimeter dengan struktur berbeda dikirim ke satu endpoint, dipilihkan adapter berdasarkan isinya, dipetakan ke satu skema kanonik, divalidasi, lalu diberi hash untuk mencegah data ganda. Pengunjung bisa mengubah angkanya (misalnya `sys` menjadi 400) dan melihat sendiri respons `422` beserta alasannya.

## Fitur

- **Demo adapter** yang meniru alur `POST /api/v1/ingest` pada proyek Flowbeat
- **Daftar proyek yang memperbarui diri sendiri.** Setiap repository publik yang di-push ke GitHub otomatis masuk bagian Proyek, lalu diurutkan berdasarkan **relevansi dengan profil lulusan S2 Sistem Informasi**, bukan berdasarkan tanggal. Proyek kurasi di `data.js` tetap tampil dengan cerita lengkap (masalah, solusi, peran, hasil)
- **Dua bahasa** (Indonesia dan Inggris) untuk seluruh isi
- **Tema gelap dan terang**, mengikuti pengaturan perangkat dan bisa diganti manual
- **Command palette** ala editor kode. Tekan `Ctrl + K` atau `/` untuk melompat ke bagian atau proyek mana pun
- **Aktivitas GitHub terbaru** diurutkan berdasarkan waktu push. Bagian ini dan bagian Proyek memakai satu permintaan GitHub API yang sama, disimpan di cache 30 menit
- **Responsif** sampai layar HP, ramah keyboard, dan menghormati pengaturan kurangi animasi
- **Satu sumber data.** Semua isi ada di `assets/js/data.js`, dan `npm test` memeriksa kelengkapannya

| Detail proyek | Command palette |
|---|---|
| ![Detail proyek](docs/screenshots/detail-proyek.png) | ![Command palette](docs/screenshots/command-palette.png) |

| Tema terang, bahasa Inggris | Tampilan HP |
|---|---|
| ![Tema terang](docs/screenshots/beranda-terang-en.png) | <img src="docs/screenshots/mobile.png" width="240" alt="Tampilan HP"> |

![Bagian Proyek yang diurutkan berdasarkan relevansi](docs/screenshots/proyek-urut.png)

## Cara proyek diurutkan

Bagian Proyek menggabungkan proyek kurasi di `assets/js/data.js` dengan semua repository publik di GitHub, lalu memberi skor pada setiap proyek.

| Komponen skor | Nilai | Sumber |
|---|---|---|
| Bobot kurasi | 0 sampai 40 | Kolom `boost` di `data.js`, Anda tentukan sendiri |
| Kecocokan dengan profil | sampai 35 | Kata kunci di `ranking.profileKeywords` (integrasi sistem, data, AI, aplikasi) dicocokkan dengan nama, deskripsi, topik, dan teknologi |
| Topik GitHub `featured` | 25 | Dipasang di halaman repository |
| Topik GitHub `portfolio` | 10 | Dipasang di halaman repository |
| Ada demo | 8 | Kolom Website di repository atau `demo` di `data.js` |
| Ada deskripsi | 5 | Deskripsi repository |
| Bintang | sampai 6 | 2 per bintang |
| Keaktifan | 2 sampai 8 | Di-push dalam 30, 90, atau 365 hari terakhir |

Aturan tampil:

- Fork, repository yang diarsip, repository tanpa deskripsi, nama di `ranking.exclude`, dan repository bertopik `hide-portfolio` tidak tampil.
- Repository otomatis harus mencapai skor minimal `ranking.minScore` (bawaan 15). Proyek kurasi selalu tampil.
- Kategori repository otomatis dibaca dari kata kuncinya, atau dipaksa dengan topik seperti `category-data`.
- Enam proyek teratas tampil lebih dulu. Sisanya muncul lewat tombol **Tampilkan semua**.

Untuk melihat skor dan alasannya, buka `https://muhamadivan1.github.io/?ranking`, tekan `F12`, lalu buka tab **Console**.

## Proyek yang ditampilkan

| Proyek | Ringkasan | Teknologi utama |
|---|---|---|
| Flowbeat | Model integrasi data berbasis API untuk Remote Patient Monitoring (tesis S2) | Laravel 11, REST API, MySQL, PHPUnit, k6 |
| Kasir Toko Mahyu | Aplikasi kasir offline-first untuk toko kelontong keluarga | JavaScript, IndexedDB, PWA |
| LifeTrack | Habit tracker dan financial tracker | Python, Flask, SQLite, pytest |
| Rekap Lamaran | Pelacak lamaran kerja dua bahasa | JavaScript, SheetJS |
| Accident Compensation Data Review | Rekonsiliasi dan analisis data publik santunan kecelakaan | SQL, pandas, Excel |
| Sistem Pesanan Penggilingan Padi | Prototipe pemesanan jasa giling padi | JavaScript |

Daftar di atas adalah proyek kurasi. Repository lain di GitHub ditambahkan otomatis sesuai aturan pengurutan.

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

Ada 24 test yang memeriksa kelengkapan data, kelengkapan teks dua bahasa, logika demo adapter, dan pengurutan proyek. Test pengurutan memakai data GitHub tiruan di `tests/fixtures/github-repos.json`, jadi tidak butuh internet.

## Mengubah isi

Semua isi ada di satu file, yaitu `assets/js/data.js`.

1. Ubah atau tambah isi di `assets/js/data.js`. Teks ditulis dalam dua bahasa: `{ id: "...", en: "..." }`.
2. Jalankan `npm test`.
3. Commit dan push. GitHub Pages memperbarui website dalam satu sampai dua menit.

Repository baru tidak perlu ditulis di `data.js`. Cukup beri deskripsi di GitHub dan repository itu muncul sendiri. Tulis di `data.js` hanya untuk proyek andalan yang butuh cerita lengkap, dan isi `repoName` agar keduanya tersambung.

Contoh menyambungkan proyek kurasi dengan repository-nya:

```js
repoName: "lifetrack", // link, tanggal, dan demo diambil otomatis dari GitHub
boost: 15,             // 0 sampai 40, makin besar makin ke atas
```

## Struktur folder

```
.
├── index.html                 Kerangka halaman (wadah kosong)
├── assets/
│   ├── css/style.css          Seluruh tampilan, tema gelap dan terang
│   ├── js/
│   │   ├── data.js            Isi portofolio dan pengaturan peringkat (satu-satunya sumber data)
│   │   ├── i18n.js            Teks antarmuka dua bahasa
│   │   ├── adapter-demo.js    Logika demo adapter (tanpa DOM, bisa diuji)
│   │   ├── github-projects.js Penggabungan dan pengurutan proyek (tanpa DOM, bisa diuji)
│   │   └── app.js             Menggambar halaman dan menangani interaksi
│   └── img/favicon.svg
├── tests/
│   ├── run-tests.mjs          24 test otomatis
│   └── fixtures/              Data GitHub tiruan untuk test
├── docs/
│   ├── PRD.md                 Product Requirements Document
│   ├── ARCHITECTURE.md        Arsitektur, alur data, keputusan desain
│   ├── UML.md                 Use case, class, sequence, activity, state, deployment
│   ├── BPMN.md                Tiga proses bisnis beserta penjelasannya
│   ├── bpmn/                  Berkas .bpmn (bisa diedit) dan gambarnya
│   ├── DATA_MODEL.md          ERD dan kamus data
│   ├── API.md                 GitHub REST API dan fungsi publik tiap modul
│   ├── TEST_PLAN.md           Rencana uji, 24 test otomatis, 14 uji manual
│   ├── PANDUAN_MENJALANKAN.md Cara menjalankan dan mengubah isi
│   └── screenshots/
├── tools/build_bpmn.py        Pembuat berkas BPMN
├── PANDUAN_GITHUB.md          Semua urutan commit dan push
├── CHANGELOG.md               Catatan perubahan per versi
├── package.json               Perintah npm start dan npm test
├── .nojekyll                  Memberi tahu GitHub Pages agar menyajikan file apa adanya
└── LICENSE
```

## Dokumentasi

| Dokumen | Isi |
|---|---|
| [PRD](docs/PRD.md) | Latar belakang, tujuan, pengguna sasaran, kebutuhan fungsional dan non-fungsional |
| [Arsitektur](docs/ARCHITECTURE.md) | Komponen, alur data, pengurutan proyek, keputusan desain, keamanan |
| [UML](docs/UML.md) | Tujuh diagram UML dalam format Mermaid |
| [BPMN](docs/BPMN.md) | Proses perekrut menilai portofolio, pemilik menambah proyek, dan rilis pembaruan |
| [Model data](docs/DATA_MODEL.md) | ERD, kamus data proyek, repository GitHub, dan penyimpanan di browser |
| [API](docs/API.md) | Kontrak GitHub REST API dan fungsi publik di setiap modul JavaScript |
| [Rencana uji](docs/TEST_PLAN.md) | Daftar test otomatis, kasus uji manual, dan kriteria lulus rilis |
| [Panduan menjalankan](docs/PANDUAN_MENJALANKAN.md) | Menjalankan, mengubah isi, menyetel urutan proyek |
| [Panduan GitHub](PANDUAN_GITHUB.md) | Semua urutan commit dan push, dari pembaruan sampai membuat ulang dari nol |
| [Changelog](CHANGELOG.md) | Perubahan setiap versi |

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
