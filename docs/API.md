# Dokumentasi API

Website ini tidak punya backend sendiri. Ada dua jenis antarmuka yang perlu didokumentasikan:

1. **API eksternal** yang dipanggil website, yaitu GitHub REST API.
2. **API internal**, yaitu fungsi publik di modul JavaScript yang dipakai antar file dan diuji oleh `npm test`.

## 1. API eksternal: GitHub REST API

### Daftar repository publik

```
GET https://api.github.com/users/{username}/repos?sort=pushed&per_page=100
```

| Bagian | Nilai |
|---|---|
| Dipanggil oleh | `loadRepos()` di `assets/js/app.js` |
| `username` | `PORTFOLIO.profile.githubUser`, saat ini `muhamadivan1` |
| `sort=pushed` | Urut dari yang terakhir di-push |
| `per_page=100` | Maksimal 100 repository dalam satu permintaan |
| Autentikasi | Tidak ada. Hanya repository publik yang terbaca |
| Batas permintaan | Tanpa autentikasi, GitHub membatasi per alamat IP, sekitar 60 permintaan per jam ([dokumentasi GitHub](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api)) |
| Cache | Hasil disimpan 30 menit di `sessionStorage`, jadi satu pengunjung biasanya hanya memakai satu permintaan |

Contoh potongan respons (hanya kolom yang dipakai):

```json
[
  {
    "name": "rekap-lamaran",
    "description": "Aplikasi web dwibahasa untuk mencatat dan memantau lamaran kerja",
    "language": "JavaScript",
    "topics": ["javascript", "portfolio"],
    "stargazers_count": 1,
    "homepage": "https://muhamadivan1.github.io/rekap-lamaran/",
    "html_url": "https://github.com/muhamadivan1/rekap-lamaran",
    "fork": false,
    "archived": false,
    "created_at": "2026-11-15T00:00:00Z",
    "pushed_at": "2026-11-17T04:00:00Z"
  }
]
```

Penanganan hasil:

| Kondisi | Perilaku website |
|---|---|
| `200 OK` | Bagian Proyek disusun ulang berdasarkan skor, Aktivitas diisi 6 repository terbaru |
| Kode selain 2xx (misalnya `403` karena batas permintaan) | Proyek tetap berisi proyek kurasi, Aktivitas menampilkan pesan dan link profil |
| Tidak ada internet | Sama seperti baris di atas |

## 2. API internal

### `github-projects.js` (objek global `GithubProjects`)

| Fungsi | Masukan | Keluaran | Keterangan |
|---|---|---|---|
| `buildProjectList(curated, rawRepos, config, now?)` | `PORTFOLIO.projects`, respons GitHub atau `null`, `PORTFOLIO.ranking`, tanggal acuan | Daftar `RANKED_PROJECT` terurut | Fungsi utama. `rawRepos = null` berarti hanya proyek kurasi |
| `scoreItem(item, config, now?)` | Satu proyek | `{ score, reasons }` | Rincian skor bisa dibaca manusia |
| `categorize(item, config)` | Satu proyek | `"backend"`, `"web"`, `"data"`, atau `"ai"` | Topik `category-*` selalu menang |
| `isEligible(repo, config)` | Repository yang sudah dinormalisasi | `true` atau `false` | Saringan fork, arsip, exclude, `hide-portfolio`, tanpa deskripsi |
| `normalizeRepo(repo)` | Satu objek respons GitHub | `GITHUB_REPO` | Lihat [DATA_MODEL.md](DATA_MODEL.md) |
| `latestRepos(rawRepos, limit?)` | Respons GitHub | Daftar repository | Untuk bagian Aktivitas, urut waktu push, tanpa fork |

Rumus skor:

```
skor = boost
     + min(jumlah bobot kata kunci yang cocok, relevanceMax)
     + featuredTopic jika bertopik featured
     + portfolioTopic jika bertopik portfolio
     + description jika ada deskripsi
     + demo jika ada demo
     + min(bintang × perStar, starsMax)
     + poin keaktifan (berdasarkan hari sejak push terakhir)
```

Semua angka di atas diatur di `PORTFOLIO.ranking`.

### `adapter-demo.js` (objek global `AdapterDemo`)

Meniru endpoint `POST /api/v1/ingest` pada proyek tesis Flowbeat.

| Fungsi | Masukan | Keluaran |
|---|---|---|
| `ingest(payload, now?)` | Objek JSON payload tensimeter | `Promise<{ status, body }>` |
| `DataQualityService.check(record, now?)` | Satu rekaman kanonik | Daftar alasan penolakan, kosong jika lolos |

Kontrak respons `ingest()`:

| Status | Kapan | Isi `body` |
|---|---|---|
| `201` | Minimal satu rekaman tersimpan | `adapter`, `stored`, `rejected`, `processing_ms`, `data`, `anomalies` |
| `422` | Semua rekaman ditolak | Sama seperti di atas, `stored` bernilai 0 |
| `422` | Tidak ada adapter yang mengenali payload | `message` |

Status `400` untuk JSON yang tidak valid dibuat oleh `runDemo()` di `app.js`, bukan oleh `ingest()`.

### `i18n.js` (objek global `I18n`)

| Fungsi | Keterangan |
|---|---|
| `I18n.t(key)` | Teks antarmuka sesuai bahasa aktif |
| `I18n.pick(value)` | Memilih `value.id` atau `value.en` |
| `I18n.setLang(lang)` | Mengganti bahasa dan menyimpannya di `localStorage` |

## 3. Tambahan versi 2.0

### README profil GitHub (raw)

```http
GET https://raw.githubusercontent.com/muhamadivan1/muhamadivan1/main/README.md
```

Mengembalikan teks markdown. Bukan GitHub API, jadi tidak memakan kuota 60 permintaan per jam. Yang dibaca hanya teks di antara `<!-- TECH-STACK:START -->` dan `<!-- TECH-STACK:END -->`:

```markdown
**Languages**<br>
![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)

🆕 **Recently picked up:** Rust
```

### Ikon teknologi

```http
GET https://cdn.simpleicons.org/{slug}/{warna}
```

`slug` diambil dari parameter `logo` di URL badge. Bila gagal dimuat, website menampilkan inisial nama.

### `tech-stack.js` (objek global `TechStack`)

| Fungsi | Masukan | Keluaran |
|---|---|---|
| `extractTechSection(markdown)` | Teks README | Teks bagian tech stack, dari penanda atau dari judul "Tech stack" |
| `parseBadge(alt, url)` | Teks alt dan URL badge | `{ name, color, logo, logoColor }` |
| `parseTechStack(markdown)` | Teks README | `{ categories: [{ name, items }], recent: [] }` |
| `roleOfCategory(name)` | Nama kategori README | `language`, `backend`, `frontend`, `data`, `database`, `testing`, `devops`, `tools`, atau `ai` |
| `buildFormation(stack)` | Hasil `parseTechStack` | `{ gk, def, mid, fwd, bench }` |
| `initials(name)` | Nama teknologi | Dua huruf, contoh `"FA"` untuk FastAPI |
| `countTech(stack)` | Hasil `parseTechStack` | Jumlah teknologi |

## 4. Tambahan versi 2.1: `GithubProjects`

| Fungsi atau konstanta | Masukan | Keluaran |
|---|---|---|
| `STATUSES` | | `["done", "active", "prototype", "learning", "archived"]` |
| `statusOf(item)` | Proyek kurasi atau repo | Status dari `data.js`, lalu arsip GitHub, lalu topik `status-xxx`, atau `""` |
| `pinIndexOf(item, pinned)` | Proyek dan `ranking.pinned` | Posisi pin mulai dari 0, atau -1. Tidak membedakan huruf besar dan kecil |
| `compareProjects(a, b)` | Dua proyek terskor | Angka untuk `Array.sort`: pin, lalu skor, lalu tanggal push, lalu nama |
| `countBy(projects, field)` | Daftar proyek dan nama kolom | Jumlah per nilai, misalnya `{ done: 9, active: 4 }` |

`buildProjectList` kini juga mengisi `pinned`, `pinIndex`, dan `status` di setiap proyek.

### Topik GitHub untuk status

| Topik | Status |
|---|---|
| `status-done` | Selesai |
| `status-active` | Dikembangkan |
| `status-prototype` | Prototipe |
| `status-learning` | Proyek belajar |
| `status-archived` | Diarsipkan (atau arsipkan repository di GitHub) |
