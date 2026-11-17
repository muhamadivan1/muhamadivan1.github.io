# Arsitektur Website Portofolio

## 1. Gambaran umum

Website ini adalah **situs statis**. Tidak ada server aplikasi dan tidak ada database. Browser mengunduh file HTML, CSS, dan JavaScript dari GitHub Pages, lalu seluruh logika berjalan di browser pengunjung.

Arsitekturnya memisahkan tiga hal: **data** (isi portofolio), **logika** (bahasa dan demo adapter), dan **tampilan** (render dan interaksi). Pemisahan ini meniru pola berlapis yang saya pakai di proyek backend, hanya dalam skala kecil.

```mermaid
flowchart TB
    subgraph Browser["Browser pengunjung"]
        direction TB
        HTML["index.html<br/>kerangka dan wadah kosong"]
        CSS["style.css<br/>token desain, tema, tata letak"]

        subgraph Tampilan["Lapisan tampilan"]
            APP["app.js<br/>render, filter, dialog,<br/>command palette"]
        end

        subgraph Logika["Lapisan logika (tanpa DOM)"]
            I18N["i18n.js<br/>teks dua bahasa"]
            DEMO["adapter-demo.js<br/>registry, adapter,<br/>validasi, hash"]
        end

        subgraph Data["Lapisan data"]
            DATA["data.js<br/>profil, proyek, pengalaman"]
        end

        LS[("localStorage<br/>pilihan tema dan bahasa")]
    end

    GH["GitHub REST API<br/>/users/{user}/repos"]
    PAGES["GitHub Pages<br/>hosting file statis"]

    PAGES -- "mengirim file" --> HTML
    HTML --> CSS
    HTML --> APP
    APP --> I18N
    APP --> DEMO
    APP --> DATA
    APP <--> LS
    APP -- "fetch (hanya baca)" --> GH
```

## 2. Komponen

| File | Tanggung jawab | Bergantung pada |
|---|---|---|
| `index.html` | Kerangka halaman dan urutan pemuatan skrip | Semua file di bawah |
| `assets/css/style.css` | Token desain, tema gelap dan terang, tata letak responsif | Tidak ada |
| `assets/js/data.js` | Menyimpan seluruh isi portofolio sebagai satu objek `PORTFOLIO` | Tidak ada |
| `assets/js/i18n.js` | Menyimpan teks antarmuka dan memilih bahasa aktif | Tidak ada |
| `assets/js/adapter-demo.js` | Logika demo: `AdapterRegistry`, dua adapter, `DataQualityService`, hash, `ingest()` | Web Crypto API |
| `assets/js/app.js` | Menggambar setiap bagian dan menangani klik serta keyboard | Tiga file JS di atas |
| `tests/run-tests.mjs` | Memeriksa data, teks dua bahasa, dan logika demo | Node.js |

Aturan ketergantungan: `app.js` boleh memakai file lain, tetapi `data.js`, `i18n.js`, dan `adapter-demo.js` tidak saling memakai dan tidak menyentuh DOM. Karena itu ketiganya bisa diuji lewat Node.js tanpa browser.

## 3. Alur saat halaman dibuka

1. Browser memuat `index.html`. Skrip kecil di `<head>` langsung memasang tema supaya halaman tidak berkedip.
2. Empat file JavaScript dimuat berurutan: `data.js`, `i18n.js`, `adapter-demo.js`, lalu `app.js`.
3. `start()` di `app.js` membaca bahasa tersimpan, lalu `renderAll()` menggambar semua bagian dari objek `PORTFOLIO`.
4. Demo adapter dijalankan sekali dengan payload contoh.
5. `loadRepos()` mengambil daftar repository dari GitHub API tanpa menghalangi tampilan. Jika gagal, bagian itu menampilkan pesan dan link profil.

Saat bahasa diganti, `renderAll()` dipanggil lagi. Data tidak diambil ulang karena daftar repository sudah disimpan di variabel `repoCache`.

## 4. Demo adapter dan hubungannya dengan Flowbeat

Demo di halaman depan menulis ulang inti backend Flowbeat dalam JavaScript. Tabel berikut memetakan keduanya.

| Konsep | Flowbeat (Laravel 11) | Demo di website ini |
|---|---|---|
| Pintu masuk | `POST /api/v1/ingest` | Fungsi `ingest(payload)` |
| Pemilihan adapter | `AdapterRegistry` dengan content-based routing | Kelas `AdapterRegistry`, metode `resolve()` |
| Pemetaan | Adapter per bentuk payload ke Canonical Data Model | `RecordsArrayAdapter` dan `LatestRecordAdapter` |
| Validasi | `DataQualityService`, anomali dicatat | Objek `DataQualityService`, metode `check()` |
| Deduplikasi | Hash SHA-256, disimpan di database | Hash SHA-256 lewat Web Crypto, berlaku per permintaan |
| Penyimpanan | MySQL | Tidak ada, hasil hanya ditampilkan |

Rentang validasi di demo (sistolik 40 sampai 300, diastolik 20 sampai 250, denyut 20 sampai 250, sistolik harus lebih besar dari diastolik, waktu tidak boleh di masa depan) mengikuti aturan di backend. Angka pada payload contoh adalah data ilustrasi.

## 5. Keputusan desain

| Keputusan | Alasan | Konsekuensi |
|---|---|---|
| Tanpa framework dan tanpa build | Portofolio hanya satu halaman. Framework menambah langkah instalasi tanpa manfaat sepadan | Render ditulis manual dengan fungsi `el()` |
| Skrip klasik, bukan ES module | ES module diblokir browser saat halaman dibuka lewat `file://`. Dengan skrip klasik, klik dua kali `index.html` tetap berjalan | Setiap file memakai satu nama global (`PORTFOLIO`, `I18n`, `AdapterDemo`) |
| Isi di `data.js`, bukan di HTML | Menambah proyek tidak perlu menyentuh tampilan, dan isi bisa diuji | Halaman kosong jika JavaScript dimatikan |
| Teks isi berbentuk `{ id, en }` | Dua bahasa selalu berdampingan sehingga sulit terlewat | File data lebih panjang |
| Elemen `<dialog>` bawaan | Fokus terkunci dan tombol Esc sudah diurus browser | Butuh browser dua tahun terakhir |
| Daftar repository dari API, bukan ditulis manual | Selalu mengikuti akun GitHub | Bergantung pada layanan luar, sehingga perlu penanganan gagal |
| Logika demo dipisah dari DOM | Bisa diuji lewat Node.js | Perlu satu baris `module.exports` di akhir file |

## 6. Keamanan dan privasi

- **XSS.** Semua teks, termasuk nama dan deskripsi repository dari GitHub API, dimasukkan lewat `textContent` di fungsi `el()`. Tidak ada `innerHTML`.
- **Link luar.** Dibuat lewat `externalLink()` yang selalu menambahkan `target="_blank"` dan `rel="noopener noreferrer"`.
- **Masukan demo.** Isi textarea hanya dibaca dengan `JSON.parse` dan tidak pernah dieksekusi.
- **Data pengunjung.** Tidak ada cookie, pelacak, atau formulir. `localStorage` hanya menyimpan pilihan tema dan bahasa.
- **Tanpa rahasia.** Panggilan GitHub API tidak memakai token, sehingga tidak ada kredensial di dalam kode.

## 7. Strategi pengujian

| Jenis | Yang diuji | Cara |
|---|---|---|
| Test data | Setiap proyek lengkap, id unik, link valid, isi dua bahasa terisi | `npm test` bagian A dan B |
| Unit test logika | Pemetaan dua payload ke skema yang sama, penyamaan format waktu, penolakan anomali, deduplikasi | `npm test` bagian C |
| Pemeriksaan tampilan | Tata letak desktop dan HP, tema gelap dan terang, dialog, command palette | Dibuka di browser pada lebar 1280 px dan 390 px |

## 8. Deployment

```mermaid
flowchart LR
    DEV["Laptop<br/>ubah data.js, npm test"]
    REPO["Repository GitHub<br/>branch main"]
    PAGES["GitHub Pages"]
    USER["Pengunjung"]

    DEV -- "git push" --> REPO
    REPO -- "otomatis, 1 sampai 2 menit" --> PAGES
    PAGES -- "HTTPS" --> USER
```

Tidak ada langkah build. GitHub Pages menyajikan isi branch `main` apa adanya. File `.nojekyll` memastikan GitHub tidak memproses file dengan Jekyll.
