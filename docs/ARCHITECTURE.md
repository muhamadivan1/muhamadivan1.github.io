# Arsitektur Website Portofolio

Dokumen terkait: [UML](UML.md) untuk diagram perangkat lunak, [BPMN](BPMN.md) untuk proses bisnis, [model data](DATA_MODEL.md) untuk struktur data, dan [API](API.md) untuk kontrak antarmuka.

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
            GP["github-projects.js<br/>gabung kurasi + repo,<br/>skor relevansi"]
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
    APP --> GP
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
| `assets/js/github-projects.js` | Menggabungkan proyek kurasi dengan repository GitHub, memberi kategori dan skor, mengurutkan | Tidak ada |
| `assets/js/tech-stack.js` | Membaca bagian tech stack dari README profil dan menyusun formasi 4-3-3 | Tidak ada |
| `assets/js/app.js` | Menggambar setiap bagian dan menangani klik serta keyboard | Empat file JS di atas |
| `tests/run-tests.mjs` | Memeriksa data, teks dua bahasa, dan logika demo | Node.js |

Aturan ketergantungan: `app.js` boleh memakai file lain, tetapi `data.js`, `i18n.js`, `adapter-demo.js`, `github-projects.js`, dan `tech-stack.js` tidak saling memakai dan tidak menyentuh DOM. Karena itu ketiganya bisa diuji lewat Node.js tanpa browser.

## 3. Alur saat halaman dibuka

1. Browser memuat `index.html`. Skrip kecil di `<head>` langsung memasang tema supaya halaman tidak berkedip.
2. Empat file JavaScript dimuat berurutan: `data.js`, `i18n.js`, `adapter-demo.js`, lalu `app.js`.
3. `start()` di `app.js` membaca bahasa tersimpan, lalu `renderAll()` menggambar semua bagian dari objek `PORTFOLIO`.
4. Demo adapter dijalankan sekali dengan payload contoh.
5. Bagian Proyek langsung menampilkan proyek kurasi yang sudah diurutkan, tanpa menunggu internet.
6. `loadRepos()` mengambil hingga 100 repository dalam **satu** permintaan GitHub API, atau memakai cache `sessionStorage` jika umurnya kurang dari 30 menit.
7. Hasilnya dipakai dua kali: `buildProjectList()` menyusun ulang bagian Proyek berdasarkan skor relevansi, dan `latestRepos()` mengisi Aktivitas GitHub terbaru berdasarkan waktu push.
8. Jika permintaan gagal, bagian Proyek tetap berisi proyek kurasi dan bagian Aktivitas menampilkan pesan beserta link profil.

Saat bahasa diganti, `renderAll()` dipanggil lagi tanpa mengambil ulang data.

## 3a. Pengurutan proyek

```mermaid
flowchart LR
    C["Proyek kurasi<br/>data.js"] --> M["Gabung<br/>cocokkan repoName"]
    R["Repository publik<br/>GitHub API"] --> F["Saring<br/>fork, arsip, exclude,<br/>tanpa deskripsi"] --> M
    M --> S["Skor<br/>kurasi + relevansi profil<br/>+ topik + bukti + keaktifan"]
    S --> T{"Repo otomatis<br/>skor >= minScore?"}
    T -- ya --> O["Urutkan: pin dulu,<br/>lalu skor terbesar"]
    T -- tidak --> X["Tidak tampil"]
    O --> V["8 teratas tampil,<br/>sisanya lewat Tampilkan semua"]
```

Skor dibuat transparan: setiap proyek membawa daftar `reasons`, misalnya `+40 kurasi | +35 relevan (api, laravel, canonical)`. Tabelnya muncul di Console saat alamat diberi `?ranking`. Semua bobot ada di `PORTFOLIO.ranking`, sehingga urutan bisa disetel tanpa mengubah kode.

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
| Proyek diurutkan dengan skor berbasis aturan, bukan model AI | Hasilnya bisa dijelaskan, diuji, dan disetel dari satu file | Kata kunci profil perlu dirawat saat fokus karier berubah |
| Satu permintaan API untuk dua bagian, ditambah cache 30 menit | Batas GitHub API tanpa login adalah 60 permintaan per jam per alamat IP | Repository baru bisa terlambat tampil hingga 30 menit bagi pengunjung yang sama |
| Repository otomatis butuh deskripsi dan skor minimum | Repository latihan atau yang belum siap tidak ikut tampil | Repository bagus tanpa deskripsi tidak tampil sampai deskripsinya diisi |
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
| Unit test pengurutan | Urutan skor, penyaringan, penggabungan tanpa duplikat, topik penanda, kategori, data GitHub gagal diambil | `npm test` bagian D dengan `tests/fixtures/github-repos.json` |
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

## 9. Tambahan versi 2.0: Starting XI dari README profil

```mermaid
flowchart LR
    subgraph Repos["Repository publik"]
        R1["pantau-distribusi<br/>requirements.txt, package.json"]
        R2["gerbang-telemetri<br/>go.mod"]
        R3["repo baru<br/>Cargo.toml"]
    end
    subgraph Profil["Repo profil muhamadivan1"]
        GA["GitHub Action harian<br/>update_tech_stack.py"]
        MD["README.md<br/>TECH-STACK:START ... END"]
    end
    subgraph Web["Website portofolio"]
        F["fetch raw README"]
        P["TechStack.parseTechStack"]
        B["TechStack.buildFormation"]
        UI["Papan taktik + cadangan"]
        FB[("techStackFallback<br/>di data.js")]
    end
    R1 --> GA
    R2 --> GA
    R3 --> GA
    GA -- "commit bila berubah" --> MD
    MD -- "raw.githubusercontent.com" --> F --> P --> B --> UI
    FB -. "bila README gagal" .-> B
```

Keputusan desain:

| Keputusan | Alasan |
|---|---|
| Website membaca README profil, bukan memanggil `/languages` setiap repo | Satu permintaan saja dan tidak memakai kuota GitHub API. Deteksi berat (manifest, file penanda) sudah dikerjakan GitHub Action di repo profil |
| Formasi disusun oleh fungsi murni tanpa DOM | Bisa diuji lewat Node.js dengan salinan README |
| Warna dan logo diambil dari URL badge shields.io di README | Satu sumber kebenaran: warna di website sama dengan di profil GitHub |
| Ikon dari Simple Icons dengan inisial sebagai cadangan | Ikon yang tidak tersedia (misalnya IBM) tetap tampil rapi |
| Gaya baca diatur atribut `data-read` di `<html>` | Teks statis cukup disembunyikan lewat CSS, teks dinamis dipilih di JavaScript |

## 10. Tambahan versi 2.1: pin, status, dan kategori

```mermaid
flowchart LR
    D["data.js<br/>ranking.pinned"] --> P["pinIndexOf<br/>posisi pin atau -1"]
    S["status di data.js<br/>arsip GitHub<br/>topik status-xxx"] --> ST["statusOf<br/>status seragam"]
    P --> C["compareProjects<br/>pin dulu, lalu skor,<br/>lalu tanggal push"]
    ST --> F["Filter kategori + status<br/>di app.js"]
    C --> F --> K["Kartu dengan label<br/>status dan Disematkan"]
```

| Keputusan | Alasan |
|---|---|
| Daftar pin ditulis manual di `data.js` | GitHub REST API tanpa login tidak menyediakan daftar pin. Daftar pin hanya ada di GraphQL API yang wajib memakai token, dan token tidak boleh ditaruh di website statis |
| Pin bisa memakai nama repository atau id proyek | Proyek yang belum punya repository tetap bisa disematkan |
| Status punya satu sumber kebenaran (`GithubProjects.STATUSES`) | `app.js` dan test memakai daftar yang sama, jadi tidak ada label yang tertinggal saat status baru ditambah |
| Test memeriksa nama global antar file | Semua file dimuat sebagai `<script>` biasa dan berbagi ruang nama global. Saat pengembangan, `statusOf` di `app.js` sempat menimpa `statusOf` di `github-projects.js`, sehingga semua status kosong. Test ini mencegah kesalahan serupa |
