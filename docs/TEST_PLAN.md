# Rencana dan Kasus Uji

Pengujian dilakukan di dua lapis. **Test otomatis** memeriksa data dan logika tanpa browser. **Uji manual** memeriksa tampilan dan interaksi di browser.

| Lapis | Alat | Jumlah | Cara menjalankan |
|---|---|---|---|
| Test otomatis | Node.js (`node:assert`), tanpa pustaka tambahan | 24 | `npm test` |
| Uji manual | Chrome di laptop dan HP | 14 | Ikuti tabel bagian 3 |

## 1. Kapan menguji

| Kejadian | Yang dijalankan |
|---|---|
| Sebelum setiap commit | `npm test` |
| Setelah mengubah tampilan (`app.js`, `style.css`, `index.html`) | `npm test` dan uji manual UM-01 sampai UM-14 |
| Setelah push | UM-01, UM-03, dan UM-12 di website yang sudah tayang |

## 2. Test otomatis

Test pengurutan memakai data GitHub tiruan di `tests/fixtures/github-repos.json` dengan tanggal acuan tetap, sehingga hasilnya selalu sama dan tidak butuh internet.

| ID | Bagian | Yang diuji |
|---|---|---|
| TA-01 | A. Data | Profil punya nama, email, dan link yang benar |
| TA-02 | A. Data | Setiap proyek lengkap, id unik, kategori dan status dikenal, boost 0 sampai 40 |
| TA-03 | A. Data | Sorotan proyek sama banyak di kedua bahasa |
| TA-04 | A. Data | Pengalaman, keahlian, dan pendidikan terisi |
| TA-05 | B. Dua bahasa | Kunci teks antarmuka sama di bahasa Indonesia dan Inggris |
| TA-06 | B. Dua bahasa | Setiap filter dan status punya teks |
| TA-07 | C. Demo adapter | Dua struktur payload menghasilkan skema kanonik yang sama |
| TA-08 | C. Demo adapter | Format waktu berbeda disamakan |
| TA-09 | C. Demo adapter | Nilai anomali ditolak dengan status 422 |
| TA-10 | C. Demo adapter | Sistolik harus lebih besar dari diastolik |
| TA-11 | C. Demo adapter | Waktu di masa depan ditolak |
| TA-12 | C. Demo adapter | Rekaman ganda hanya disimpan sekali |
| TA-13 | C. Demo adapter | Payload yang tidak dikenali menghasilkan 422 |
| TA-14 | D. Pengurutan | Tanpa data GitHub, semua proyek kurasi tetap tampil |
| TA-15 | D. Pengurutan | Skor diurutkan dari terbesar ke terkecil |
| TA-16 | D. Pengurutan | Proyek tesis berada di urutan pertama |
| TA-17 | D. Pengurutan | Repository baru otomatis masuk daftar proyek |
| TA-18 | D. Pengurutan | Repository kurasi tidak muncul dua kali dan link diambil dari GitHub |
| TA-19 | D. Pengurutan | Fork, arsip, tanpa deskripsi, dikecualikan, dan topik `hide-portfolio` tidak tampil |
| TA-20 | D. Pengurutan | Repository otomatis di bawah skor minimum tersaring |
| TA-21 | D. Pengurutan | Topik `featured` menaikkan repository ke atas |
| TA-22 | D. Pengurutan | Kategori repository otomatis terbaca, dan topik `category-*` bisa memaksa |
| TA-23 | D. Pengurutan | Setiap skor punya alasan yang bisa dibaca |
| TA-24 | D. Pengurutan | Aktivitas terbaru diurutkan berdasarkan waktu push, tanpa fork |

| TA-25 | A. Data (v2) | Publikasi, `profile.role`, `profile.plain`, `profile.offPitch`, dan `profileReadme` lengkap. TA-02 kini juga mewajibkan kolom `plain` |
| TA-26 | E. Starting XI | README profil terbaca per kategori dengan warna dan logo |
| TA-27 | E. Starting XI | Formasi 4-3-3 terisi lengkap, 11 pemain unik, tidak ada yang ganda di cadangan, jumlah total sama |
| TA-28 | E. Starting XI | Lini belakang berisi database dan test, lini tengah bahasa pemrograman, markup tidak di lini depan |
| TA-29 | E. Starting XI | Teknologi baru (Rust) otomatis masuk dan diberi tanda baru |
| TA-30 | E. Starting XI | README tanpa penanda tetap terbaca dari judul Tech stack |
| TA-31 | E. Starting XI | README kosong atau gagal diambil tidak membuat error |
| TA-32 | E. Starting XI | Cadangan tech stack di `data.js` bisa dipakai saat offline |
| TA-33 | E. Starting XI | Inisial dipakai bila ikon gagal dimuat |

Hasil yang diharapkan: `Hasil: 33 lulus, 0 gagal`. Test bagian E memakai salinan README profil di `tests/fixtures/profile-readme.md`.

## 3. Uji manual

| ID | Skenario | Langkah | Hasil yang diharapkan |
|---|---|---|---|
| UM-01 | Halaman terbuka | Buka website | Nama, ringkasan, dan demo tampil tanpa pesan galat di Console (F12) |
| UM-02 | Demo adapter valid | Klik **Kirim ke POST /api/v1/ingest** | Status `201 Created` dan JSON kanonik |
| UM-03 | Demo adapter anomali | Ubah `sys` menjadi `400`, kirim | Status `422` dengan alasan `systolic di luar rentang` |
| UM-04 | Demo JSON rusak | Hapus satu tanda kurung kurawal, kirim | Status `400` dan pesan perbaikan |
| UM-05 | Urutan proyek | Buka bagian Proyek | Flowbeat di urutan pertama dengan kartu dua kolom, maksimal 8 proyek sebelum tombol |
| UM-06 | Tampilkan semua | Klik **Tampilkan semua** | Seluruh proyek tampil, tombol berubah menjadi **Ringkas daftar** |
| UM-07 | Filter | Klik setiap filter | Hanya kategori itu yang tampil, angka di tombol sesuai |
| UM-08 | Detail proyek kurasi | Klik Flowbeat | Masalah, solusi, peran, sorotan, teknologi, dan tombol kode tampil |
| UM-09 | Detail repo otomatis | Klik salah satu repo dari GitHub | Teknologi, tanggal pembaruan, keterangan sumber GitHub, tombol kode |
| UM-10 | Ganti bahasa | Klik **EN** | Seluruh teks antarmuka dan isi proyek kurasi berbahasa Inggris |
| UM-11 | Ganti tema | Klik tombol tema | Warna berganti, pilihan tetap setelah halaman dimuat ulang |
| UM-12 | Tabel skor | Buka `/?ranking` di tab baru, F12, Console | Tabel berisi proyek, sumber, kategori, skor, dan alasan |
| UM-13 | GitHub tidak tersedia | F12, tab **Network**, pilih **Offline**, muat ulang di tab baru | Proyek kurasi tetap tampil, Aktivitas menampilkan pesan dan link profil |
| UM-14 | Tampilan HP | Buka di HP, atau F12 lalu ikon perangkat dengan lebar 390 px | Tidak ada gulir ke samping, semua tombol bisa ditekan, lapangan Starting XI tegak |
| UM-15 | Starting XI | Gulir ke Starting XI | 11 pemain masuk lapangan sekali, kartu pemain menampilkan lini depan |
| UM-16 | Pilih pemain | Klik setiap lini | Kartu menampilkan nama, posisi, penjelasan, dan kategori README |
| UM-17 | Tech stack baru | Tambah repo berisi `Cargo.toml`, jalankan workflow di repo profil, buka website di tab baru | Rust muncul di lini tengah atau cadangan dengan tanda Baru |
| UM-18 | README tidak terbaca | F12, Network, blokir `raw.githubusercontent.com`, muat ulang di tab baru | Lapangan tetap terisi dari cadangan dan muncul keterangan cadangan |
| UM-19 | Gaya baca | Klik **Teknis** lalu **Umum** | Teks kartu proyek, tiga langkah, dan demo berganti, pilihan tersimpan setelah dimuat ulang |
| UM-20 | Papan skor | Buka halaman | Angka repo, bahasa, bintang, dan empat push terakhir tampil, atau pesan jelas bila GitHub tidak tersedia |

## 4. Kriteria lulus rilis

- [ ] `npm test` menunjukkan 0 gagal
- [ ] UM-01 sampai UM-20 sesuai harapan
- [ ] Tab **Actions** di GitHub bertanda centang hijau setelah push

## 5. Hasil uji versi 2.0.0 (13 Desember 2026)

| Pemeriksaan | Hasil |
|---|---|
| `npm test` | 33 lulus, 0 gagal |
| Browser desktop 1440 px, tema gelap, ID, mode Umum dan Teknis | Tidak ada galat di Console. Data GitHub, README, dan ikon dialihkan ke data lokal saat uji |
| Tema terang, EN | Sesuai (tangkapan layar 08) |
| HP 390 px | Lapangan tegak, tanpa gulir ke samping (tangkapan layar 09 dan 10) |
| GitHub API, README, dan ikon diblokir | 11 pemain dari cadangan dengan inisial, pesan cadangan tampil, 8 proyek kurasi tampil, tidak ada galat |

Catatan: pengujian di lingkungan pembuatan tidak bisa menjangkau GitHub secara langsung, jadi permintaan ke GitHub diganti data tiruan. Periksa UM-17 setelah di-push.

## 6. Tambahan versi 2.1

### Test otomatis baru (total 44)

| ID | Bagian | Yang diuji |
|---|---|---|
| TA-34 | F. Pin | Proyek yang di-pin tampil paling atas sesuai urutan pin, proyek lain tidak berlabel pin |
| TA-35 | F. Pin | Urutan pin tetap sama walau GitHub tidak bisa dihubungi |
| TA-36 | F. Pin | Setiap nama di daftar pin ada di proyek kurasi |
| TA-37 | F. Pin | Pin tidak membedakan huruf besar dan kecil, dan bisa memakai id proyek |
| TA-38 | F. Pin | Repo yang di-pin tetap tampil walau belum punya deskripsi |
| TA-39 | F. Status | Status dari data.js, arsip GitHub, atau topik `status-xxx`, status tidak dikenal menjadi kosong |
| TA-40 | F. Teks | Setiap kategori dan status punya teks di kedua bahasa |
| TA-41 | F. Filter | Jumlah per kategori dan per status sama dengan jumlah proyek |
| TA-42 | F. Kode | Nama fungsi dan konstanta global tidak bentrok antar file |
| TA-43 | F. Publikasi | Setiap publikasi punya DOI atau ISBN dengan format benar, DOI IEEE sesuai |
| TA-44 | F. Publikasi | Digit periksa ISBN-13 benar |

TA-02 kini memeriksa kategori `backend`, `energy`, `ai`, `data`, `app` dan lima status. TA "skor diurutkan" kini hanya berlaku untuk proyek yang tidak di-pin.

### Uji manual baru

| ID | Skenario | Langkah | Hasil yang diharapkan |
|---|---|---|---|
| UM-21 | Urutan pin | Buka bagian Proyek, bandingkan dengan bagian Pinned di github.com/muhamadivan1 | Enam kartu pertama berlabel Disematkan dengan urutan yang sama |
| UM-22 | Filter status | Klik **Dikembangkan** | Hanya proyek berstatus Dikembangkan, angka di tombol kategori ikut berubah |
| UM-23 | Dua filter | Pilih **Dikembangkan** lalu **Backend dan API** | Hanya proyek yang cocok dengan keduanya, misalnya Rutin |
| UM-24 | Detail proyek | Buka proyek yang di-pin | Baris info berisi status, kategori, Disematkan, dan tanggal push |
| UM-25 | Publikasi | Buka bagian Publikasi, klik **Buka** di artikel IEEE | DOI tampil sebagai teks dan tautan membuka halaman IEEE Xplore |

### Hasil uji versi 2.1.0 (14 Desember 2026)

| Pemeriksaan | Hasil |
|---|---|
| `npm test` | 44 lulus, 0 gagal |
| Browser desktop, data GitHub tiruan berisi 15 repository asli | Urutan kartu: Flowbeat, Pantau Distribusi, AIOps Telemetry Sentinel, AIOps Lab, Desa Digital API, Kasir Toko Mahyu, lalu proyek berskor. Tidak ada galat di Console |
| Filter Dikembangkan | Kasir Toko Mahyu, Rutin, Latihan SKD CPNS, CPNS 2026 |
| Dikembangkan + Backend dan API | Rutin |
| HP 390 px | Kedua baris filter turun ke bawah dengan rapi, tanpa gulir ke samping |
