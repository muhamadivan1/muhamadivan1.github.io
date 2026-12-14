# Catatan Perubahan

Format mengikuti [Keep a Changelog](https://keepachangelog.com/id-ID/1.1.0/). Versi terbaru di paling atas.

## [2.1.0] - 2026-12-14

### Ditambahkan
- Urutan proyek mengikuti pin profil GitHub (`ranking.pinned`) dengan label **Disematkan**, sisanya tetap diurutkan dengan skor
- Filter status (Selesai, Dikembangkan, Prototipe, Proyek belajar, Diarsipkan) di samping filter kategori, dengan angka yang mengikuti kedua filter
- Dua status baru: Proyek belajar dan Diarsipkan
- Kategori baru Sistem kelistrikan, dan nama kategori Aplikasi web dan mobile
- Sembilan proyek kurasi dari GitHub: AIOps Telemetry Sentinel, AIOps Lab, Desa Digital API, Posko Gangguan, Izin Kerja, Rutin, Latihan SKD CPNS, CPNS 2026, dan Map Kuliah
- Baris info di detail proyek: status, kategori, label pin, dan tanggal push terakhir
- DOI dan ISBN di setiap publikasi, termasuk DOI IEEE 10.1109/ICE3IS62977.2024.10775905 dan ISBN dua buku Yayasan Kita Menulis
- 11 test baru (total 44), termasuk test yang mencegah nama fungsi global bentrok antar file

### Diubah
- Kategori `web` menjadi `app`, aturan kategori otomatis kini mengenali proyek kelistrikan lebih dulu
- Kata kunci profil ditambah kelompok sistem kelistrikan dan telemetri
- Repository profil `muhamadivan1` dikecualikan dari bagian Proyek
- Link repository Pantau Distribusi, Kasir Toko Mahyu, dan Rekap Lamaran diisi, beserta demo Rekap Lamaran

### Diperbaiki
- Gerbang Telemetri dan LifeTrack tidak lagi menunggu repository yang belum ada di GitHub

## [2.0.0] - 2026-12-13

### Ditambahkan
- Tampilan baru bertema "malam pertandingan" dengan tema gelap dan terang, font Archivo dan Source Sans 3 yang disimpan di repo
- Starting XI: tech stack disusun sebagai formasi 4-3-3 di papan taktik, dibaca otomatis dari README profil GitHub (`assets/js/tech-stack.js`), dengan kartu peran pemain, bangku cadangan, dan tanda Baru untuk teknologi yang baru dipakai
- Cadangan tech stack di `data.js` bila README tidak bisa dibaca
- Gaya baca Umum dan Teknis untuk penjelasan proyek dan langkah kerja, serta kolom `plain` di setiap proyek kurasi
- Papan skor GitHub di hero (repo publik, bahasa, bintang, push terakhir)
- Bagian Cara saya bekerja (tiga langkah), Publikasi, dan Di luar lapangan kerja
- Proyek kurasi Pantau Distribusi dan Gerbang Telemetri
- Pengalaman di Toko Mahyu, sertifikasi IBM Granite, Oracle Academy, dan Dicoding sesuai CV
- Menu aktif mengikuti bagian yang sedang dibaca, pemain bisa dicari di command palette
- 9 test baru (total 33) dan proses BPMN ke-4: pembaruan tech stack otomatis

### Diubah
- Aktivitas GitHub ditampilkan sebagai linimasa dengan waktu relatif
- Daftar proyek menjadi kartu, kartu teratas dua kolom, 8 proyek tampil sebelum tombol Tampilkan semua
- Kunci cache GitHub menjadi `github-repos-v2`, ditambah cache `profile-readme-v1`
- Font tidak lagi diambil dari Google Fonts

## [1.2.0] - 2026-11-22

### Ditambahkan
- Diagram BPMN untuk tiga proses: perekrut menilai portofolio, pemilik menambah proyek, dan rilis pembaruan (`docs/BPMN.md`, `docs/bpmn/`)
- Skrip `tools/build_bpmn.py` untuk membuat ulang berkas `.bpmn`
- Model data dan kamus data (`docs/DATA_MODEL.md`)
- Dokumentasi API eksternal dan internal (`docs/API.md`)
- Rencana dan kasus uji (`docs/TEST_PLAN.md`)
- Catatan perubahan ini

### Diubah
- Panduan GitHub dipindah ke folder utama menjadi `PANDUAN_GITHUB.md`
- Tangkapan layar di README diperbarui

## [1.1.0] - 2026-11-22

### Ditambahkan
- Bagian Proyek otomatis mengambil repository publik dari GitHub
- Pengurutan proyek berdasarkan skor relevansi dengan profil (`assets/js/github-projects.js`)
- Pengaturan pengurutan di `PORTFOLIO.ranking`, serta `repoName` dan `boost` di setiap proyek kurasi
- Topik penanda GitHub: `portfolio`, `featured`, `hide-portfolio`, `category-*`, `status-*`
- Filter kategori AI dan ML, tombol **Tampilkan semua**
- Tabel skor di Console lewat parameter `?ranking`
- 11 test pengurutan dengan data GitHub tiruan

### Diubah
- Bagian Proyek dan Aktivitas GitHub memakai satu permintaan API dengan cache 30 menit

## [1.0.0] - 2026-11-17

### Ditambahkan
- Rilis pertama website portofolio: profil, demo adapter, proyek, pengalaman, keahlian, pendidikan, sertifikasi, aktivitas GitHub, kontak
- Dua bahasa, tema gelap dan terang, command palette
- 13 test otomatis
- README, PRD, arsitektur, UML, panduan menjalankan, dan panduan Git
