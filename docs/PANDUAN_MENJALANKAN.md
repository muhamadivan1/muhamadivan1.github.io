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

Hasil yang benar diakhiri dengan `Hasil: 13 lulus, 0 gagal`. Tidak perlu `npm install` karena tidak ada dependensi.

## 4. Mengubah isi

Semua isi ada di `assets/js/data.js`. Setelah mengubah, selalu jalankan `npm test`.

### Mengubah profil

Cari bagian `profile` di `data.js`. Yang perlu diperiksa sebelum website dipublikasikan:

- `degree`: sesuaikan dengan gelar resmi di ijazah.
- `email`: alamat ini tampil di website publik. Ganti jika ingin memakai email khusus lamaran.
- `cv`: taruh file PDF di `assets/cv/` lalu isi jalurnya, misalnya `"assets/cv/CV_Muhamad_Ivan_Fadilah.pdf"`. Tombol unduh CV muncul otomatis.

### Menambah link repository proyek

Setelah sebuah proyek di-push ke GitHub, isi `repo` dan `demo` pada proyek itu:

```js
repo: "https://github.com/muhamadivan1/rekap-lamaran",
demo: "https://muhamadivan1.github.io/rekap-lamaran/",
```

Tombol "Lihat kode" dan "Buka demo" muncul otomatis di jendela detail.

### Menambah proyek baru

Salin satu blok proyek di dalam `projects: [ ... ]`, lalu ubah isinya:

```js
{
  id: "nama-unik-tanpa-spasi",
  name: "Nama Proyek",
  category: "web",            // "backend", "web", atau "data"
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
