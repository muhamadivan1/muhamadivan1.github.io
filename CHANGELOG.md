# Catatan Perubahan

Format mengikuti [Keep a Changelog](https://keepachangelog.com/id-ID/1.1.0/). Versi terbaru di paling atas.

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
