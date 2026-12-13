/**
 * data.js
 * ---------------------------------------------------------------------------
 * SATU-SATUNYA tempat isi portofolio disimpan (profil, proyek, pengalaman,
 * keahlian, pendidikan, sertifikasi). File lain hanya membaca dari sini.
 *
 * Cara mengubah isi website:
 *   1. Ubah teks di file ini.
 *   2. Jalankan `npm test` untuk memastikan tidak ada isian yang terlewat.
 *   3. Commit dan push.
 *
 * Aturan penulisan:
 *   - Teks yang tampil ke pengunjung ditulis dalam dua bahasa: { id: "...", en: "..." }.
 *   - Link yang belum ada cukup dikosongkan (""). Tombolnya otomatis tidak ditampilkan.
 */

const PORTFOLIO = {
  /* ----------------------------------------------------------------------- */
  /* PROFIL                                                                  */
  /* ----------------------------------------------------------------------- */
  profile: {
    name: "Muhamad Ivan Fadilah",
    degree: "S.Kom., M.Kom.", // TODO: sesuaikan dengan gelar resmi di ijazah S2
    location: { id: "Bandung, Jawa Barat", en: "Bandung, West Java, Indonesia" },
    headline: {
      id: "Lulusan S2 Sistem Informasi Telkom University, peminatan Enterprise System Development.",
      en: "Master of Information Systems graduate from Telkom University, Enterprise System Development track.",
    },
    summary: {
      id: "Saya merancang dan membangun backend serta aplikasi web yang merapikan data dari banyak sumber menjadi satu bentuk yang bisa dipercaya. Tesis saya menyatukan data tensimeter dengan struktur berbeda ke satu skema, dan proyek sehari-hari saya menyelesaikan masalah nyata seperti kasir warung orang tua saya.",
      en: "I design and build backends and web apps that turn data from many sources into one shape people can trust. My thesis unifies blood pressure readings with different structures into a single schema, and my day-to-day projects solve real problems such as the cashier system in my parents' shop.",
    },
    email: "muhammadivan174@gmail.com",
    github: "https://github.com/muhamadivan1",
    githubUser: "muhamadivan1", // dipakai untuk mengambil daftar repository lewat GitHub API
    // README profil GitHub. Bagian tech stack-nya diperbarui otomatis oleh GitHub Action,
    // lalu dibaca website ini untuk menyusun "Starting XI".
    profileReadme: "https://raw.githubusercontent.com/muhamadivan1/muhamadivan1/main/README.md",
    role: { id: "Backend & Data Integration Engineer", en: "Backend & Data Integration Engineer" },
    // Satu kalimat untuk pengunjung awam (dipakai di hero).
    plain: {
      id: "Saya membuat aplikasi-aplikasi yang tadinya tidak saling kenal bisa bertukar data dengan rapi, aman, dan bisa dipercaya.",
      en: "I make applications that were never meant to talk to each other exchange data cleanly, safely and reliably.",
    },
    // Fakta singkat di hero. Angka ditulis sesuai CV.
    facts: [
      { value: "S2", label: { id: "Sistem Informasi, Telkom University", en: "Information Systems, Telkom University" } },
      { value: "5", label: { id: "artikel ilmiah, termasuk IEEE", en: "scientific papers, incl. IEEE" } },
      { value: "2", label: { id: "buku AI (penulis bersama)", en: "AI books (co-author)" } },
    ],
    // Sisi personal. Hanya teks, tanpa logo klub.
    offPitch: {
      id: "Di luar kode, saya pendukung Persib Bandung dan Chelsea. Biru bukan cuma warna favorit, tapi juga warna website ini. Dari sepak bola saya belajar bahwa tim yang rapi mengalahkan pemain bintang yang jalan sendiri, prinsip yang sama saya pakai saat merancang sistem.",
      en: "Away from code I support Persib Bandung and Chelsea. Blue is not just my favourite colour, it is also this website's colour. Football taught me that an organised team beats a star playing alone, and I design systems by the same principle.",
    },
    linkedin: "https://www.linkedin.com/in/muhamadivan/",
    cv: "", // contoh: "assets/cv/CV_Muhamad_Ivan_Fadilah.pdf" (taruh file PDF di folder itu)
  },

  /* ----------------------------------------------------------------------- */
  /* PROYEK                                                                  */
  /* category: "backend" | "web" | "data" | "ai"                             */
  /* status:   "done" | "active" | "prototype"                               */
  /* repoName: nama repository GitHub. Jika cocok, link dan tanggal diambil  */
  /*           otomatis dari GitHub dan repo itu tidak muncul dua kali.      */
  /* boost:    bobot kurasi 0 sampai 40 untuk pengurutan (lihat ranking).    */
  /*                                                                         */
  /* Repository GitHub yang TIDAK ada di daftar ini tetap muncul otomatis    */
  /* di bagian Proyek, selama punya deskripsi dan tidak dikecualikan.        */
  /* ----------------------------------------------------------------------- */
  projects: [
    {
      id: "flowbeat",
      name: "Flowbeat",
      repoName: "flowbeat-tesis", // nama repository di GitHub ("" jika belum ada)
      boost: 40, // bobot kurasi 0 sampai 40, makin besar makin ke atas
      category: "backend",
      status: "done",
      year: "2025 - 2026",
      tagline: {
        id: "Model integrasi data berbasis API untuk Remote Patient Monitoring (tesis S2)",
        en: "API-based data integration model for Remote Patient Monitoring (master's thesis)",
      },
      plain: {
        id: "Bayangkan dua alat tensi dari merek yang sama tapi \"berbicara\" dengan bahasa berbeda. Flowbeat menjadi penerjemah, sehingga dokter cukup membaca satu format data.",
        en: "Imagine two blood pressure monitors from the same brand that \"speak\" different languages. Flowbeat is the translator, so doctors only need to read one data format.",
      },
      problem: {
        id: "Dua tensimeter Omron (HEM-7142T dan HEM-7155T) mengirim data dengan struktur payload dan format waktu yang berbeda. Arsitektur konvensional menanganinya dengan endpoint dan tabel terpisah per perangkat, sehingga data terpecah dan setiap perangkat baru menuntut perubahan di inti sistem.",
        en: "Two Omron blood pressure monitors (HEM-7142T and HEM-7155T) send data with different payload structures and timestamp formats. A conventional architecture handles this with separate endpoints and tables per device, which fragments the data and forces core changes for every new device.",
      },
      solution: {
        id: "Backend Laravel 11 dengan satu endpoint universal POST /api/v1/ingest. Adapter Registry memilih adapter berdasarkan isi payload, lalu setiap adapter memetakan data ke Canonical Data Model. Layanan kualitas data menolak nilai anomali, dan hash SHA-256 mencegah data ganda saat perangkat disinkronkan ulang.",
        en: "A Laravel 11 backend with one universal endpoint, POST /api/v1/ingest. An Adapter Registry picks the adapter from the payload content, and each adapter maps the data into a Canonical Data Model. A data quality service rejects anomalous values, and a SHA-256 hash prevents duplicates when a device is re-synced.",
      },
      role: {
        id: "Perancang arsitektur dan pengembang backend API (proyek tim bersama dua rekan untuk bagian frontend dan mobile). Metodologi Design Science Research.",
        en: "Architecture designer and backend API developer (team project with two teammates on frontend and mobile). Design Science Research methodology.",
      },
      highlights: {
        id: [
          "Pola Adapter dan Canonical Data Model menyatukan dua struktur payload ke satu skema",
          "Validasi kualitas data (rentang sistolik, diastolik, denyut, dan waktu) dengan pencatatan anomali",
          "Diuji dengan PHPUnit, Postman, dan uji beban k6 dengan tingkat galat 0%",
          "Dokumentasi API memakai OpenAPI, diagram arsitektur memakai PlantUML",
        ],
        en: [
          "Adapter pattern and Canonical Data Model unify two payload structures into one schema",
          "Data quality validation (systolic, diastolic, pulse and time ranges) with anomaly logging",
          "Tested with PHPUnit, Postman and k6 load tests with a 0% error rate",
          "API documented with OpenAPI, architecture diagrams with PlantUML",
        ],
      },
      stack: ["Laravel 11", "PHP", "REST API", "MySQL", "Sanctum", "Python FastAPI", "PHPUnit", "k6", "OpenAPI"],
      repo: "https://github.com/muhamadivan1/flowbeat-tesis",
      demo: "",
    },
    {
      id: "pantau-distribusi",
      name: "Pantau Distribusi",
      repoName: "pantau-distribusi",
      boost: 36,
      category: "backend",
      status: "done",
      year: "2026",
      tagline: {
        id: "Dasbor pemantauan penyulang 20 kV: telemetri multi-format, alarm, gangguan, SAIDI dan SAIFI",
        en: "Monitoring dashboard for 20 kV feeders: multi-format telemetry, alarms, outages, SAIDI and SAIFI",
      },
      plain: {
        id: "Layar pantau untuk jaringan listrik: langsung terlihat penyulang mana yang normal, mulai berat, atau padam, lengkap dengan catatan gangguannya.",
        en: "A control-room screen for the power network: you see at a glance which feeder is normal, getting overloaded or out, with its outage log.",
      },
      problem: {
        id: "Data penyulang datang dari RTU, meter Modbus, dan ekspor CSV dengan format berbeda. Operator butuh satu tampilan yang konsisten, dan indeks keandalan harus dihitung dari catatan gangguan yang lengkap.",
        en: "Feeder data comes from RTUs, Modbus meters and CSV exports in different formats. Operators need one consistent view, and reliability indices must be computed from a complete outage log.",
      },
      solution: {
        id: "Backend FastAPI dengan pola adapter dan canonical data model (pola yang sama dengan tesis), deduplikasi SHA-256, alarm waspada dan kritis, pencatatan gangguan otomatis, serta SAIDI, SAIFI, dan CAIDI sesuai IEEE Std 1366. Frontend React bergaya HMI dengan mode demo bila backend tidur.",
        en: "A FastAPI backend with the adapter pattern and a canonical data model (the same pattern as my thesis), SHA-256 deduplication, warning and critical alarms, automatic outage records, and SAIDI, SAIFI and CAIDI per IEEE Std 1366. A React HMI-style frontend with a demo mode when the backend sleeps.",
      },
      role: {
        id: "Perancang dan pengembang tunggal, dari PRD, UML, BPMN, sampai deployment. Data fiktif, tidak berafiliasi dengan perusahaan mana pun.",
        en: "Sole designer and developer, from PRD, UML and BPMN to deployment. Fictional data, not affiliated with any company.",
      },
      highlights: {
        id: [
          "Tiga format telemetri masuk ke satu endpoint dan satu model data",
          "Hanya padam lebih dari 5 menit yang dihitung dalam SAIDI dan SAIFI, sesuai IEEE 1366",
          "39 test pytest dan 14 test Vitest berjalan di GitHub Actions",
          "Bisa menerima data dari gateway Modbus TCP sungguhan (Gerbang Telemetri)",
        ],
        en: [
          "Three telemetry formats flow into one endpoint and one data model",
          "Only outages longer than 5 minutes count towards SAIDI and SAIFI, per IEEE 1366",
          "39 pytest and 14 Vitest tests run on GitHub Actions",
          "Accepts data from a real Modbus TCP gateway (Gerbang Telemetri)",
        ],
      },
      stack: ["Python", "FastAPI", "SQLAlchemy", "React", "Vite", "Recharts", "pytest", "Render"],
      repo: "",
      demo: "",
    },
    {
      id: "gerbang-telemetri",
      name: "Gerbang Telemetri",
      repoName: "gerbang-telemetri",
      boost: 32,
      category: "backend",
      status: "done",
      year: "2026",
      tagline: {
        id: "Gateway Modbus TCP ke REST API dengan store and forward, ditulis dengan Go",
        en: "Modbus TCP to REST API gateway with store and forward, written in Go",
      },
      plain: {
        id: "Kurir data dari alat di gardu ke server pusat. Kalau jalan ke pusat sedang putus, datanya disimpan dulu dan dikirim begitu jalannya terbuka lagi.",
        en: "A data courier from substation devices to the central server. If the road to the centre is cut, it keeps the data and delivers it once the road opens again.",
      },
      problem: {
        id: "Relai dan meter di gardu berbicara Modbus, sedangkan aplikasi pusat menerima HTTP. Saat jaringan ke pusat putus, data bisa hilang, dan padam sering tertukar dengan putus komunikasi.",
        en: "Substation relays and meters speak Modbus while central applications expect HTTP. When the uplink drops, data can be lost, and outages are easily confused with communication loss.",
      },
      solution: {
        id: "Gateway Go yang membaca register lewat Modbus TCP, menyimpan setiap pembacaan di antrean disk, lalu meneruskannya dengan retry dan dead letter. Halaman status dan metrik Prometheus menunjukkan di ruas mana data tertahan.",
        en: "A Go gateway that reads registers over Modbus TCP, stores each reading in a disk queue and forwards it with retries and a dead-letter folder. A status page and Prometheus metrics show where data is held up.",
      },
      role: {
        id: "Perancang dan pengembang tunggal. Diuji dengan simulator Modbus TCP, belum dengan perangkat fisik.",
        en: "Sole designer and developer. Tested against a Modbus TCP simulator, not yet against physical devices.",
      },
      highlights: {
        id: [
          "Tidak ada data hilang saat server pusat mati, termasuk saat gateway ikut restart",
          "Membedakan penyulang padam dari komunikasi putus",
          "44 test otomatis dengan race detector",
          "Satu binary tanpa dependensi runtime",
        ],
        en: [
          "No data loss while the central server is down, even across gateway restarts",
          "Distinguishes feeder outages from communication loss",
          "44 automated tests with the race detector",
          "A single binary with no runtime dependencies",
        ],
      },
      stack: ["Go", "Modbus TCP", "net/http", "Prometheus", "GitHub Actions"],
      repo: "",
      demo: "",
    },
    {
      id: "kasir-toko-mahyu",
      name: "Kasir Toko Mahyu",
      repoName: "kasir-toko-mahyu", // nama repository di GitHub ("" jika belum ada)
      boost: 30, // bobot kurasi 0 sampai 40, makin besar makin ke atas
      category: "web",
      status: "active",
      year: "2026",
      tagline: {
        id: "Aplikasi kasir offline-first untuk toko kelontong keluarga di Sumedang",
        en: "Offline-first point-of-sale app for a family grocery shop in Sumedang",
      },
      plain: {
        id: "Aplikasi kasir untuk toko orang tua saya di desa. Tetap jalan walau internet mati, dan memisahkan uang warung, agen bank, dan toko material.",
        en: "A cashier app for my parents' village shop. It keeps working when the internet is down and keeps the shop, banking agent and building supply money separate.",
      },
      problem: {
        id: "Toko mencatat utang pelanggan di buku, harga berbeda untuk warung dan pembeli perorangan, dan aplikasi kasir gratis yang dipakai sebelumnya belum stabil. Internet di desa juga tidak selalu ada.",
        en: "The shop tracked customer debts in a paper book, used different prices for resellers and walk-in buyers, and the free cashier app it used before was unstable. Internet in the village is not always available.",
      },
      solution: {
        id: "Aplikasi web yang berjalan di PC kasir dan HP tanpa server. Data disimpan di IndexedDB dengan backup otomatis ke file. Kasir mendukung scan barcode, harga bertingkat, struk 72 mm, cetak label, pencatatan utang, stok opname, dan laporan penjualan.",
        en: "A web app that runs on the cashier PC and on phones without a server. Data lives in IndexedDB with automatic file backups. The cashier supports barcode scanning, tiered pricing, 72 mm receipts, label printing, debt tracking, stock opname and sales reports.",
      },
      role: {
        id: "Analis kebutuhan, perancang alur, dan pengembang. Kebutuhan digali langsung dari pemakaian harian orang tua saya di toko.",
        en: "Requirements analyst, flow designer and developer. Requirements came straight from my parents' daily use in the shop.",
      },
      highlights: {
        id: [
          "Tetap berjalan tanpa internet (PWA dengan service worker)",
          "Tiga laci kas terpisah untuk warung, agen BRILink, dan toko material",
          "Halaman pesan sederhana untuk pelanggan lanjut usia yang memesan lewat WhatsApp",
          "Impor data produk dari aplikasi kasir lama dan ekspor ke Excel",
        ],
        en: [
          "Keeps working without internet (PWA with a service worker)",
          "Three separate cash drawers for the shop, the BRILink agent and building supplies",
          "A simple ordering page for elderly customers who order through WhatsApp",
          "Imports product data from the previous cashier app and exports to Excel",
        ],
      },
      stack: ["JavaScript", "IndexedDB", "PWA", "Service Worker", "JsBarcode", "SheetJS", "Python (build)"],
      repo: "", // isi setelah di-push, contoh: "https://github.com/muhamadivan1/kasir-toko-mahyu"
      demo: "",
    },
    {
      id: "lifetrack",
      name: "LifeTrack",
      repoName: "lifetrack", // nama repository di GitHub ("" jika belum ada)
      boost: 15, // bobot kurasi 0 sampai 40, makin besar makin ke atas
      category: "web",
      status: "done",
      year: "2026",
      tagline: {
        id: "Habit tracker dan financial tracker dalam satu aplikasi web",
        en: "Habit tracker and financial tracker in one web app",
      },
      plain: {
        id: "Satu aplikasi untuk mencatat kebiasaan harian dan pengeluaran, lengkap dengan pengingat target.",
        en: "One app to track daily habits and spending, with reminders about your targets.",
      },
      problem: {
        id: "Kebiasaan dan keuangan biasanya dicatat di tempat terpisah, tanpa umpan balik langsung seperti streak atau status budget.",
        en: "Habits and finances are usually logged in separate places, with no direct feedback such as streaks or budget status.",
      },
      solution: {
        id: "Aplikasi Flask dengan arsitektur berlapis (routes, services, repositories) dan SQLite. Streak, capaian mingguan, saldo, dan status budget dihitung otomatis. Tersedia juga versi Excel dengan rumus.",
        en: "A Flask app with a layered architecture (routes, services, repositories) and SQLite. Streaks, weekly progress, balance and budget status are computed automatically. An Excel version with formulas is included.",
      },
      role: {
        id: "Pengembang full-stack, termasuk penyusunan PRD, UML, BPMN, dan dokumen arsitektur.",
        en: "Full-stack developer, including the PRD, UML, BPMN and architecture documents.",
      },
      highlights: {
        id: [
          "REST API dengan pemisahan lapisan presentasi, bisnis, dan data",
          "23 test otomatis dengan pytest (unit dan integrasi)",
          "Budget per kategori dengan status Aman, Waspada, dan Melebihi",
          "Ekspor transaksi ke CSV",
        ],
        en: [
          "REST API with separate presentation, business and data layers",
          "23 automated tests with pytest (unit and integration)",
          "Per-category budgets with Safe, Warning and Exceeded status",
          "Transaction export to CSV",
        ],
      },
      stack: ["Python", "Flask", "SQLite", "JavaScript", "pytest", "openpyxl"],
      repo: "", // isi setelah di-push, contoh: "https://github.com/muhamadivan1/lifetrack"
      demo: "",
    },
    {
      id: "rekap-lamaran",
      name: "Rekap Lamaran",
      repoName: "rekap-lamaran", // nama repository di GitHub ("" jika belum ada)
      boost: 15, // bobot kurasi 0 sampai 40, makin besar makin ke atas
      category: "web",
      status: "done",
      year: "2026",
      tagline: {
        id: "Aplikasi pelacak lamaran kerja dua bahasa dengan dashboard dan papan status",
        en: "Bilingual job application tracker with a dashboard and status board",
      },
      plain: {
        id: "Buku catatan digital untuk melamar kerja: kapan melamar, jadwal interview, dan kapan perlu follow-up.",
        en: "A digital notebook for job hunting: when you applied, interview dates and when to follow up.",
      },
      problem: {
        id: "Saat melamar ke banyak perusahaan, status, jadwal interview, dan waktu follow-up mudah terlewat jika hanya dicatat seadanya.",
        en: "When applying to many companies, statuses, interview schedules and follow-up dates are easy to miss with ad hoc notes.",
      },
      solution: {
        id: "Aplikasi web tanpa instalasi dengan lima tampilan: ringkasan, daftar, papan kanban, agenda, dan pengaturan. Data tersimpan di browser, bisa diekspor dan diimpor dari template Excel yang strukturnya sama.",
        en: "A no-install web app with five views: overview, list, kanban board, agenda and settings. Data stays in the browser and can be exported to and imported from an Excel template with the same structure.",
      },
      role: {
        id: "Perancang kebutuhan dan pengembang. Dipakai sendiri untuk proses pencarian kerja.",
        en: "Requirements designer and developer. I use it for my own job search.",
      },
      highlights: {
        id: [
          "Ganti bahasa Indonesia dan Inggris untuk tampilan dan file ekspor",
          "Funnel seleksi, tren 12 bulan, dan efektivitas sumber lowongan",
          "Pengingat follow-up otomatis dan riwayat perubahan tiap lamaran",
          "Impor Excel, CSV, dan JSON dengan deteksi duplikat",
        ],
        en: [
          "Indonesian and English switch for the interface and exported files",
          "Selection funnel, 12-month trend and job source effectiveness",
          "Automatic follow-up reminders and a change history per application",
          "Excel, CSV and JSON import with duplicate detection",
        ],
      },
      stack: ["JavaScript", "HTML", "CSS", "SheetJS", "localStorage", "GitHub Pages"],
      repo: "", // isi setelah di-push, contoh: "https://github.com/muhamadivan1/rekap-lamaran"
      demo: "", // contoh: "https://muhamadivan1.github.io/rekap-lamaran/"
    },
    {
      id: "review-data-santunan",
      name: "Accident Compensation Data Review",
      repoName: "", // nama repository di GitHub ("" jika belum ada)
      boost: 20, // bobot kurasi 0 sampai 40, makin besar makin ke atas
      category: "data",
      status: "done",
      year: "2026",
      tagline: {
        id: "Rekonsiliasi dan analisis data publik santunan kecelakaan lalu lintas 2017 sampai 2025",
        en: "Reconciliation and analysis of public traffic accident compensation data, 2017 to 2025",
      },
      plain: {
        id: "Mengumpulkan angka santunan kecelakaan dari banyak sumber, lalu memeriksa apakah angkanya saling cocok.",
        en: "Collecting accident compensation figures from many sources and checking whether they agree with each other.",
      },
      problem: {
        id: "Angka santunan kecelakaan yang dipublikasikan tersebar di banyak sumber dan tidak selalu konsisten satu sama lain.",
        en: "Published accident compensation figures are spread across many sources and do not always agree with each other.",
      },
      solution: {
        id: "Menyusun 8 titik data tahunan ke satu dataset terdokumentasi lengkap dengan tautan sumber, lalu menjalankan pemeriksaan rekonsiliasi dan dekomposisi volume dan tarif.",
        en: "Compiled 8 annual data points into one documented dataset with source links, then ran reconciliation checks and a volume-rate decomposition.",
      },
      role: {
        id: "Proyek portofolio mandiri sebagai analis data.",
        en: "Independent portfolio project as a data analyst.",
      },
      highlights: {
        id: [
          "Mencatat 5 masalah kualitas data, termasuk total komponen yang tidak cocok dan kesalahan satuan",
          "Rata-rata santunan per korban stabil di Rp20,1 sampai Rp21,1 juta (2019 sampai 2025)",
          "Dekomposisi menunjukkan seluruh pertumbuhan sejak 2020 berasal dari jumlah korban",
        ],
        en: [
          "Logged 5 data quality issues, including component totals that do not add up and a unit error",
          "Average compensation per victim stayed between IDR 20.1 and 21.1 million (2019 to 2025)",
          "The decomposition showed all growth since 2020 came from the number of victims",
        ],
      },
      stack: ["SQL", "Python", "pandas", "Excel"],
      repo: "",
      demo: "",
    },
    {
      id: "penggilingan-padi",
      name: "Sistem Pesanan Penggilingan Padi",
      repoName: "", // nama repository di GitHub ("" jika belum ada)
      boost: 10, // bobot kurasi 0 sampai 40, makin besar makin ke atas
      category: "web",
      status: "prototype",
      year: "2026",
      tagline: {
        id: "Prototipe web pemesanan jasa giling padi untuk usaha penggilingan di desa",
        en: "Web prototype for milling orders at a village rice mill",
      },
      plain: {
        id: "Website pemesanan jasa giling padi di desa: pelanggan pesan, operator mencatat timbangan, nota langsung terkirim lewat WhatsApp.",
        en: "An ordering site for a village rice mill: customers order, the operator records the weights and the receipt goes out on WhatsApp.",
      },
      problem: {
        id: "Pesanan giling, hasil timbangan, dan pembayaran yang ditunda dicatat manual, sehingga rekap produksi dan piutang sulit dilihat.",
        en: "Milling orders, weighing results and deferred payments were recorded by hand, which made production and receivable recaps hard to see.",
      },
      solution: {
        id: "Semua layanan dibangun di atas satu entitas Pesanan. Halaman pelanggan berisi tarif, kalkulator biaya, dan permintaan jemput. Panel operator mencatat timbangan gabah dan beras, menghitung rendemen otomatis, dan membuat nota WhatsApp.",
        en: "Every service is built on a single Order entity. The customer page shows rates, a cost calculator and pickup requests. The operator panel records paddy and rice weights, computes the milling yield automatically and generates a WhatsApp receipt.",
      },
      role: {
        id: "Analis proses bisnis dan pengembang prototipe.",
        en: "Business process analyst and prototype developer.",
      },
      highlights: {
        id: [
          "Status pesanan dipisah dari status pembayaran karena bayar belakangan itu lazim di desa",
          "Rendemen tiap pesanan tercatat dari dua kali penimbangan",
          "Struktur data disiapkan agar mudah dipindah ke Laravel dan MySQL",
        ],
        en: [
          "Order status is separate from payment status because deferred payment is common in villages",
          "Milling yield per order is recorded from two weighings",
          "The data structure is ready to migrate to Laravel and MySQL",
        ],
      },
      stack: ["JavaScript", "HTML", "CSS"],
      repo: "",
      demo: "",
    },
  ],


  /* ----------------------------------------------------------------------- */
  /* TECH STACK CADANGAN                                                     */
  /* Dipakai hanya bila README profil GitHub tidak bisa dibaca (offline).   */
  /* Isi utamanya diambil otomatis dari README profil (profile.profileReadme). */
  /* ----------------------------------------------------------------------- */
  techStackFallback: {
    recent: [],
    categories: [
      {
        name: "Languages",
        items: [
          { name: "Python", color: "3776AB", logo: "python", logoColor: "white" },
          { name: "Go", color: "00ADD8", logo: "go", logoColor: "white" },
          { name: "PHP", color: "777BB4", logo: "php", logoColor: "white" },
          { name: "JavaScript", color: "F7DF1E", logo: "javascript", logoColor: "black" },
          { name: "SQL", color: "4479A1", logo: "databricks", logoColor: "white" },
        ],
      },
      {
        name: "Backend & APIs",
        items: [
          { name: "FastAPI", color: "009688", logo: "fastapi", logoColor: "white" },
          { name: "Laravel", color: "FF2D20", logo: "laravel", logoColor: "white" },
          { name: "SQLAlchemy", color: "D71F00", logo: "sqlalchemy", logoColor: "white" },
          { name: "REST API", color: "0A66C2", logo: "openapiinitiative", logoColor: "white" },
          { name: "Modbus TCP", color: "555555", logo: "", logoColor: "white" },
        ],
      },
      {
        name: "Frontend",
        items: [
          { name: "React", color: "20232A", logo: "react", logoColor: "61DAFB" },
          { name: "Vite", color: "646CFF", logo: "vite", logoColor: "white" },
          { name: "HTML5", color: "E34F26", logo: "html5", logoColor: "white" },
          { name: "CSS3", color: "1572B6", logo: "css3", logoColor: "white" },
        ],
      },
      {
        name: "Data & machine learning",
        items: [
          { name: "scikit-learn", color: "F7931E", logo: "scikitlearn", logoColor: "white" },
          { name: "pandas", color: "150458", logo: "pandas", logoColor: "white" },
          { name: "MySQL", color: "4479A1", logo: "mysql", logoColor: "white" },
          { name: "PostgreSQL", color: "4169E1", logo: "postgresql", logoColor: "white" },
          { name: "SQLite", color: "003B57", logo: "sqlite", logoColor: "white" },
        ],
      },
      {
        name: "Testing, CI/CD & deployment",
        items: [
          { name: "pytest", color: "0A9EDC", logo: "pytest", logoColor: "white" },
          { name: "PHPUnit", color: "3C9CD7", logo: "php", logoColor: "white" },
          { name: "Vitest", color: "6E9F18", logo: "vitest", logoColor: "white" },
          { name: "k6", color: "7D64FF", logo: "k6", logoColor: "white" },
          { name: "GitHub Actions", color: "2088FF", logo: "githubactions", logoColor: "white" },
          { name: "Render", color: "46E3B7", logo: "render", logoColor: "black" },
          { name: "GitHub Pages", color: "222222", logo: "githubpages", logoColor: "white" },
        ],
      },
      {
        name: "Design, docs & tools",
        items: [
          { name: "UML", color: "2C2D72", logo: "uml", logoColor: "white" },
          { name: "BPMN", color: "FF6600", logo: "", logoColor: "white" },
          { name: "Mermaid", color: "FF3670", logo: "mermaid", logoColor: "white" },
          { name: "Postman", color: "FF6C37", logo: "postman", logoColor: "white" },
          { name: "Git", color: "F05032", logo: "git", logoColor: "white" },
          { name: "VS Code", color: "007ACC", logo: "visualstudiocode", logoColor: "white" },
          { name: "Figma", color: "F24E1E", logo: "figma", logoColor: "white" },
          { name: "Jira", color: "0052CC", logo: "jira", logoColor: "white" },
          { name: "Notion", color: "000000", logo: "notion", logoColor: "white" },
          { name: "Primavera P6", color: "C74634", logo: "oracle", logoColor: "white" },
        ],
      },
      {
        name: "AI tools",
        items: [
          { name: "Claude", color: "D97757", logo: "claude", logoColor: "white" },
          { name: "Gemini", color: "8E75B2", logo: "googlegemini", logoColor: "white" },
          { name: "IBM Granite", color: "054ADA", logo: "ibm", logoColor: "white" },
        ],
      },
    ],
  },

  /* ----------------------------------------------------------------------- */
  /* PENGURUTAN PROYEK                                                       */
  /* Dipakai oleh github-projects.js. Buka website dengan alamat             */
  /* https://muhamadivan1.github.io/?ranking lalu tekan F12 > Console untuk  */
  /* melihat tabel skor dan alasannya.                                       */
  /* ----------------------------------------------------------------------- */
  ranking: {
    // Repository yang tidak pernah tampil di bagian Proyek.
    exclude: ["muhamadivan1.github.io", "devlearn"],

    // Topik GitHub sebagai tombol kendali (pasang di halaman repo > About > Topics).
    portfolioTopic: "portfolio", // menambah skor
    featuredTopic: "featured", // menambah skor besar, untuk proyek andalan
    hideTopic: "hide-portfolio", // menyembunyikan repo dari bagian Proyek

    // Jumlah proyek yang tampil sebelum tombol "Tampilkan semua".
    maxVisible: 8, // 8 = kartu pertama lebar 2 kolom + 7 kartu, pas mengisi grid 3 kolom

    // Skor minimum agar repo otomatis (yang tidak ada di daftar projects) tampil.
    // Proyek di daftar projects selalu tampil.
    minScore: 15,

    // Kata kunci yang mencerminkan profil lulusan S2 Sistem Informasi
    // (Enterprise System Development). Satu kata kunci dihitung sekali.
    // Tulis huruf kecil, satu kata tanpa spasi atau tanda hubung.
    profileKeywords: [
      {
        weight: 6, // inti: integrasi sistem dan backend
        keywords: ["api", "backend", "laravel", "flask", "fastapi", "integration", "integrasi", "interoperability", "canonical", "adapter", "middleware", "fhir", "iomt", "erp", "odoo", "enterprise"],
      },
      {
        weight: 5, // data
        keywords: ["data", "sql", "mysql", "postgresql", "sqlite", "analytics", "analysis", "analisis", "dashboard", "pandas", "etl", "pipeline", "reconciliation", "rekonsiliasi"],
      },
      {
        weight: 4, // AI dan machine learning
        keywords: ["ai", "ml", "machine", "llm", "rag", "aiops", "anomaly", "forecasting", "nlp"],
      },
      {
        weight: 2, // aplikasi umum
        keywords: ["pos", "kasir", "pwa", "offline", "tracker", "web", "aplikasi", "app"],
      },
    ],

    weights: {
      relevanceMax: 35, // batas atas skor kecocokan kata kunci
      featuredTopic: 25,
      portfolioTopic: 10,
      description: 5,
      demo: 8, // ada link demo atau kolom Website di repo
      perStar: 2,
      starsMax: 6,
    },

    // Tambahan skor berdasarkan kapan terakhir di-push.
    recency: [
      { days: 30, points: 8 },
      { days: 90, points: 5 },
      { days: 365, points: 2 },
    ],

    // Kategori untuk repo otomatis. Aturan pertama yang cocok dipakai.
    // Paksa kategori lewat topik GitHub, misalnya "category-data".
    categoryRules: [
      { category: "ai", keywords: ["ai", "ml", "machine", "llm", "rag", "aiops", "anomaly", "nlp"] },
      { category: "data", keywords: ["data", "sql", "analytics", "analysis", "analisis", "dashboard", "pandas", "etl"] },
      { category: "backend", keywords: ["api", "backend", "laravel", "flask", "fastapi", "middleware"] },
    ],
    defaultCategory: "web",
  },

  /* ----------------------------------------------------------------------- */
  /* PENGALAMAN (urut dari yang terbaru)                                     */
  /* ----------------------------------------------------------------------- */
  experience: [
    {
      period: "2026 - sekarang",
      role: { id: "Operasional Toko & Pengembang Aplikasi Kasir (paruh waktu)", en: "Store Operations & POS App Developer (part-time)" },
      org: "Toko Mahyu (usaha keluarga), Sumedang",
      points: {
        id: [
          "Merancang dan membangun aplikasi kasir untuk pengguna non-teknis yang memisahkan tiga kas usaha: ritel, agen bank, dan bahan bangunan",
          "Merawat komputer toko dan aplikasi kasir, termasuk troubleshooting dan pembaruan",
        ],
        en: [
          "Designed and built a cashier app for non-technical users that separates three cash pools: retail, banking agent and building supplies",
          "Maintain the shop computer and cashier app, including troubleshooting and updates",
        ],
      },
    },
    {
      period: "2026",
      role: { id: "Engineering Operations & HR Specialist", en: "Engineering Operations & HR Specialist" },
      org: "PT Geo Aksara Buana, Bandung",
      points: {
        id: [
          "Menyusun jadwal kerja (Gantt chart), rencana HSE, dan dokumen personel untuk tender survei geofisika multi-metode selama 4 bulan",
          "Mencocokkan data personel dan proyek di berbagai dokumen dan menandai ketidaksesuaian sebelum tender dikirim",
        ],
        en: [
          "Compiled work schedules (Gantt charts), HSE plans and personnel documents for a 4-month multi-method geophysical survey tender",
          "Cross-checked personnel and project data across documents and flagged mismatches before tender submission",
        ],
      },
    },
    {
      period: "2026",
      role: { id: "Anggota Tim Data Akreditasi (Kriteria C2)", en: "Accreditation Data Team Member (Criterion C2)" },
      org: "S2 Sistem Informasi, Telkom University",
      points: {
        id: ["Membangun workbook Excel dengan rumus lintas sheet untuk menggabungkan data sarana, perangkat lunak, dan jaringan serta memantau 7 target akreditasi LAM Infokom"],
        en: ["Built Excel workbooks with cross-sheet formulas to consolidate facility, software and network data and track 7 LAM Infokom accreditation targets"],
      },
    },
    {
      period: "2024 - 2026",
      role: { id: "Graduate Teaching Assistant", en: "Graduate Teaching Assistant" },
      org: "Telkom University, Bandung",
      points: {
        id: ["Mendukung mata kuliah Sistem Informasi, termasuk administrasi basis data akademik, simulasi teknis, dan penilaian laporan proyek mahasiswa"],
        en: ["Supported Information Systems courses, including academic database administration, technical simulations and grading of student project reports"],
      },
    },
    {
      period: "2026",
      role: { id: "Recruitment Staff", en: "Recruitment Staff" },
      org: "PT Pilar Sembilan Naga, Surabaya",
      points: {
        id: ["Mengelola rekrutmen volume tinggi untuk posisi sales di beberapa kota dari penayangan lowongan sampai jadwal interview"],
        en: ["Managed high-volume recruitment for sales positions across several cities, from job posting to interview scheduling"],
      },
    },
    {
      period: "2024",
      role: { id: "HR Generalist Staff", en: "HR Generalist Staff" },
      org: "CV Lingkar Rasio Teknologi, Bandung",
      points: {
        id: ["Mengelola payroll bulanan dan basis data personel dengan akurasi data 100%"],
        en: ["Administered monthly payroll and the personnel database with 100% data accuracy"],
      },
    },
    {
      period: "2021 - 2023",
      role: { id: "Asisten Praktikum Laboratorium", en: "Laboratory Practicum Assistant" },
      org: "Telkom University, Bandung",
      points: {
        id: ["Mengawasi operasional laboratorium dan simulasi teknis untuk ratusan mahasiswa"],
        en: ["Supervised laboratory operations and technical simulations for hundreds of students"],
      },
    },
  ],

  /* ----------------------------------------------------------------------- */
  /* KEAHLIAN                                                                */
  /* ----------------------------------------------------------------------- */
  skills: [
    { group: { id: "Backend dan API", en: "Backend and API" }, items: ["Laravel (PHP)", "REST API", "Python (Flask, FastAPI)", "OpenAPI", "Sanctum"] },
    { group: { id: "Basis data", en: "Databases" }, items: ["MySQL", "PostgreSQL / PostGIS", "SQLite", "IndexedDB"] },
    { group: { id: "Frontend", en: "Frontend" }, items: ["HTML", "CSS", "JavaScript", "PWA"] },
    { group: { id: "Pengujian", en: "Testing" }, items: ["PHPUnit", "pytest", "k6", "Postman"] },
    { group: { id: "Analisis dan perancangan", en: "Analysis and design" }, items: ["UML", "BPMN", "PRD", "Design Science Research", "Draw.io"] },
    { group: { id: "Data", en: "Data" }, items: ["SQL", "pandas", "Excel", "QGIS", "ArcGIS Pro"] },
    { group: { id: "Alat kerja", en: "Tooling" }, items: ["Git", "GitHub", "VS Code", "Notion", "Trello"] },
  ],

  /* ----------------------------------------------------------------------- */
  /* PENDIDIKAN DAN SERTIFIKASI                                              */
  /* ----------------------------------------------------------------------- */
  education: [
    {
      period: "2023 - 2026",
      title: { id: "S2 Sistem Informasi (Enterprise System Development)", en: "Master of Information Systems (Enterprise System Development)" },
      org: "Telkom University",
      note: { id: "IPK 3,66 dari 4,00", en: "GPA 3.66 of 4.00" },
    },
    {
      period: "2019 - 2023",
      title: { id: "S1 Sistem Informasi", en: "Bachelor of Information Systems" },
      org: "Telkom University",
      note: { id: "IPK 3,78 dari 4,00", en: "GPA 3.78 of 4.00" },
    },
  ],

  certifications: [
    { year: "2026", title: "Sertifikasi Kompetensi Staf Sumber Daya Manusia", org: "BNSP" },
    { year: "2025", title: "IBM Granite for Software Development (3 credentials)", org: "IBM SkillsBuild" },
    { year: "2024", title: "Artificial Intelligence with Machine Learning in Java", org: "Oracle Academy" },
    { year: "2024", title: "Oracle Primavera P6 Professional Project Management Fundamentals", org: "Oracle Academy" },
    { year: "2025", title: "WebGIS Portfolio with PostgreSQL/PostGIS and SQLAlchemy", org: "Geosoftware.id" },
    { year: "2025", title: "Flood Hazard Zone Analysis with ArcGIS Pro", org: "PT Arta Survey Technology" },
    { year: "2025", title: "QGIS and Google Earth Engine for Large-Scale Spatial Analysis", org: "Logis Map" },
    { year: "2024", title: "Microsoft Office Specialist: Word 2019 Associate", org: "Microsoft" },
    { year: "2022", title: "Generasi GIGIH 2.0, Frontend Engineering Track", org: "YABB dan GoTo" },
    { year: "2021", title: "Memulai Pemrograman dengan Python", org: "Dicoding" },
  ],

  /* ----------------------------------------------------------------------- */
  /* PUBLIKASI (sesuai CV). url boleh "" bila belum ada tautan.              */
  /* ----------------------------------------------------------------------- */
  publications: [
    {
      year: "2025",
      type: "book",
      title: "ChatGPT dan Etika dalam Kecerdasan Buatan",
      venue: "Yayasan Kita Menulis (penulis bersama)",
      url: "",
    },
    {
      year: "2025",
      type: "book",
      title: "Fundamental Kecerdasan Buatan: Dari Generatif AI ke Sistem Agentik",
      venue: "Penulis bersama",
      url: "",
    },
    {
      year: "2025",
      type: "article",
      title: "Internet of Things for Urban Infrastructure: Applications, Challenges, and Future Directions. A Review",
      venue: "AQILA Journal, 2(2), 71-84",
      url: "https://doi.org/10.62123/aqila.v2i2.102",
    },
    {
      year: "2025",
      type: "article",
      title: "Leveraging ICT to Enhance Bioenergy Production from Agricultural Waste: A Systematic Review",
      venue: "Gunung Djati Conference Series, 61(1), 77-88",
      url: "https://doi.org/10.15575/gdcs.v61i1.3269",
    },
    {
      year: "2024",
      type: "article",
      title: "Backend Architectures for IoT Integration in Remote Patient Monitoring Systems: A Systematic Literature Review",
      venue: "ICE3IS 2024, IEEE",
      url: "",
    },
    {
      year: "2024",
      type: "article",
      title: "Business Process Management in IT Company: Systematic Literature Review",
      venue: "SITEKNIK, 1(2), 57-67",
      url: "https://doi.org/10.5281/zenodo.14715015",
    },
    {
      year: "2023",
      type: "article",
      title: "Implementation of MVC Architecture on RESTful API for Monitoring Covid-19 Patient Condition Parameters using Laravel Framework with Waterfall Method",
      venue: "ICOEINS 2023, Atlantis Press (Springer Nature)",
      url: "https://doi.org/10.2991/978-94-6463-340-5_23",
    },
  ],
  scholar: "", // isi dengan alamat profil Google Scholar, contoh: "https://scholar.google.com/citations?user=XXXX"

};

// Agar file ini juga bisa dibaca oleh Node.js saat menjalankan test (tests/run-tests.mjs).
if (typeof module !== "undefined" && module.exports) {
  module.exports = PORTFOLIO;
}
