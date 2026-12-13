# Diagram BPMN Website Portofolio

Dokumen ini memodelkan tiga proses bisnis di sekitar website portofolio dengan notasi BPMN 2.0. Setiap proses punya dua berkas di folder `docs/bpmn/`:

| Berkas | Fungsi |
|---|---|
| `.bpmn` | Berkas BPMN 2.0 asli. Bisa dibuka dan diedit di [demo.bpmn.io](https://demo.bpmn.io) atau Camunda Modeler |
| `.png` | Gambar untuk dibaca langsung di GitHub |

Ketiga berkas `.bpmn` dibuat oleh skrip `tools/build_bpmn.py`. Untuk mengubah proses, ubah data di skrip itu lalu jalankan `python tools/build_bpmn.py`. Setelah itu buka berkas `.bpmn` di demo.bpmn.io dan ekspor ulang gambarnya (menu **Download as image**).

## Notasi yang dipakai

| Simbol | Nama | Arti di diagram ini |
|---|---|---|
| Lingkaran tipis | Start event | Awal proses |
| Lingkaran tebal | End event | Akhir proses |
| Kotak dengan ikon orang | User task | Dikerjakan manusia (perekrut atau pemilik) |
| Kotak dengan ikon roda gigi | Service task | Dikerjakan sistem (website atau GitHub) |
| Belah ketupat dengan X | Exclusive gateway | Percabangan, hanya satu jalur yang dipilih |
| Pool dan lane | Kolam dan lajur | Siapa yang menjalankan langkah itu |

## 1. Perekrut menilai kandidat lewat website portofolio

![BPMN perekrut menilai portofolio](bpmn/01-perekrut-menilai-portofolio.png)

Proses ini menunjukkan untuk apa website dibangun: membantu perekrut memutuskan apakah kandidat layak dihubungi.

| Langkah | Pelaku | Keterangan |
|---|---|---|
| Menemukan link portofolio | Perekrut | Dari CV, LinkedIn, atau bio Instagram |
| Tampilkan profil, demo, dan proyek kurasi | Website | Langsung tampil tanpa menunggu GitHub, supaya halaman tidak kosong |
| Cache repo masih baru? | Website | Daftar repository disimpan 30 menit di `sessionStorage` untuk menghemat kuota API |
| Kirim daftar repository publik | GitHub API | Satu permintaan, hingga 100 repository |
| Gabung, beri skor, urutkan proyek | Website | Dijalankan `buildProjectList()` di `github-projects.js` |
| Kandidat relevan? | Perekrut | Keputusan perekrut setelah mencoba demo dan membaca proyek |

Jika GitHub API gagal, proses tetap lanjut dengan proyek kurasi saja. Jalur ini tidak digambar agar diagram tetap ringkas, dan dijelaskan di [ARCHITECTURE.md](ARCHITECTURE.md).

## 2. Pemilik menambah proyek ke portofolio

![BPMN pemilik menambah proyek](bpmn/02-pemilik-menambah-proyek.png)

Proses ini menunjukkan bahwa sebagian besar proyek baru tidak perlu mengubah kode website.

| Langkah | Pelaku | Keterangan |
|---|---|---|
| Isi deskripsi, Website, dan topik | Pemilik | Repository tanpa deskripsi tidak akan tampil di bagian Proyek |
| Proyek andalan? | Pemilik | Jika ya, tulis cerita lengkap di `data.js`. Jika tidak, cukup sampai langkah sebelumnya |
| Tambah blok di data.js | Pemilik | Isi `repoName` agar tersambung dengan repository, dan `boost` untuk bobot kurasi |
| GitHub Pages menerbitkan ulang | GitHub | Hanya terjadi jika repository portofolio ikut berubah |
| Ambil repository saat dikunjungi | Website | Repository baru terbaca pada kunjungan berikutnya |
| Lolos saringan dan skor minimum? | Website | Bukan fork, bukan arsip, punya deskripsi, tidak dikecualikan, skor minimal `ranking.minScore` |

## 3. Rilis pembaruan website

![BPMN rilis pembaruan](bpmn/03-rilis-pembaruan.png)

Proses ini adalah alur kerja harian saat mengubah kode website. Urutan commit untuk setiap rilis ada di [PANDUAN_GITHUB.md](../PANDUAN_GITHUB.md).

| Langkah | Pelaku | Keterangan |
|---|---|---|
| Tarik perubahan terbaru | Pemilik | `git pull`, mencegah bentrok jika pernah mengedit di situs GitHub |
| Semua test lulus? | Pemilik | `npm test` harus menunjukkan 0 gagal sebelum commit |
| Commit bertahap | Pemilik | Satu commit untuk satu bagian perubahan |
| Jalankan pages build and deployment | GitHub | Terlihat di tab **Actions** |
| Periksa website di tab baru | Pemilik | Tab baru menghindari cache 30 menit, `?ranking` menampilkan tabel skor di Console |

## 4. Pembaruan tech stack otomatis

Berkas: [bpmn/04-pembaruan-tech-stack.bpmn](bpmn/04-pembaruan-tech-stack.bpmn)

![Pembaruan tech stack otomatis](bpmn/04-pembaruan-tech-stack.png)

| Langkah | Penjelasan |
|---|---|
| Push repo dengan teknologi baru | Pemilik cukup bekerja seperti biasa, tidak perlu mengubah website |
| Workflow harian | GitHub Action di repo profil membaca semua repo publik setiap pagi, atau saat dijalankan manual |
| Deteksi | Bahasa dari GitHub, paket dari file manifest, dan file penanda seperti `render.yaml` |
| Ada teknologi yang berubah? | Bila sama, tidak ada commit. Bila berubah, bagian TECH-STACK di README ditulis ulang |
| Ambil README profil | Dilakukan browser pengunjung saat halaman dibuka. Bila gagal, dipakai cadangan di `data.js` |
| Susun formasi | `TechStack.buildFormation` menempatkan 11 teknologi di lapangan dan sisanya di cadangan |
