# Product Requirements Document (PRD): Website Portofolio

| | |
|---|---|
| Produk | Website portofolio Muhamad Ivan Fadilah |
| Versi dokumen | 1.0 |
| Pemilik produk | Muhamad Ivan Fadilah |
| Status | Rilis pertama selesai |

## 1. Latar belakang

CV dua halaman hanya bisa menyebut nama proyek dan teknologinya. Perekrut dan user teknis tidak bisa melihat cara berpikir di balik proyek itu, dan tidak bisa mencoba hasilnya. Akibatnya ada tiga masalah.

1. **Kemampuan teknis sulit dibuktikan.** Tesis tentang integrasi data berbasis API terdengar abstrak jika hanya ditulis sebagai satu baris di CV.
2. **Proyek tersebar.** Kode ada di beberapa repository, sebagian belum dipublikasikan, dan tidak ada satu halaman yang merangkum semuanya.
3. **Latar belakang campuran perlu dijelaskan.** Pengalaman kerja saya mencakup HR, operasional proyek, dan asisten pengajar. Tanpa penjelasan, perekrut bisa ragu apakah saya cocok untuk posisi teknis.

Website ini menjawab ketiganya dengan satu halaman yang menampilkan proyek berikut masalah nyata yang diselesaikan, serta demo yang bisa dicoba langsung.

## 2. Tujuan dan ukuran keberhasilan

| Tujuan | Ukuran keberhasilan |
|---|---|
| Pengunjung paham keahlian utama saya dengan cepat | Nama, latar pendidikan, dan demo inti tesis terlihat tanpa menggulir di layar laptop |
| Kemampuan teknis terbukti, bukan hanya diklaim | Demo adapter bisa dijalankan dan diubah oleh pengunjung |
| Setiap proyek bercerita | Semua proyek memiliki isian masalah, solusi, peran, hasil, dan teknologi |
| Mudah dirawat | Menambah proyek cukup mengubah satu file, dan test memeriksa kelengkapannya |
| Mudah dijalankan | Bisa dibuka dengan klik dua kali, tanpa instalasi dan tanpa build |
| Bisa dibaca perekrut dalam dan luar negeri | Seluruh isi tersedia dalam bahasa Indonesia dan Inggris |

**Di luar cakupan versi ini:** blog, formulir kontak dengan backend, panel admin, analitik pengunjung, dan halaman studi kasus terpisah per proyek.

## 3. Pengguna sasaran

| Persona | Kebutuhan | Yang dicari di website |
|---|---|---|
| **Perekrut atau HR** | Menyaring kandidat dengan cepat | Ringkasan profil, pendidikan, pengalaman, dan cara menghubungi |
| **User teknis** (lead developer, system analyst) | Menilai kedalaman teknis | Detail proyek, teknologi, link kode, dan demo |
| **Pemilik website** (saya sendiri) | Memperbarui isi tanpa repot | Satu file data dan test otomatis |

## 4. User story

| ID | Sebagai | Saya ingin | Supaya |
|---|---|---|---|
| US-01 | perekrut | melihat ringkasan profil di bagian paling atas | saya tahu kandidat ini relevan atau tidak |
| US-02 | user teknis | mencoba demo adapter dengan payload saya sendiri | saya yakin kandidat paham konsepnya |
| US-03 | pengunjung | menyaring proyek berdasarkan kategori | saya hanya melihat yang relevan |
| US-04 | pengunjung | membuka detail sebuah proyek | saya paham masalah, solusi, dan hasilnya |
| US-05 | pengunjung | mengganti bahasa | saya bisa membaca dalam bahasa yang saya kuasai |
| US-06 | pengunjung | mengganti tema terang atau gelap | mata saya nyaman |
| US-07 | user teknis | melompat ke bagian mana pun lewat keyboard | navigasi terasa cepat |
| US-08 | pengunjung | melihat repository terbaru | saya tahu kandidat aktif menulis kode |
| US-09 | perekrut | menghubungi lewat email atau LinkedIn | saya bisa mengundang interview |
| US-10 | pemilik | menambah proyek dengan mengubah satu file | website selalu mutakhir |

## 5. Kebutuhan fungsional

| ID | Kebutuhan | Prioritas | User story |
|---|---|---|---|
| FR-01 | Menampilkan nama, headline, ringkasan, dan tombol aksi di hero | Wajib | US-01 |
| FR-02 | Demo adapter menerima JSON, memilih adapter dari isi payload, dan menampilkan hasil kanonik | Wajib | US-02 |
| FR-03 | Demo menolak nilai di luar rentang dan menampilkan alasan dengan status 422 | Wajib | US-02 |
| FR-04 | Demo menampilkan pesan yang jelas saat JSON tidak valid | Wajib | US-02 |
| FR-05 | Daftar proyek dengan filter kategori dan jumlah per kategori | Wajib | US-03 |
| FR-06 | Jendela detail proyek berisi masalah, solusi, peran, sorotan, teknologi, dan link | Wajib | US-04 |
| FR-07 | Tombol link hanya muncul jika link tersedia | Wajib | US-04 |
| FR-08 | Ganti bahasa Indonesia dan Inggris, pilihan tersimpan di browser | Wajib | US-05 |
| FR-09 | Ganti tema, mengikuti pengaturan perangkat saat pertama dibuka | Wajib | US-06 |
| FR-10 | Command palette dengan pencarian, dibuka lewat `Ctrl + K` atau `/` | Sebaiknya | US-07 |
| FR-11 | Menampilkan enam repository publik terbaru dari GitHub API | Sebaiknya | US-08 |
| FR-12 | Menampilkan pesan dan link profil jika GitHub API tidak bisa diakses | Wajib | US-08 |
| FR-13 | Tombol email, LinkedIn, dan GitHub di bagian kontak | Wajib | US-09 |
| FR-14 | Seluruh isi dibaca dari `assets/js/data.js` | Wajib | US-10 |
| FR-15 | Repository publik baru otomatis masuk bagian Proyek tanpa mengubah kode | Wajib | US-10 |
| FR-16 | Bagian Proyek diurutkan berdasarkan skor relevansi dengan profil, bukan tanggal | Wajib | US-01, US-03 |
| FR-17 | Fork, arsip, repository tanpa deskripsi, dan yang dikecualikan tidak tampil di bagian Proyek | Wajib | US-10 |
| FR-18 | Skor dan alasannya bisa dilihat pemilik lewat parameter `?ranking` | Sebaiknya | US-10 |

## 6. Kebutuhan non-fungsional

| ID | Aspek | Kebutuhan |
|---|---|---|
| NFR-01 | Kinerja | Tanpa framework dan tanpa pustaka pihak ketiga. Hanya font yang dimuat dari luar |
| NFR-02 | Kompatibilitas | Berjalan di Chrome, Edge, Firefox, dan Safari versi dua tahun terakhir |
| NFR-03 | Responsif | Tidak ada gulir mendatar pada lebar layar 360 px ke atas |
| NFR-04 | Aksesibilitas | Semua fungsi bisa dipakai dengan keyboard, fokus terlihat, status tidak hanya dibedakan dengan warna |
| NFR-05 | Keamanan | Teks dimasukkan lewat `textContent`, link luar memakai `rel="noopener noreferrer"` |
| NFR-06 | Privasi | Tidak ada pelacak, cookie, atau data pengunjung yang dikirim ke server |
| NFR-07 | Keterawatan | Kode berkomentar, test otomatis memeriksa data dan logika demo |
| NFR-08 | Ketahanan | Website tetap berfungsi penuh saat GitHub API atau font gagal dimuat |

## 7. Risiko dan penanganan

| Risiko | Dampak | Penanganan |
|---|---|---|
| GitHub API dibatasi 60 permintaan per jam per alamat IP | Daftar repository kosong | Menampilkan pesan dan link ke profil GitHub |
| Link repository proyek belum ada | Pengunjung menemui halaman 404 | Link dikosongkan di data, tombol otomatis disembunyikan |
| Isi dua bahasa tidak sinkron | Sebagian teks kosong di salah satu bahasa | Test memeriksa setiap isian punya versi `id` dan `en` |
| Demo dianggap sama persis dengan sistem asli | Salah paham saat interview | Ada keterangan bahwa demo adalah simulasi dengan data contoh |

## 8. Rencana rilis

| Versi | Isi |
|---|---|
| 1.0 | Semua kebutuhan di dokumen ini |
| 1.1 | Proyek otomatis dari GitHub dengan urutan relevansi (FR-15 sampai FR-18) |
| 1.2 | Dokumentasi lengkap dan panduan GitHub |
| 2.0 | Desain ulang, Starting XI dari README profil, gaya baca Umum dan Teknis, papan skor, publikasi (FR-19 sampai FR-26) |
| 2.1 | Urutan pin GitHub, filter status, kategori rapi, proyek lengkap dari GitHub, DOI dan ISBN publikasi (FR-27 sampai FR-32) |
| 2.2 | Tangkapan layar di detail proyek dan tombol unduh CV |
| 1.3 | Halaman studi kasus Flowbeat dengan diagram arsitektur |

## 9. Tambahan versi 2.0

### Latar belakang

Versi 1 sudah memperbarui daftar proyek otomatis, tetapi tech stack masih ditulis manual dan penjelasan proyek hanya cocok untuk pembaca teknis. Padahal pembaca portofolio beragam: HR dan perekrut yang bukan engineer, sampai engineer senior yang ingin melihat detail. Website juga perlu ciri khas yang mudah diingat.

### Tujuan

| Tujuan | Ukuran |
|---|---|
| Pembaca awam paham apa yang saya kerjakan dalam 10 detik | Satu kalimat sederhana di hero dan tiga langkah kerja tanpa istilah teknis |
| Tech stack selalu sesuai pekerjaan terbaru | Teknologi baru di repo publik muncul tanpa mengubah kode website |
| Ciri khas yang mudah diingat | Starting XI: tech stack sebagai formasi sepak bola |

### Kebutuhan fungsional baru

| ID | Kebutuhan |
|---|---|
| FR-19 | Website membaca bagian tech stack dari README profil GitHub dan menyusunnya menjadi formasi 4-3-3 beserta cadangan |
| FR-20 | Bila README tidak terbaca, website memakai `techStackFallback` dan menampilkan keterangannya |
| FR-21 | Teknologi di baris "Recently picked up" diberi tanda Baru |
| FR-22 | Pengunjung bisa memilih pemain untuk melihat posisi, penjelasan peran, dan kategori README |
| FR-23 | Pengunjung bisa memilih gaya baca Umum atau Teknis, dan pilihannya tersimpan |
| FR-24 | Hero menampilkan papan skor GitHub (repo publik, bahasa, bintang, empat push terakhir) |
| FR-25 | Website menampilkan publikasi dengan tautan DOI bila ada |
| FR-26 | Command palette bisa mencari pemain Starting XI |

### Kebutuhan non-fungsional baru

- Tidak memakai logo, nama dagang, atau aset resmi klub sepak bola. Unsur sepak bola hanya berupa konsep (formasi, papan skor, garis lapangan) dan warna biru.
- Font disimpan di repo, sehingga tidak bergantung Google Fonts.
- README diambil dari raw.githubusercontent.com, bukan GitHub API, sehingga tidak memakan kuota 60 permintaan per jam.

## 10. Tambahan versi 2.1

### Latar belakang

Setelah versi 2.0, beberapa repository di GitHub belum punya cerita lengkap di website, urutannya belum sama dengan proyek yang di-pin di profil GitHub, dan perekrut tidak bisa membedakan proyek yang sudah selesai dengan yang masih dikerjakan. Satu artikel IEEE dan dua buku juga belum punya identitas yang bisa dicek (DOI atau ISBN).

### Kebutuhan fungsional baru

| ID | Kebutuhan |
|---|---|
| FR-27 | Proyek di `ranking.pinned` tampil paling atas sesuai urutan pin, dengan label Disematkan |
| FR-28 | Setiap proyek punya status: Selesai, Dikembangkan, Prototipe, Proyek belajar, atau Diarsipkan |
| FR-29 | Pengunjung bisa menyaring proyek berdasarkan kategori dan status sekaligus, dan angka di tombol sesuai jumlah kartu yang muncul |
| FR-30 | Kategori: Backend dan API, Sistem kelistrikan, AI dan AIOps, Data dan analitik, Aplikasi web dan mobile |
| FR-31 | Detail proyek menampilkan status, kategori, label pin, dan tanggal push terakhir |
| FR-32 | Setiap publikasi menampilkan DOI (artikel) atau ISBN (buku) yang bisa disalin |

### Kebutuhan non-fungsional baru

- Status dan kategori ditulis jujur. Proyek latihan diberi status Proyek belajar, bukan Selesai.
- Semua angka di cerita proyek (jumlah test, jumlah soal, dan sebagainya) diambil dari README dan kode repository masing-masing.
