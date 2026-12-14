# Model Data Website Portofolio

Website ini tidak memakai database. Semua data berbentuk objek JavaScript:

- **Data kurasi** ditulis tangan di `assets/js/data.js` sebagai satu objek `PORTFOLIO`.
- **Data GitHub** diambil saat halaman dibuka, lalu dinormalisasi oleh `github-projects.js`.
- **Pilihan pengunjung** (tema dan bahasa) disimpan di `localStorage`, dan daftar repository disimpan sementara di `sessionStorage`.

## 1. Entity Relationship Diagram

```mermaid
erDiagram
    PORTFOLIO ||--|| PROFILE : memiliki
    PORTFOLIO ||--|{ PROJECT : memiliki
    PORTFOLIO ||--|| RANKING_CONFIG : memiliki
    PORTFOLIO ||--|{ EXPERIENCE : memiliki
    PORTFOLIO ||--|{ SKILL_GROUP : memiliki
    PORTFOLIO ||--|{ EDUCATION : memiliki
    PORTFOLIO ||--|{ CERTIFICATION : memiliki
    RANKING_CONFIG ||--|{ KEYWORD_GROUP : berisi
    RANKING_CONFIG ||--|{ CATEGORY_RULE : berisi
    PROJECT |o--o| GITHUB_REPO : "dicocokkan lewat repoName"
    PROJECT ||--|| RANKED_PROJECT : menjadi
    GITHUB_REPO ||--o| RANKED_PROJECT : "menjadi (jika lolos saringan)"

    PROFILE {
        string name
        string degree
        bilingual headline
        bilingual summary
        string email
        string github
        string githubUser
        string linkedin
        string cv
    }
    PROJECT {
        string id PK
        string name
        string repoName FK
        int boost
        string category
        string status
        string year
        bilingual tagline
        bilingual problem
        bilingual solution
        bilingual role
        bilingual_list highlights
        string_list stack
        string repo
        string demo
    }
    GITHUB_REPO {
        string repoName PK
        string descriptionText
        string language
        string_list topics
        int stars
        string homepage
        string url
        bool fork
        bool archived
        datetime createdAt
        datetime pushedAt
    }
    RANKED_PROJECT {
        string id PK
        string source
        string category
        int score
        string_list reasons
    }
    RANKING_CONFIG {
        string_list exclude
        string portfolioTopic
        string featuredTopic
        string hideTopic
        int maxVisible
        int minScore
        object weights
        object_list recency
        string defaultCategory
    }
    KEYWORD_GROUP {
        int weight
        string_list keywords
    }
    CATEGORY_RULE {
        string category
        string_list keywords
    }
    EXPERIENCE {
        string period
        bilingual role
        string org
        bilingual_list points
    }
    SKILL_GROUP {
        bilingual group
        string_list items
    }
    EDUCATION {
        string period
        bilingual title
        string org
        bilingual note
    }
    CERTIFICATION {
        string year
        string title
        string org
    }
```

`bilingual` berarti objek `{ id: "...", en: "..." }`. `bilingual_list` berarti `{ id: [...], en: [...] }` dengan jumlah butir yang sama.

## 2. Kamus data: PROJECT

| Kolom | Tipe | Wajib | Aturan | Contoh |
|---|---|---|---|---|
| `id` | teks | Ya | Unik, huruf kecil, tanpa spasi | `"flowbeat"` |
| `name` | teks | Ya | Nama tampilan | `"Flowbeat"` |
| `repoName` | teks | Ya | Nama repository GitHub, atau `""` jika belum ada | `"flowbeat-tesis"` |
| `boost` | bilangan bulat | Ya | 0 sampai 40 | `40` |
| `category` | teks | Ya | `backend`, `web`, `data`, atau `ai` | `"backend"` |
| `status` | teks | Ya | `done`, `active`, atau `prototype` | `"done"` |
| `year` | teks | Ya | Tahun atau rentang tahun | `"2025 - 2026"` |
| `tagline` | bilingual | Ya | Satu kalimat | |
| `problem`, `solution`, `role` | bilingual | Ya | Satu paragraf | |
| `highlights` | bilingual_list | Ya | Jumlah butir sama di kedua bahasa | |
| `stack` | daftar teks | Ya | Minimal satu | `["Laravel 11", "MySQL"]` |
| `repo` | teks | Ya | `""` atau diawali `https://`. Ditimpa link GitHub jika `repoName` cocok | |
| `demo` | teks | Ya | `""` atau diawali `https://`. Jika kosong, diisi kolom Website repository | |
| `hidden` | boolean | Tidak | `true` untuk menyembunyikan sementara | `true` |

Semua aturan bertanda "Ya" diperiksa oleh `npm test` bagian A.

## 3. Kamus data: GITHUB_REPO

Diambil dari respons `GET /users/{username}/repos`, lalu disederhanakan oleh `normalizeRepo()`.

| Kolom | Asal di respons GitHub | Dipakai untuk |
|---|---|---|
| `repoName` | `name` | Mencocokkan dengan `PROJECT.repoName`, nama tampilan |
| `descriptionText` | `description` | Kalimat ringkas, syarat tampil, pencocokan kata kunci |
| `language` | `language` | Kolom teknologi, pencocokan kata kunci |
| `topics` | `topics` | Penanda (`portfolio`, `featured`, `hide-portfolio`, `category-*`, `status-*`) dan kata kunci |
| `stars` | `stargazers_count` | Komponen skor |
| `homepage` | `homepage` | Tombol demo |
| `url` | `html_url` | Tombol lihat kode |
| `fork`, `archived` | `fork`, `archived` | Saringan |
| `createdAt`, `pushedAt` | `created_at`, `pushed_at` | Tahun tampil, skor keaktifan, urutan Aktivitas |

## 4. Kamus data: RANKED_PROJECT

Hasil akhir `buildProjectList()` yang dipakai tampilan. Isinya semua kolom PROJECT (untuk proyek kurasi) atau GITHUB_REPO (untuk repository otomatis), ditambah:

| Kolom | Isi |
|---|---|
| `source` | `curated` (dari `data.js`) atau `github` (otomatis) |
| `category` | Kategori akhir untuk filter |
| `score` | Total skor, dasar pengurutan |
| `reasons` | Rincian skor, misalnya `"+40 kurasi"` dan `"+8 ada demo"` |

## 5. Penyimpanan di browser

| Kunci | Tempat | Isi | Masa berlaku |
|---|---|---|---|
| `theme` | `localStorage` | `"dark"` atau `"light"` | Sampai dihapus pengunjung |
| `lang` | `localStorage` | `"id"` atau `"en"` | Sampai dihapus pengunjung |
| `read` | `localStorage` | `"plain"` (Umum) atau `"tech"` (Teknis) | Sampai dihapus pengunjung |
| `github-repos-v2` | `sessionStorage` | `{ time, value }`, respons GitHub API | 30 menit, atau sampai tab ditutup |
| `profile-readme-v1` | `sessionStorage` | `{ time, value }`, teks README profil | 30 menit, atau sampai tab ditutup |

Tidak ada data pengunjung yang dikirim ke server mana pun.

## 6. Tambahan versi 2

### Kolom baru di PROJECT

| Kolom | Tipe | Wajib | Keterangan |
|---|---|---|---|
| `plain` | `{ id, en }` | ya (proyek kurasi) | Penjelasan satu sampai dua kalimat untuk pembaca awam, dipakai di mode Umum dan kotak "Dengan bahasa sederhana" |

### Kolom baru di PROFILE

| Kolom | Tipe | Keterangan |
|---|---|---|
| `role` | `{ id, en }` | Jabatan yang tampil di bawah nama |
| `plain` | `{ id, en }` | Satu kalimat untuk pengunjung awam di hero |
| `facts` | `[{ value, label: { id, en } }]` | Angka singkat di hero, sesuai CV |
| `offPitch` | `{ id, en }` | Sisi personal di bagian kontak |
| `profileReadme` | `string` | Alamat raw README profil GitHub, sumber Starting XI |

### PUBLICATION

| Kolom | Tipe | Keterangan |
|---|---|---|
| `year` | `string` | Tahun terbit |
| `type` | `"book"` atau `"article"` | Label di daftar |
| `title` | `string` | Judul asli, tidak diterjemahkan |
| `venue` | `string` | Jurnal, prosiding, atau penerbit |
| `url` | `string` | DOI atau tautan, `""` bila belum ada |

### TECH_STACK (hasil `TechStack.parseTechStack`)

```mermaid
erDiagram
    TECH_STACK ||--|{ TECH_CATEGORY : "berisi"
    TECH_CATEGORY ||--|{ TECH_ITEM : "berisi"
    TECH_STACK {
        string_array recent "nama dari baris Recently picked up"
    }
    TECH_CATEGORY {
        string name "contoh: Languages, Backend & APIs"
    }
    TECH_ITEM {
        string name "alt badge, contoh: Python"
        string color "hex dari URL badge, contoh: 3776AB"
        string logo "slug Simple Icons, contoh: python"
        string logoColor "warna ikon"
    }
```

`PORTFOLIO.techStackFallback` memakai bentuk yang sama dan dipakai bila README tidak terbaca.

### PLAYER (hasil `TechStack.buildFormation`)

Setiap pemain adalah TECH_ITEM ditambah `category` (kategori README), `role` (`language`, `backend`, `frontend`, `data`, `database`, `testing`, `devops`, `tools`, `ai`), dan `isNew` (ada di daftar `recent`). Formasi berbentuk `{ gk, def[4], mid[3], fwd[3], bench[{ name, items }] }`.

## 7. Tambahan versi 2.1

### Nilai yang diizinkan di PROJECT

| Kolom | Nilai |
|---|---|
| `category` | `backend` (Backend dan API), `energy` (Sistem kelistrikan), `ai` (AI dan AIOps), `data` (Data dan analitik), `app` (Aplikasi web dan mobile) |
| `status` | `done` (Selesai), `active` (Dikembangkan), `prototype` (Prototipe), `learning` (Proyek belajar), `archived` (Diarsipkan) |

### Kolom baru di RANKING

| Kolom | Tipe | Keterangan |
|---|---|---|
| `pinned` | `string[]` | Nama repository atau id proyek, urut seperti pin di profil GitHub |

### Kolom baru di RANKED_PROJECT

| Kolom | Tipe | Keterangan |
|---|---|---|
| `pinned` | `boolean` | `true` bila proyek ada di `ranking.pinned` |
| `pinIndex` | `number` | Posisi di daftar pin mulai dari 0, atau -1 |
| `status` | `string` | Hasil `GithubProjects.statusOf`, salah satu nilai di atas atau `""` |
| `archived` | `boolean` | Diambil dari GitHub untuk proyek kurasi yang repository-nya ditemukan |

### Kolom PUBLICATION (menggantikan versi 2.0)

| Kolom | Tipe | Keterangan |
|---|---|---|
| `doi` | `string` | Nomor DOI tanpa `https://doi.org/`, misalnya `10.1109/ICE3IS62977.2024.10775905`. Tautan dibuat otomatis |
| `isbn` | `string` | ISBN-13 dengan tanda hubung, untuk buku. Digit terakhirnya diperiksa oleh test |
| `url` | `string` | Dipakai hanya bila tidak ada DOI, misalnya halaman penerbit buku |
