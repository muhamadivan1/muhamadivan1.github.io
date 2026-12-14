# Portofolio Muhamad Ivan Fadilah

Website portofolio pribadi saya sebagai lulusan S2 Sistem Informasi Telkom University (Enterprise System Development). Dibangun dengan **HTML, CSS, dan JavaScript murni tanpa framework**, tanpa proses build, dan bisa langsung tayang di GitHub Pages.

**Demo:** https://muhamadivan1.github.io

**Versi 2.0** membawa tampilan baru bertema "malam pertandingan": biru tua seperti stadion, garis lapangan seperti kapur, dan tech stack yang disusun sebagai **Starting XI**. Semuanya tetap tanpa framework dan tanpa proses build.

![Halaman depan](docs/screenshots/01-hero.png)

## Yang membedakan

1. **Starting XI.** Tech stack ditampilkan sebagai susunan pemain 4-3-3 di papan taktik. Kiper (version control) menjaga gawang, lini belakang (database dan pengujian) menjaga data tetap aman, lini tengah (bahasa pemrograman) mengatur permainan, dan lini depan (framework backend, frontend, data/AI) mencetak gol yang dirasakan pengguna. Pengunjung awam langsung paham peran tiap teknologi, dan pengunjung teknis tetap melihat daftar lengkapnya di bangku cadangan.
2. **Tech stack ikut diperbarui sendiri.** Susunan pemain dibaca dari README profil GitHub (repository `muhamadivan1`), yang bagian tech stack-nya diperbarui setiap hari oleh GitHub Action dari semua repository publik. Begitu ada repo baru berisi `Cargo.toml`, Rust masuk skuad dan ditandai **Baru**.
3. **Dua gaya baca: Umum dan Teknis.** Satu tombol mengganti seluruh penjelasan proyek dan langkah kerja antara bahasa sehari-hari dan istilah teknis. HR dan perekrut bisa membaca versi Umum, engineer bisa membaca versi Teknis.
4. **Demo interaktif inti tesis.** Dua payload tensimeter dengan struktur berbeda masuk ke satu endpoint dan keluar sebagai satu skema kanonik. Ubah `sys` menjadi 400 untuk melihat respons `422` beserta alasannya.

![Starting XI](docs/screenshots/02-starting-xi.png)

## Fitur

- **Papan skor GitHub** di hero: jumlah repo publik, bahasa, bintang, dan push terakhir, langsung dari GitHub API
- **Starting XI** dari README profil, dengan ikon Simple Icons, kartu peran pemain, dan bangku cadangan per kategori
- **Daftar proyek yang memperbarui diri sendiri**, diurutkan berdasarkan **relevansi dengan profil**, bukan tanggal. Proyek kurasi di `data.js` punya cerita lengkap dan penjelasan sederhana
- **Gaya baca Umum atau Teknis**, tersimpan di browser
- **Aktivitas terbaru** seperti laporan pertandingan, dengan waktu relatif ("3 jam lalu")
- **Perjalanan**: pengalaman, pendidikan, sertifikasi, dan keahlian
- **Publikasi**: lima artikel ilmiah dan dua buku, dengan tautan DOI
- **Dua bahasa** (Indonesia dan Inggris), **tema gelap dan terang**
- **Command palette** (`Ctrl + K` atau `/`) untuk melompat ke bagian, proyek, atau pemain tertentu
- **Tetap berfungsi saat offline atau kena batas GitHub API**: proyek kurasi dan cadangan tech stack di `data.js` tetap tampil
- **Responsif** sampai layar HP (lapangan otomatis diputar tegak), ramah keyboard, menghormati pengaturan kurangi animasi
- **Font disimpan di repo** (Archivo dan Source Sans 3, SIL OFL), tidak bergantung Google Fonts

| Proyek, gaya baca Umum (pin GitHub di atas) | Gaya baca Teknis, filter status Dikembangkan |
|---|---|
| ![Umum](docs/screenshots/03-proyek-umum.png) | ![Teknis](docs/screenshots/04-proyek-teknis.png) |

| Detail proyek | Aktivitas terbaru |
|---|---|
| ![Detail proyek](docs/screenshots/05-detail-proyek.png) | ![Aktivitas](docs/screenshots/06-aktivitas.png) |

| Publikasi dengan DOI dan ISBN | |
|---|---|
| ![Publikasi](docs/screenshots/11-publikasi.png) | |

| Tema terang, bahasa Inggris | Tampilan HP |
|---|---|
| ![Tema terang](docs/screenshots/08-light-en.png) | <img src="docs/screenshots/10-mobile-xi.png" width="240" alt="Starting XI di HP"> |

## Cara Starting XI disusun

| Posisi | Diambil dari kategori README | Jumlah |
|---|---|---|
| Kiper | Git, atau tools deployment bila tidak ada | 1 |
| Lini belakang | Database, lalu Testing, lalu CI/CD | 4 |
| Lini tengah | Languages (HTML dan CSS tidak dihitung) | 3 |
| Lini depan | Satu framework backend, satu frontend, satu data/ML | 3 |
| Cadangan | Semua sisanya, dikelompokkan per kategori | sisanya |

Urutan di dalam kategori mengikuti README, yang sudah diurutkan dari teknologi yang paling banyak dipakai. Logika lengkapnya ada di `assets/js/tech-stack.js` dan diuji di `npm test` bagian E.

## Cara proyek diurutkan

Bagian Proyek menggabungkan proyek kurasi di `assets/js/data.js` dengan semua repository publik di GitHub. Urutannya mengikuti dua aturan:

1. **Proyek yang disematkan (pinned) selalu paling atas**, persis sesuai urutan di `ranking.pinned`. Daftar ini disamakan dengan repository yang di-pin di profil GitHub, dan kartunya berlabel **Disematkan**.
2. **Sisanya diurutkan dengan skor** relevansi berikut.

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
- Repository yang di-pin tetap tampil walau belum punya deskripsi di GitHub.
- Kategori repository otomatis dibaca dari kata kuncinya, atau dipaksa dengan topik seperti `category-data`.
- Status repository otomatis dibaca dari topik `status-xxx`, dan repository yang diarsip berstatus Diarsipkan.
- Delapan proyek teratas tampil lebih dulu (kartu pertama selebar dua kolom). Sisanya muncul lewat tombol **Tampilkan semua**.

Untuk melihat skor dan alasannya, buka `https://muhamadivan1.github.io/?ranking`, tekan `F12`, lalu buka tab **Console**.

## Proyek yang ditampilkan

Kategori: **Backend dan API**, **Sistem kelistrikan**, **AI dan AIOps**, **Data dan analitik**, **Aplikasi web dan mobile**.
Status: **Selesai**, **Dikembangkan**, **Prototipe**, **Proyek belajar**, **Diarsipkan**.

| Urutan | Proyek | Kategori | Status | Repository |
|---|---|---|---|---|
| Pin 1 | Flowbeat (tesis S2) | Backend dan API | Selesai | `flowbeat-tesis` |
| Pin 2 | Pantau Distribusi | Sistem kelistrikan | Selesai | `pantau-distribusi` |
| Pin 3 | AIOps Telemetry Sentinel | AI dan AIOps | Prototipe | `huawei-aiops-telemetry-sentinel` |
| Pin 4 | AIOps Lab | AI dan AIOps | Proyek belajar | `aiops-lab` |
| Pin 5 | Desa Digital API | Backend dan API | Proyek belajar | `Desa-Digital-API` |
| Pin 6 | Kasir Toko Mahyu | Aplikasi web dan mobile | Dikembangkan | `kasir-toko-mahyu` |
| Skor | Posko Gangguan | Sistem kelistrikan | Selesai | `posko-gangguan` |
| Skor | Izin Kerja & Pemadaman Terencana | Sistem kelistrikan | Selesai | `izin-kerja` |
| Skor | Rekap Lamaran | Aplikasi web dan mobile | Selesai | `rekap-lamaran` |
| Skor | Rutin | Backend dan API | Dikembangkan | `rutin` |
| Skor | Latihan SKD CPNS | Aplikasi web dan mobile | Dikembangkan | `latihan-skd-cpns` |
| Skor | CPNS 2026 (Web dan HP) | Aplikasi web dan mobile | Dikembangkan | `cpns-app` |
| Skor | Map Kuliah | Aplikasi web dan mobile | Selesai | `map-kuliah` |
| Skor | Gerbang Telemetri | Sistem kelistrikan | Selesai | belum di GitHub |
| Skor | LifeTrack | Aplikasi web dan mobile | Selesai | belum di GitHub |
| Skor | Accident Compensation Data Review | Data dan analitik | Selesai | belum di GitHub |
| Skor | Sistem Pesanan Penggilingan Padi | Aplikasi web dan mobile | Prototipe | belum di GitHub |

Urutan baris "Skor" bisa bergeser sedikit karena ikut menghitung kapan repository terakhir di-push. Repository lain di GitHub ditambahkan otomatis sesuai aturan pengurutan.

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

Ada 44 test yang memeriksa kelengkapan data, kelengkapan teks dua bahasa, logika demo adapter, pengurutan proyek (termasuk urutan pin dan status), penyusunan Starting XI, nama global yang tidak boleh bentrok antar file, serta format DOI dan ISBN publikasi. Test memakai data tiruan di `tests/fixtures` (daftar repository dan salinan README profil), jadi tidak butuh internet.

## Mengubah isi

Semua isi ada di satu file, yaitu `assets/js/data.js`.

1. Ubah atau tambah isi di `assets/js/data.js`. Teks ditulis dalam dua bahasa: `{ id: "...", en: "..." }`.
2. Jalankan `npm test`.
3. Commit dan push. GitHub Pages memperbarui website dalam satu sampai dua menit.

Repository baru tidak perlu ditulis di `data.js`. Cukup beri deskripsi di GitHub dan repository itu muncul sendiri. Tulis di `data.js` hanya untuk proyek andalan yang butuh cerita lengkap, dan isi `repoName` agar keduanya tersambung.

Tech stack tidak perlu diubah di website. Ubah di repository profil `muhamadivan1` (file `.github/tech-stack.json`), atau cukup push repo dengan teknologi baru. Website membaca hasilnya dari README profil.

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
│   ├── fonts/                 Archivo dan Source Sans 3 (SIL OFL)
│   ├── js/
│   │   ├── data.js            Isi portofolio dan pengaturan peringkat (satu-satunya sumber data)
│   │   ├── i18n.js            Teks antarmuka dua bahasa
│   │   ├── adapter-demo.js    Logika demo adapter (tanpa DOM, bisa diuji)
│   │   ├── github-projects.js Penggabungan dan pengurutan proyek (tanpa DOM, bisa diuji)
│   │   ├── tech-stack.js      Membaca README profil dan menyusun Starting XI (tanpa DOM, bisa diuji)
│   │   └── app.js             Menggambar halaman dan menangani interaksi
│   └── img/favicon.svg
├── tests/
│   ├── run-tests.mjs          44 test otomatis
│   └── fixtures/              Data GitHub tiruan dan salinan README profil
├── docs/
│   ├── PRD.md                 Product Requirements Document
│   ├── ARCHITECTURE.md        Arsitektur, alur data, keputusan desain
│   ├── UML.md                 Use case, class, sequence, activity, state, deployment
│   ├── BPMN.md                Empat proses bisnis beserta penjelasannya
│   ├── bpmn/                  Berkas .bpmn (bisa diedit) dan gambarnya
│   ├── DATA_MODEL.md          ERD dan kamus data
│   ├── API.md                 GitHub REST API dan fungsi publik tiap modul
│   ├── TEST_PLAN.md           Rencana uji, 44 test otomatis, uji manual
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
| [BPMN](docs/BPMN.md) | Proses perekrut menilai portofolio, pemilik menambah proyek, rilis pembaruan, dan pembaruan tech stack otomatis |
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
- GitHub REST API untuk daftar repository, dan README profil dari raw.githubusercontent.com untuk tech stack
- Ikon teknologi dari [Simple Icons](https://simpleicons.org) (CDN), dengan inisial sebagai cadangan
- Font Archivo (variable, lebar 62 sampai 125) dan Source Sans 3
- Node.js (`node:assert`) untuk test
- GitHub Pages untuk hosting

## Catatan

Warna biru terinspirasi dari klub sepak bola favorit saya. Website ini tidak memakai logo, nama dagang, atau aset resmi klub mana pun, dan tidak berafiliasi dengan klub mana pun.

## Pengembangan berikutnya

- Halaman studi kasus terpisah untuk Flowbeat dengan diagram arsitektur
- Tangkapan layar di setiap detail proyek
- Tombol unduh CV versi PDF

## Lisensi

[MIT](LICENSE) © 2026 Muhamad Ivan Fadilah
