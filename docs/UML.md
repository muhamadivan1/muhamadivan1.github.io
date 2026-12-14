# Diagram UML Website Portofolio

Semua diagram ditulis dengan [Mermaid](https://mermaid.js.org), sehingga langsung tampil di GitHub dan mudah diubah karena berupa teks.

## 1. Use Case Diagram

Ada dua aktor. **Pengunjung** adalah perekrut atau user teknis. **Pemilik** adalah saya sebagai pengelola isi. Garis putus-putus menunjukkan hubungan `include`.

```mermaid
flowchart LR
    V(["Pengunjung"])
    O(["Pemilik"])
    G(["GitHub API"])

    subgraph Website["Website Portofolio"]
        direction TB
        UC1(["Lihat profil"])
        UC2(["Coba demo adapter"])
        UC3(["Saring proyek"])
        UC4(["Lihat detail proyek"])
        UC5(["Ganti bahasa"])
        UC6(["Ganti tema"])
        UC7(["Cari lewat command palette"])
        UC8(["Lihat repository terbaru"])
        UC9(["Hubungi pemilik"])
        UC10(["Perbarui isi di data.js"])
        UC11(["Jalankan test"])
        UC12(["Validasi payload"])
    end

    V --- UC1
    V --- UC2
    V --- UC3
    V --- UC4
    V --- UC5
    V --- UC6
    V --- UC7
    V --- UC8
    V --- UC9
    O --- UC10
    O --- UC11
    UC8 --- G

    UC2 -. include .-> UC12
    UC7 -. include .-> UC4
    UC10 -. include .-> UC11
```

## 2. Class Diagram

Menggambarkan kelas dan objek di lapisan logika serta bentuk data utamanya. `App` mewakili kumpulan fungsi di `app.js`.

```mermaid
classDiagram
    class Portfolio {
        +Profile profile
        +Project[] projects
        +Experience[] experience
        +SkillGroup[] skills
    }
    class Project {
        +string id
        +string name
        +string category
        +string status
        +Bilingual tagline
        +Bilingual problem
        +Bilingual solution
        +string[] stack
        +string repo
        +string demo
    }
    class I18n {
        +string lang
        +init()
        +setLang(lang)
        +t(key) string
        +pick(value) string
    }
    class AdapterRegistry {
        -BaseAdapter[] adapters
        +resolve(payload) BaseAdapter
    }
    class BaseAdapter {
        +mapRecord(raw, deviceModel) CanonicalRecord
        +normalizeTime(value) string
    }
    class RecordsArrayAdapter {
        +supports(payload) bool
        +toCanonical(payload) CanonicalRecord[]
    }
    class LatestRecordAdapter {
        +supports(payload) bool
        +toCanonical(payload) CanonicalRecord[]
    }
    class DataQualityService {
        +rules
        +check(record, now) string[]
    }
    class CanonicalRecord {
        +string device_model
        +int systolic
        +int diastolic
        +int pulse
        +bool body_movement
        +bool irregular_heartbeat
        +string measured_at
        +string quality_flag
        +string record_hash
    }
    class GithubProjects {
        +normalizeRepo(repo) Repo
        +isEligible(repo, config) bool
        +categorize(item, config) string
        +scoreItem(item, config, now) Score
        +buildProjectList(curated, repos, config, now) RankedProject[]
        +latestRepos(repos, limit) Repo[]
    }
    class RankingConfig {
        +string[] exclude
        +int minScore
        +int maxVisible
        +KeywordGroup[] profileKeywords
        +weights
        +recency
        +categoryRules
    }
    class App {
        +renderAll()
        +runDemo()
        +openProject(id)
        +openPalette()
        +loadRepos()
        +toggleLang()
        +toggleTheme()
    }

    Portfolio "1" *-- "many" Project
    BaseAdapter <|-- RecordsArrayAdapter
    BaseAdapter <|-- LatestRecordAdapter
    AdapterRegistry o-- BaseAdapter
    BaseAdapter ..> CanonicalRecord : menghasilkan
    DataQualityService ..> CanonicalRecord : memeriksa
    App ..> Portfolio : membaca
    App ..> I18n : memakai
    App ..> AdapterRegistry : memakai
    App ..> DataQualityService : memakai
    App ..> GithubProjects : memakai
    Portfolio "1" *-- "1" RankingConfig
    GithubProjects ..> RankingConfig : membaca
    GithubProjects ..> Project : menggabungkan
```

## 3. Sequence Diagram: mencoba demo adapter

```mermaid
sequenceDiagram
    actor V as Pengunjung
    participant A as app.js
    participant I as ingest()
    participant R as AdapterRegistry
    participant D as Adapter terpilih
    participant Q as DataQualityService

    V->>A: klik "Kirim ke POST /api/v1/ingest"
    A->>A: JSON.parse(isi textarea)
    alt JSON tidak valid
        A-->>V: 400 dan pesan perbaikan
    else JSON valid
        A->>I: ingest(payload)
        I->>R: resolve(payload)
        alt tidak ada adapter yang cocok
            R-->>I: null
            I-->>A: 422 struktur tidak dikenali
        else adapter ditemukan
            R-->>I: adapter
            I->>D: toCanonical(payload)
            D-->>I: daftar rekaman kanonik
            loop setiap rekaman
                I->>Q: check(rekaman)
                Q-->>I: daftar alasan
                alt ada alasan
                    I->>I: masukkan ke rejected
                else lolos
                    I->>I: hitung hash, lewati jika ganda
                end
            end
            I-->>A: status, stored, rejected, data
        end
        A-->>V: tampilkan status dan JSON respons
    end
```

## 4. Sequence Diagram: membuka halaman

```mermaid
sequenceDiagram
    actor V as Pengunjung
    participant B as Browser
    participant A as app.js
    participant L as localStorage
    participant G as GitHub API

    V->>B: buka alamat website
    B->>L: baca tema
    B->>B: pasang tema sebelum halaman digambar
    B->>A: start()
    A->>L: baca bahasa
    A->>A: renderAll() dari data.js
    A->>A: jalankan demo dengan payload contoh
    A-->>V: tampilkan proyek kurasi yang sudah diurutkan
    alt cache sessionStorage masih baru (kurang dari 30 menit)
        A->>A: pakai daftar repository dari cache
    else cache kosong atau kedaluwarsa
        A-)G: GET /users/muhamadivan1/repos?sort=pushed&per_page=100
        G--)A: daftar repository
        A->>A: simpan ke cache
    end
    alt data tersedia
        A->>A: buildProjectList() gabung, skor, urutkan
        A-->>V: bagian Proyek diurutkan berdasarkan relevansi
        A->>A: latestRepos() urutkan berdasarkan waktu push
        A-->>V: enam aktivitas GitHub terbaru
    else gagal atau offline
        A-->>V: Proyek tetap berisi proyek kurasi, Aktivitas menampilkan pesan dan link profil
    end
```

## 5. Activity Diagram: melihat proyek

```mermaid
flowchart TD
    S([Mulai]) --> A[Gulir ke bagian Proyek]
    A --> B{Pakai filter?}
    B -- Ya --> C[Pilih kategori]
    C --> D[Daftar hanya menampilkan kategori itu]
    B -- Tidak --> E[Daftar menampilkan semua proyek]
    D --> F[Klik satu proyek]
    E --> F
    F --> G[Jendela detail terbuka]
    G --> H{Ada link kode atau demo?}
    H -- Ya --> I[Tombol link ditampilkan]
    H -- Tidak --> J[Tombol disembunyikan]
    I --> K{Klik link?}
    K -- Ya --> L[Link dibuka di tab baru]
    K -- Tidak --> M[Tutup dengan Esc atau klik di luar]
    J --> M
    L --> M
    M --> T([Selesai])
```

## 6. State Diagram: command palette

```mermaid
stateDiagram-v2
    [*] --> Tertutup
    Tertutup --> Terbuka : Ctrl+K, tombol "/", atau klik tombol cari
    Terbuka --> Menyaring : mengetik
    Menyaring --> Menyaring : mengetik atau panah atas dan bawah
    Menyaring --> TanpaHasil : tidak ada yang cocok
    TanpaHasil --> Menyaring : ubah kata kunci
    Terbuka --> Tertutup : Esc atau klik di luar
    Menyaring --> Tertutup : Esc atau klik di luar
    TanpaHasil --> Tertutup : Esc atau klik di luar
    Terbuka --> Menjalankan : Enter atau klik
    Menyaring --> Menjalankan : Enter atau klik
    Menjalankan --> Tertutup : perintah dijalankan
```

## 7. Deployment Diagram

```mermaid
flowchart LR
    subgraph Laptop["Laptop pemilik"]
        SRC["Folder proyek<br/>Git"]
    end
    subgraph GitHub["GitHub"]
        REPO["Repository<br/>branch main"]
        PAGES["GitHub Pages<br/>server file statis"]
        API["GitHub REST API"]
    end
    subgraph Client["Perangkat pengunjung"]
        BROWSER["Browser<br/>menjalankan HTML, CSS, JS"]
    end

    SRC -- "git push (HTTPS)" --> REPO
    REPO -- "publikasi otomatis" --> PAGES
    PAGES -- "HTTPS" --> BROWSER
    BROWSER -- "fetch daftar repository" --> API
```

## 8. Tambahan versi 2.0

### 8.1 Class Diagram: Starting XI

```mermaid
classDiagram
    class TechStack {
        <<module>>
        +extractTechSection(markdown) string
        +parseBadge(alt, url) TechItem
        +parseTechStack(markdown) Stack
        +roleOfCategory(name) string
        +buildFormation(stack) Formation
        +initials(name) string
        +countTech(stack) number
    }
    class Stack {
        +Category[] categories
        +string[] recent
    }
    class Category {
        +string name
        +TechItem[] items
    }
    class TechItem {
        +string name
        +string color
        +string logo
        +string logoColor
    }
    class Player {
        +string category
        +string role
        +boolean isNew
    }
    class Formation {
        +Player gk
        +Player[] def
        +Player[] mid
        +Player[] fwd
        +Category[] bench
    }
    TechItem <|-- Player
    Stack "1" *-- "many" Category
    Category "1" *-- "many" TechItem
    Formation "1" o-- "11" Player
    TechStack ..> Stack : membuat
    TechStack ..> Formation : membuat
```

### 8.2 Sequence Diagram: menyusun Starting XI

```mermaid
sequenceDiagram
    autonumber
    actor V as Pengunjung
    participant A as app.js
    participant C as sessionStorage
    participant R as raw.githubusercontent.com
    participant T as TechStack
    participant D as data.js

    V->>A: membuka halaman
    A->>T: buildFormation(techStackFallback)
    A-->>V: lapangan terisi dari cadangan
    A->>C: baca profile-readme-v1
    alt cache masih baru (kurang dari 30 menit)
        C-->>A: teks README
    else belum ada atau kedaluwarsa
        A->>R: GET README.md
        alt berhasil
            R-->>A: teks README
            A->>C: simpan
        else gagal
            R--xA: galat jaringan
        end
    end
    A->>T: parseTechStack(teks)
    alt ada teknologi
        A->>T: buildFormation(hasil)
        A-->>V: lapangan dan cadangan dari README
    else kosong
        A->>D: tetap pakai techStackFallback
        A-->>V: keterangan "susunan terakhir yang tersimpan"
    end
    V->>A: klik pemain
    A-->>V: kartu pemain (posisi, peran, kategori)
```

### 8.3 State Diagram: gaya baca

```mermaid
stateDiagram-v2
    [*] --> Umum: kunjungan pertama
    [*] --> Teknis: pilihan tersimpan = tech
    Umum --> Teknis: klik Teknis
    Teknis --> Umum: klik Umum
    note right of Umum: kartu proyek memakai kolom plain
    note right of Teknis: kartu proyek memakai tagline teknis
```

## 9. Tambahan versi 2.1

### 9.1 Class Diagram: pin dan status proyek

```mermaid
classDiagram
    class GithubProjects {
        <<module>>
        +STATUSES string[]
        +statusOf(item) string
        +pinIndexOf(item, pinned) number
        +compareProjects(a, b) number
        +countBy(projects, field) Object
        +buildProjectList(curated, repos, config, now) RankedProject[]
    }
    class Ranking {
        +string[] pinned
        +string[] exclude
        +number maxVisible
        +number minScore
    }
    class RankedProject {
        +string id
        +string name
        +string category
        +string status
        +boolean pinned
        +number pinIndex
        +number score
        +string[] reasons
    }
    GithubProjects ..> Ranking : membaca
    GithubProjects ..> RankedProject : membuat
```

### 9.2 Activity Diagram: menyaring proyek

```mermaid
flowchart TD
    A([Pengunjung membuka bagian Proyek]) --> B[Proyek yang di-pin tampil paling atas]
    B --> C{Pilih filter?}
    C -- kategori --> D[activeFilter diganti]
    C -- status --> E[activeStatus diganti]
    C -- tidak --> H
    D --> F[Kartu disaring dengan kedua filter]
    E --> F
    F --> G[Angka di setiap tombol dihitung ulang]
    G --> H[Klik kartu untuk membuka detail]
    H --> I[Detail menampilkan status, kategori, pin, dan tanggal push]
    I --> J([Selesai])
```
