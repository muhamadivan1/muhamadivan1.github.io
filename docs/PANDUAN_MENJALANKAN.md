# Panduan Menjalankan dan Mengubah Isi

## 1. Yang dibutuhkan

| Kebutuhan | Wajib? | Untuk apa |
|---|---|---|
| Browser (Chrome, Edge, Firefox, atau Safari) | Ya | Membuka website |
| VS Code | Disarankan | Mengubah kode |
| Python 3 atau ekstensi Live Server | Disarankan | Menjalankan server lokal |
| Node.js 18 ke atas | Hanya untuk test | Menjalankan `npm test` |
| Git | Hanya untuk upload | Commit dan push ke GitHub |

## 2. Menjalankan website

### Cara A: klik dua kali

Buka folder proyek lalu klik dua kali `index.html`. Semua fitur berjalan, termasuk demo adapter.

### Cara B: server lokal dengan Python

```bash
cd folder-proyek
python -m http.server 8000
```

Buka http://localhost:8000. Hentikan server dengan `Ctrl + C`.

Di sebagian komputer perintahnya `python3` atau `py`, bukan `python`.

### Cara C: Live Server di VS Code

1. Buka folder proyek di VS Code.
2. Pasang ekstensi **Live Server** (pembuat: Ritwick Dey).
3. Klik kanan `index.html`, pilih **Open with Live Server**.

Halaman otomatis dimuat ulang setiap kali file disimpan. Ini cara paling nyaman saat mengubah isi.

## 3. Menjalankan test

```bash
npm test
```

Hasil yang benar diakhiri dengan `Hasil: 24 lulus, 0 gagal`. Tidak perlu `npm install` karena tidak ada dependensi.

## 4. Mengubah isi

Semua isi ada di `assets/js/data.js`. Setelah mengubah, selalu jalankan `npm test`.

### Mengubah profil

Cari bagian `profile` di `data.js`. Yang perlu diperiksa sebelum website dipublikasikan:

- `degree`: sesuaikan dengan gelar resmi di ijazah.
- `email`: alamat ini tampil di website publik. Ganti jika ingin memakai email khusus lamaran.
- `cv`: taruh file PDF di `assets/cv/` lalu isi jalurnya, misalnya `"assets/cv/CV_Muhamad_Ivan_Fadilah.pdf"`. Tombol unduh CV muncul otomatis.

### Menambah proyek: cukup push ke GitHub

Repository publik baru otomatis muncul di bagian Proyek jika punya **deskripsi** dan skornya mencapai `ranking.minScore`. Supaya posisinya tepat:

1. Buka halaman repository di GitHub, klik ikon roda gigi di samping **About**.
2. Isi **Description** dengan satu kalimat masalah dan solusinya.
3. Isi **Website** jika ada demo.
4. Isi **Topics** dengan teknologi (misalnya `laravel`, `python`, `sql`) dan penanda:

    | Topik | Fungsi |
    |---|---|
    | `portfolio` | Menambah skor 10 |
    | `featured` | Menambah skor 25, untuk proyek andalan |
    | `hide-portfolio` | Menyembunyikan dari bagian Proyek |
    | `category-backend`, `category-energy`, `category-ai`, `category-data`, `category-app` | Memaksa kategori filter |
    | `status-done`, `status-active`, `status-prototype`, `status-learning`, `status-archived` | Menampilkan label status |

5. Klik **Save changes**. Website ikut berubah paling lama 30 menit kemudian (masa cache), atau langsung jika dibuka di tab baru.

### Menyambungkan proyek kurasi dengan repository

Proyek di `data.js` punya cerita lengkap. Isi `repoName` dengan nama repository-nya, maka link kode, demo, dan tanggal diambil dari GitHub, dan repository itu tidak tampil dua kali:

```js
repoName: "rekap-lamaran",
boost: 15,
```

### Menyetel urutan

Semua pengaturan ada di `ranking` dalam `data.js`: kata kunci profil beserta bobotnya, bobot setiap komponen, skor minimum, jumlah yang tampil, dan daftar `exclude`. Setelah mengubah, buka website dengan `?ranking` di akhir alamat lalu lihat tabel skor di Console (`F12`).

### Menambah proyek kurasi dengan cerita lengkap

Salin satu blok proyek di dalam `projects: [ ... ]`, lalu ubah isinya:

```js
{
  id: "nama-unik-tanpa-spasi",
  name: "Nama Proyek",
  repoName: "",               // nama repository GitHub jika ada
  boost: 15,                  // bobot kurasi 0 sampai 40
  category: "web",            // "backend", "web", "data", atau "ai"
  status: "done",             // "done", "active", atau "prototype"
  year: "2026",
  tagline: { id: "Satu kalimat ringkas", en: "One short sentence" },
  problem: { id: "Masalah nyata yang diselesaikan", en: "The real problem" },
  solution: { id: "Cara menyelesaikannya", en: "How it was solved" },
  role: { id: "Peran saya", en: "My role" },
  highlights: { id: ["Sorotan 1", "Sorotan 2"], en: ["Highlight 1", "Highlight 2"] },
  stack: ["Laravel", "MySQL"],
  repo: "",
  demo: "",
},
```

Jumlah sorotan di `id` dan `en` harus sama. Test akan memberi tahu jika ada yang terlewat.

### Mengubah teks tombol atau judul bagian

Teks antarmuka ada di `assets/js/i18n.js`, di objek `UI_TEXT`. Setiap kunci harus ada di bagian `id` dan `en`.

### Mengubah warna

Buka `assets/css/style.css` bagian **1. TOKEN**. Ubah nilai variabel seperti `--accent` pada blok `[data-theme="dark"]` dan `[data-theme="light"]`. Semua elemen mengikuti otomatis.

### Menyesuaikan demo dengan payload tesis

Payload contoh ada di `assets/js/adapter-demo.js`, pada `SAMPLE_PAYLOADS`. Ganti dengan potongan payload asli dari naskah tesis jika ingin persis sama. Jika nama field berubah, sesuaikan juga `mapRecord()` dan test bagian C.

## 5. Masalah yang sering muncul

| Gejala | Penyebab | Solusi |
|---|---|---|
| Halaman kosong, hanya navigasi | Ada salah ketik di `data.js` (koma atau kutip) | Jalankan `npm test`, atau tekan F12 dan lihat tab Console |
| Bagian GitHub menampilkan pesan gagal | Sedang offline atau melewati batas 60 permintaan per jam | Tunggu beberapa saat. Ini tidak memengaruhi bagian lain |
| Font terlihat berbeda | Font Google tidak termuat karena offline | Tidak masalah, browser memakai font pengganti |
| Perubahan tidak muncul setelah push | Cache browser atau GitHub Pages belum selesai | Tunggu dua menit, lalu tekan `Ctrl + Shift + R` |
| `python` tidak dikenali | Python belum terpasang atau namanya berbeda | Coba `python3` atau `py`, atau pakai Live Server |
| `npm` tidak dikenali | Node.js belum terpasang | Pasang dari https://nodejs.org (pilih versi LTS) |

## 6. Tambahan versi 2.0

### Mengubah tech stack (Starting XI)

Tech stack tidak ditulis di website. Sumbernya README profil GitHub (repository `muhamadivan1`), yang diperbarui otomatis oleh GitHub Action di repo itu.

- **Teknologi baru**: cukup push repo publik yang memakai teknologi itu. Besok paginya muncul sendiri, atau jalankan workflow **Update tech stack** secara manual di repo profil.
- **Tools yang tidak terlihat dari kode** (Figma, Jira, dan sejenisnya): tambahkan di `always_show` pada `.github/tech-stack.json` di repo profil.
- **Cadangan offline** di `assets/js/data.js` (`techStackFallback`): perbarui sesekali dengan menyalin bagian tech stack terbaru. Website memakai cadangan ini hanya bila README tidak bisa dibaca.

### Menulis penjelasan sederhana

Setiap proyek kurasi wajib punya kolom `plain` (diperiksa `npm test`). Tulis satu sampai dua kalimat seolah menjelaskan ke orang tua atau teman yang bukan orang IT, misalnya memakai perumpamaan penerjemah atau kurir.

### Menambah publikasi

Tambahkan objek di `publications` pada `data.js`. Isi `url` dengan alamat DOI lengkap (`https://doi.org/...`), atau `""` bila belum ada. Isi `scholar` dengan alamat profil Google Scholar agar tombolnya muncul.

## 7. Tambahan versi 2.1

### Menyamakan urutan dengan pin GitHub

1. Di github.com/muhamadivan1, klik **Customize your pins** dan pilih sampai enam repository.
2. Buka `assets/js/data.js`, cari `pinned:` di dalam `ranking`, lalu tulis nama repository dengan urutan yang sama persis:

    ```js
    pinned: [
      "flowbeat-tesis",
      "pantau-distribusi",
      // dan seterusnya
    ],
    ```

3. Jalankan `npm test`. Test TA-36 gagal bila ada nama yang salah ketik.

Daftar ini perlu ditulis manual karena GitHub hanya memberikan daftar pin lewat API yang wajib memakai token login.

### Mengubah status proyek

Ubah kolom `status` di proyek yang bersangkutan: `done`, `active`, `prototype`, `learning`, atau `archived`. Untuk repository yang tidak ada di `data.js`, pasang topik `status-xxx` di GitHub. Repository yang diarsipkan di GitHub otomatis tidak tampil.

### Menambah publikasi dengan DOI atau ISBN

Tulis DOI tanpa `https://doi.org/`, misalnya `doi: "10.1109/ICE3IS62977.2024.10775905"`. Untuk buku, isi `isbn` dan `url` halaman penerbit. Test memeriksa format DOI dan digit terakhir ISBN.
