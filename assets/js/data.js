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
  /*                                                                         */
  /* Urutan di daftar ini TIDAK menentukan urutan tampil. Urutan tampil      */
  /* diatur oleh ranking.pinned (proyek yang di-pin) lalu skor relevansi.    */
  /*                                                                         */
  /* category (kategori untuk tombol filter):                                */
  /*   "backend" = Backend dan API                                           */
  /*   "energy"  = Sistem kelistrikan (distribusi listrik, gardu, gangguan)  */
  /*   "ai"      = AI dan AIOps                                              */
  /*   "data"    = Data dan analitik                                         */
  /*   "app"     = Aplikasi web dan mobile                                   */
  /*                                                                         */
  /* status (label di kartu dan tombol filter status):                       */
  /*   "done"      = Selesai, fitur utama lengkap dan teruji                 */
  /*   "active"    = Dikembangkan, masih dipakai dan terus ditambah fitur    */
  /*   "prototype" = Prototipe, bukti konsep yang belum lengkap              */
  /*   "learning"  = Proyek belajar, dibuat untuk mendalami teknologi        */
  /*   "archived"  = Diarsipkan, tidak dirawat lagi                          */
  /*                                                                         */
  /* repoName: nama repository GitHub. Jika cocok, link, bahasa, dan tanggal */
  /*           push diambil otomatis dari GitHub dan repo itu tidak muncul   */
  /*           dua kali.                                                     */
  /* boost:    bobot kurasi 0 sampai 40 untuk proyek yang TIDAK di-pin.      */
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
      category: "energy",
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
      repo: "https://github.com/muhamadivan1/pantau-distribusi",
      demo: "",
    },
    {
      id: "gerbang-telemetri",
      name: "Gerbang Telemetri",
      repoName: "", // belum ada di GitHub. Isi "gerbang-telemetri" setelah repo-nya di-push
      boost: 22, // lebih rendah dari proyek yang sudah ada di GitHub
      category: "energy",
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
      category: "app",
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
      repo: "https://github.com/muhamadivan1/kasir-toko-mahyu",
      demo: "",
    },
    {
      id: "lifetrack",
      name: "LifeTrack",
      repoName: "", // belum ada di GitHub. Isi "lifetrack" setelah repo-nya di-push
      boost: 15, // bobot kurasi 0 sampai 40, makin besar makin ke atas
      category: "app",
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
      category: "app",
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
      repo: "https://github.com/muhamadivan1/rekap-lamaran",
      demo: "https://muhamadivan1.github.io/rekap-lamaran/",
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
      category: "app",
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
    /* ------------------------------------------------------------------- */
    /* Proyek di bawah ini ditambahkan di v2.1 dari repository GitHub.      */
    /* Semua angka (jumlah test, jumlah soal, dan sebagainya) diambil dari  */
    /* README dan kode di repository masing-masing per 14 Desember 2026.    */
    /* ------------------------------------------------------------------- */
    {
      id: "aiops-telemetry-sentinel",
      name: "AIOps Telemetry Sentinel",
      repoName: "huawei-aiops-telemetry-sentinel",
      boost: 26,
      category: "ai",
      status: "prototype",
      year: "2026",
      tagline: {
        id: "Normalisasi telemetri router, cloud, dan 5G RAN dengan deteksi anomali hibrida",
        en: "Router, cloud and 5G RAN telemetry normalization with hybrid anomaly detection",
      },
      plain: {
        id: "Data kesehatan jaringan dari tiga jenis perangkat dirapikan ke satu format, lalu sistem menandai mana yang bermasalah dan menyiapkan pesan untuk tim yang menangani.",
        en: "Health data from three kinds of network equipment is tidied into one format, then the system flags what is wrong and prepares a message for the team that fixes it.",
      },
      problem: {
        id: "Log router inti, server cloud, dan sel 5G punya format berbeda. Machine learning murni bisa melewatkan pelanggaran SLA yang tiba-tiba, sedangkan ambang statis saja melewatkan penyimpangan halus di banyak metrik.",
        en: "Logs from core routers, cloud servers and 5G cells use different formats. Pure machine learning can miss sudden SLA breaches, while static thresholds alone miss subtle drift across several metrics.",
      },
      solution: {
        id: "Normalizer mengubah ketiga sumber ke Canonical Data Model. Detektor menggabungkan Isolation Forest (scikit-learn) dengan aturan batas SLA, lalu setiap insiden dikirim sebagai payload webhook JSON yang siap dipakai alur kerja low-code.",
        en: "A normalizer converts all three sources into a Canonical Data Model. The detector combines Isolation Forest (scikit-learn) with SLA guardrail rules, and every incident is emitted as a JSON webhook payload ready for low-code workflows.",
      },
      role: {
        id: "Perancang dan pengembang tunggal. Prototipe dengan data contoh, bukan sistem produksi.",
        en: "Sole designer and developer. A prototype on sample data, not a production system.",
      },
      highlights: {
        id: [
          "Pola adapter dan canonical model yang sama dengan tesis, dipakai di domain jaringan",
          "Data contoh 18 rekaman, 3 di antaranya anomali yang sengaja disisipkan",
          "7 test otomatis untuk normalisasi, deteksi, dan payload webhook",
        ],
        en: [
          "The same adapter and canonical model pattern as my thesis, applied to networks",
          "Sample data of 18 records, 3 of them deliberately injected anomalies",
          "7 automated tests for normalization, detection and webhook payloads",
        ],
      },
      stack: ["Python", "scikit-learn", "Isolation Forest", "pytest"],
      repo: "https://github.com/muhamadivan1/huawei-aiops-telemetry-sentinel",
      demo: "",
    },
    {
      id: "aiops-lab",
      name: "AIOps Lab",
      repoName: "aiops-lab",
      boost: 24,
      category: "ai",
      status: "learning",
      year: "2026",
      tagline: {
        id: "Pipeline AIOps yang bisa dijelaskan: normalisasi, deteksi, korelasi alarm, dan akar masalah",
        en: "Explainable AIOps pipeline: normalize, detect, correlate alarms and find the root cause",
      },
      plain: {
        id: "Saat jaringan bermasalah, ratusan alarm berbunyi bersamaan. Proyek ini merangkumnya menjadi beberapa kejadian saja dan menunjuk perangkat yang paling mungkin jadi biang masalahnya.",
        en: "When a network has trouble, hundreds of alarms fire at once. This project boils them down to a few incidents and points at the device most likely to be the cause.",
      },
      problem: {
        id: "Tim operasi jaringan kebanjiran alarm dari banyak vendor dengan format berbeda, sehingga sulit melihat insiden mana yang sebenarnya terjadi dan dari mana asalnya.",
        en: "Network operations teams are flooded with alarms from many vendors in different formats, which makes it hard to see which incidents are really happening and where they start.",
      },
      solution: {
        id: "Data simulasi 9 perangkat dari tiga vendor dinormalisasi lewat adapter, anomali dideteksi dengan z-score bergulir 30 menit, lalu alarm di cabang topologi yang sama digabung menjadi satu insiden dengan perangkat paling hulu sebagai akar masalah.",
        en: "Simulated data from 9 devices and three vendors is normalized through adapters, anomalies are detected with a rolling 30-minute z-score, and alarms on the same topology branch are merged into one incident with the most upstream device as the root cause.",
      },
      role: {
        id: "Proyek belajar pribadi untuk memahami alur AIOps dari ujung ke ujung. Semua data sintetis.",
        en: "Personal learning project to understand the AIOps workflow end to end. All data is synthetic.",
      },
      highlights: {
        id: [
          "500 alarm mentah dirangkum menjadi 3 insiden (kompresi 99,4%)",
          "Z-score mencapai presisi 99% dan recall 100% terhadap gangguan yang disisipkan",
          "Dibandingkan dengan Isolation Forest sebagai pembanding, plus versi browser interaktif",
        ],
        en: [
          "500 raw alarms condensed into 3 incidents (99.4% compression)",
          "The z-score reached 99% precision and 100% recall on the injected faults",
          "Compared against Isolation Forest as a baseline, plus an interactive browser version",
        ],
      },
      stack: ["Python", "JavaScript", "z-score", "unittest"],
      repo: "https://github.com/muhamadivan1/aiops-lab",
      demo: "",
    },
    {
      id: "desa-digital-api",
      name: "Desa Digital API",
      repoName: "Desa-Digital-API",
      boost: 12,
      category: "backend",
      status: "learning",
      year: "2025",
      tagline: {
        id: "REST API layanan desa digital: data warga, bantuan sosial, acara, dan pembangunan",
        en: "Village digital services REST API: residents, social assistance, events and development",
      },
      plain: {
        id: "Mesin di balik aplikasi desa: menyimpan data kepala keluarga dan anggotanya, penerima bantuan sosial, acara desa, dan proyek pembangunan, lalu menyajikannya ke aplikasi lain.",
        en: "The engine behind a village app: it stores households and their members, social assistance recipients, village events and development projects, then serves them to other apps.",
      },
      problem: {
        id: "Data kependudukan, bantuan sosial, dan kegiatan desa biasanya tersebar di buku dan berkas terpisah, sehingga sulit diakses aplikasi warga maupun perangkat desa.",
        en: "Population, social assistance and village activity data usually sit in separate books and files, which makes them hard to reach for resident and staff apps.",
      },
      solution: {
        id: "Backend Laravel 11 dengan autentikasi Laravel Sanctum, endpoint resource dan versi berhalaman untuk setiap data, pola repository, dan pembayaran pendaftaran acara lewat Midtrans.",
        en: "A Laravel 11 backend with Laravel Sanctum authentication, resource and paginated endpoints for every entity, a repository pattern, and event registration payments through Midtrans.",
      },
      role: {
        id: "Pengembang backend. Proyek belajar untuk mendalami REST API Laravel.",
        en: "Backend developer. A learning project to go deeper into Laravel REST APIs.",
      },
      highlights: {
        id: [
          "Data kepala keluarga, anggota keluarga, bantuan sosial dan penerimanya, acara dan pesertanya, pembangunan dan pelamarnya",
          "Semua endpoint dilindungi token Sanctum",
          "Integrasi pembayaran Midtrans untuk peserta acara",
        ],
        en: [
          "Households, family members, social assistance and recipients, events and participants, development projects and applicants",
          "Every endpoint is protected by a Sanctum token",
          "Midtrans payment integration for event participants",
        ],
      },
      stack: ["PHP", "Laravel 11", "Sanctum", "Midtrans", "MySQL"],
      repo: "https://github.com/muhamadivan1/Desa-Digital-API",
      demo: "",
    },
    {
      id: "posko-gangguan",
      name: "Posko Gangguan",
      repoName: "posko-gangguan",
      boost: 34,
      category: "energy",
      status: "done",
      year: "2026",
      tagline: {
        id: "Backend Go untuk tiket gangguan listrik, penugasan regu terdekat, dan pemantauan SLA",
        en: "Go backend for power outage tickets, nearest-crew dispatch and SLA monitoring",
      },
      plain: {
        id: "Saat listrik padam dan laporan berdatangan, aplikasi ini membantu posko memilih laporan paling mendesak, mengirim regu terdekat yang sedang kosong, dan mengingatkan tiket yang hampir lewat batas waktu.",
        en: "When the power goes out and reports pour in, this app helps the dispatch post pick the most urgent report, send the nearest free crew and warn about tickets close to their deadline.",
      },
      problem: {
        id: "Koordinator posko harus cepat menjawab tiga pertanyaan: laporan mana yang paling mendesak, regu mana yang paling dekat dan sedang kosong, dan tiket mana yang mendekati batas waktu.",
        en: "A dispatch coordinator must quickly answer three questions: which report is most urgent, which crew is nearest and free, and which ticket is close to its deadline.",
      },
      solution: {
        id: "Backend Go hanya dengan pustaka standar. Tiket mengikuti mesin status yang menolak lompatan status, regu terdekat dihitung dengan rumus haversine, pengawas SLA berjalan sebagai goroutine, dan perubahan dikirim langsung ke browser lewat Server-Sent Events.",
        en: "A Go backend using only the standard library. Tickets follow a state machine that rejects invalid jumps, the nearest crew is found with the haversine formula, an SLA watcher runs as a goroutine, and changes stream to the browser through Server-Sent Events.",
      },
      role: {
        id: "Perancang dan pengembang tunggal. Data fiktif dan target SLA adalah asumsi demo, tidak berafiliasi dengan perusahaan mana pun.",
        en: "Sole designer and developer. Fictional data and demo SLA targets, not affiliated with any company.",
      },
      highlights: {
        id: [
          "Satu regu tidak bisa ditugaskan ke dua tiket sekaligus, dibuktikan test dengan 100 goroutine",
          "39 fungsi test Go, dijalankan dengan race detector",
          "Satu berkas binary: UI dengan peta Leaflet tertanam lewat go:embed",
        ],
        en: [
          "A crew cannot be assigned to two tickets at once, proven by a test with 100 goroutines",
          "39 Go test functions, run with the race detector",
          "A single binary: the UI with a Leaflet map is embedded through go:embed",
        ],
      },
      stack: ["Go", "Server-Sent Events", "Leaflet", "Docker", "GitHub Actions"],
      repo: "https://github.com/muhamadivan1/posko-gangguan",
      demo: "",
    },
    {
      id: "izin-kerja",
      name: "Izin Kerja & Pemadaman Terencana",
      repoName: "izin-kerja",
      boost: 33,
      category: "energy",
      status: "done",
      year: "2026",
      tagline: {
        id: "Go dan React untuk izin kerja jaringan 20 kV: persetujuan berjenjang, cek bentrok jadwal, checklist K3",
        en: "Go and React for 20 kV work permits: tiered approval, schedule clash checks, safety checklists",
      },
      plain: {
        id: "Sebelum listrik sengaja dipadamkan untuk perbaikan, banyak orang harus setuju dan semua langkah keselamatan harus beres. Aplikasi ini mengatur urutannya dan mencegah dua pekerjaan dijadwalkan di jalur yang sama.",
        en: "Before power is switched off on purpose for maintenance, several people must approve and every safety step must be done. This app keeps that order and stops two jobs from being booked on the same line.",
      },
      problem: {
        id: "Pemadaman terencana melibatkan perencana, supervisor, petugas K3, manajer, dan pengawas lapangan. Tanpa sistem, jadwal bisa bertumpuk, izin disetujui orang yang tidak berwenang, dan pekerjaan dimulai sebelum pengamanan lengkap.",
        en: "Planned outages involve planners, supervisors, safety officers, managers and field supervisors. Without a system, schedules overlap, permits get approved by the wrong people and work starts before safety is in place.",
      },
      solution: {
        id: "Backend Go (pustaka standar) dengan persetujuan berjenjang SPV, K3, lalu manajer bila dampaknya besar, deteksi tumpang tindih jadwal per penyulang, checklist K3 sebelum dan sesudah pekerjaan, serta frontend React untuk dasbor dan kalender mingguan.",
        en: "A Go backend (standard library) with tiered approval from supervisor to safety to manager when the impact is large, per-feeder schedule overlap detection, safety checklists before and after the job, and a React frontend for the dashboard and weekly calendar.",
      },
      role: {
        id: "Perancang dan pengembang tunggal. Data dan aturan adalah asumsi demo, tidak berafiliasi dengan perusahaan mana pun.",
        en: "Sole designer and developer. Data and rules are demo assumptions, not affiliated with any company.",
      },
      highlights: {
        id: [
          "Bentrok dengan izin yang sudah disetujui ditolak dengan HTTP 409 beserta daftar izin yang bentrok",
          "Pemohon tidak bisa menyetujui izinnya sendiri, peran diperiksa di backend",
          "38 fungsi test Go dan CI terpisah untuk backend dan frontend",
        ],
        en: [
          "A clash with an approved permit is rejected with HTTP 409 and the list of clashing permits",
          "Requesters cannot approve their own permit, roles are checked on the backend",
          "38 Go test functions and separate CI for backend and frontend",
        ],
      },
      stack: ["Go", "React 19", "Vite", "Vitest", "Docker"],
      repo: "https://github.com/muhamadivan1/izin-kerja",
      demo: "",
    },
    {
      id: "rutin",
      name: "Rutin",
      repoName: "rutin",
      boost: 28,
      category: "backend",
      status: "active",
      year: "2026",
      tagline: {
        id: "Habit tracker dengan streak dan heatmap setahun, dibangun dengan Rust, Axum, SQLx, dan HTMX",
        en: "Habit tracker with streaks and a yearly heatmap, built with Rust, Axum, SQLx and HTMX",
      },
      plain: {
        id: "Aplikasi untuk membiasakan hal baik: centang kebiasaan setiap hari dengan satu klik, lihat streak bertambah, dan lihat riwayat setahun dalam bentuk kotak-kotak berwarna.",
        en: "An app for building good habits: tick a habit each day with one click, watch the streak grow and see a year of history as coloured squares.",
      },
      problem: {
        id: "Banyak habit tracker memutus streak di hari yang memang tidak dijadwalkan atau memakai zona waktu yang salah, sehingga terasa tidak adil dan membuat orang berhenti memakainya.",
        en: "Many habit trackers break a streak on days that were never scheduled or use the wrong time zone, which feels unfair and makes people quit.",
      },
      solution: {
        id: "Server Rust dengan Axum dan SQLite (SQLx), template Askama yang dicek saat compile, dan HTMX untuk check-in tanpa reload. Streak menghormati jadwal per hari dan zona waktu Asia/Jakarta, lengkap dengan REST API ber-token dan dokumen OpenAPI.",
        en: "A Rust server with Axum and SQLite (SQLx), compile-time checked Askama templates and HTMX for check-ins without reloads. Streaks respect per-day schedules and the Asia/Jakarta time zone, with a token-based REST API and OpenAPI docs.",
      },
      role: {
        id: "Perancang dan pengembang tunggal. Demo online sedang disiapkan.",
        en: "Sole designer and developer. The online demo is being prepared.",
      },
      highlights: {
        id: [
          "Password di-hash argon2, sesi di database dengan cookie HttpOnly",
          "Lebih dari 200 test otomatis, termasuk test keamanan dan alur pengguna",
          "Tetap berfungsi tanpa JavaScript (progressive enhancement)",
        ],
        en: [
          "Passwords hashed with argon2, sessions stored in the database with HttpOnly cookies",
          "More than 200 automated tests, including security and user journey tests",
          "Still works without JavaScript (progressive enhancement)",
        ],
      },
      stack: ["Rust", "Axum", "SQLx", "SQLite", "HTMX", "OpenAPI"],
      repo: "https://github.com/muhamadivan1/rutin",
      demo: "",
    },
    {
      id: "latihan-skd-cpns",
      name: "Latihan SKD CPNS",
      repoName: "latihan-skd-cpns",
      boost: 18,
      category: "app",
      status: "active",
      year: "2026",
      tagline: {
        id: "Aplikasi web persiapan SKD CPNS 2026 yang tetap jalan tanpa internet",
        en: "Offline-capable web app for the 2026 CPNS civil service basic exam (SKD)",
      },
      plain: {
        id: "Tempat belajar untuk tes CPNS: ringkasan materi, ratusan soal latihan dengan pembahasan, dan simulasi ujian dengan waktu seperti aslinya. Bisa dibuka di HP walau sedang tidak ada sinyal.",
        en: "A study place for the civil service exam: material summaries, hundreds of practice questions with explanations and timed mock exams. Works on a phone even without signal.",
      },
      problem: {
        id: "Bahan belajar SKD tersebar di banyak tempat, dan latihan yang ada jarang mencatat soal yang salah atau soal yang dikerjakan terlalu lama.",
        en: "SKD study material is scattered, and most practice tools do not track wrong answers or questions that took too long.",
      },
      solution: {
        id: "Aplikasi web statis (PWA) dengan service worker. Berisi materi, latihan per topik, try out berwaktu, pengulangan soal salah, kalkulator nilai, dan salinan data formasi.",
        en: "A static web app (PWA) with a service worker. It holds study material, topic practice, timed mock exams, wrong-answer repetition, a score calculator and a copy of the job formation data.",
      },
      role: {
        id: "Perancang dan pengembang. Dipakai sendiri untuk persiapan seleksi. Soal disusun baru mengikuti kisi-kisi, bukan soal asli.",
        en: "Designer and developer, used for my own preparation. Questions are newly written from the official outline, not real exam items.",
      },
      highlights: {
        id: [
          "26 bab materi TWK, TIU, dan TKP serta 201 soal dengan pembahasan",
          "3 paket try out 110 soal 100 menit dengan detektor soal lambat",
          "Soal salah diulang sampai benar dua kali berturut-turut",
        ],
        en: [
          "26 chapters of TWK, TIU and TKP material plus 201 questions with explanations",
          "3 mock exams of 110 questions in 100 minutes with a slow-question detector",
          "Wrong answers repeat until answered right twice in a row",
        ],
      },
      stack: ["JavaScript", "HTML", "CSS", "PWA", "Service Worker"],
      repo: "https://github.com/muhamadivan1/latihan-skd-cpns",
      demo: "https://muhamadivan1.github.io/latihan-skd-cpns/",
    },
    {
      id: "cpns-app",
      name: "CPNS 2026 (Web dan HP)",
      repoName: "cpns-app",
      boost: 14,
      category: "app",
      status: "active",
      year: "2026",
      tagline: {
        id: "Pencarian formasi, latihan, dan try out CPNS dalam versi web dan aplikasi Expo",
        en: "CPNS job search, practice and mock exams as a web app and an Expo mobile app",
      },
      plain: {
        id: "Satu aplikasi untuk mencari lowongan CPNS yang cocok dengan jurusan, melihat persaingan per instansi, berlatih soal, dan mengecek berkas, tersedia di browser dan di HP.",
        en: "One app to find civil service openings that match your degree, see the competition per agency, practise questions and check documents, in the browser and on the phone.",
      },
      problem: {
        id: "Informasi formasi, jumlah pelamar, gaji, dan jadwal seleksi tersebar di banyak pengumuman, sehingga sulit membandingkan peluang antar instansi.",
        en: "Job formations, applicant counts, salaries and selection schedules are spread across many announcements, which makes comparing agencies hard.",
      },
      solution: {
        id: "Monorepo berisi aplikasi web statis, aplikasi Expo untuk HP dengan fitur yang sama, skrip pengolah data, dan salinan mentah Daftar Formasi SSCASN.",
        en: "A monorepo with a static web app, an Expo mobile app with the same features, data processing scripts and a raw snapshot of the SSCASN formation list.",
      },
      role: {
        id: "Perancang dan pengembang. Data formasi adalah salinan bertanggal, wajib dicek ulang ke situs resmi.",
        en: "Designer and developer. Formation data is a dated snapshot that must be rechecked on the official site.",
      },
      highlights: {
        id: [
          "Fitur web dan HP sama: formasi, instansi dan rasio, latihan, try out, gaji, jadwal, berkas",
          "Aplikasi HP bisa dicoba lewat Expo Go dengan memindai QR",
          "Alur pembaruan data formasi terdokumentasi di README",
        ],
        en: [
          "Web and mobile share features: formations, agencies and ratios, practice, mock exams, salary, schedule, documents",
          "The mobile app can be tried with Expo Go by scanning a QR code",
          "The formation data update flow is documented in the README",
        ],
      },
      stack: ["JavaScript", "React Native", "Expo", "Node.js"],
      repo: "https://github.com/muhamadivan1/cpns-app",
      demo: "",
    },
    {
      id: "map-kuliah",
      name: "Map Kuliah",
      repoName: "map-kuliah",
      boost: 12,
      category: "app",
      status: "done",
      year: "2026",
      tagline: {
        id: "Penyimpan berkas kuliah per mata kuliah dengan fitur belajar berbantuan AI",
        en: "Course file organizer per subject with AI-assisted study features",
      },
      plain: {
        id: "Map digital untuk semua berkas kuliah. Setelah materi diunggah, aplikasi bisa menjelaskan isinya, membuat soal latihan, dan membuat kartu hafalan dari berkas itu.",
        en: "A digital folder for all course files. Once material is uploaded, the app can explain it, create practice questions and make flashcards from it.",
      },
      problem: {
        id: "Materi, quiz, tugas, UTS, dan UAS tersebar di banyak tempat, dan belajar ulang dari berkas yang banyak itu memakan waktu.",
        en: "Slides, quizzes, assignments and exams are scattered, and studying from that many files takes a lot of time.",
      },
      solution: {
        id: "Aplikasi satu berkas HTML tanpa framework. Teks PDF, PPTX, dan DOCX diambil di browser dengan pdf.js dan JSZip, lalu dikirim sebagai sumber untuk tanya jawab, quiz pilihan ganda, dan kartu hafalan.",
        en: "A single-file HTML app with no framework. Text from PDF, PPTX and DOCX files is extracted in the browser with pdf.js and JSZip, then used as the source for Q&A, multiple-choice quizzes and flashcards.",
      },
      role: {
        id: "Perancang dan pengembang. Berjalan sebagai Claude Artifact karena memakai penyimpanan dan AI dari runtime Claude.",
        en: "Designer and developer. Runs as a Claude Artifact because it uses Claude's runtime storage and AI.",
      },
      highlights: {
        id: [
          "Map per mata kuliah dengan kode kelas, dosen, dan jumlah berkas per jenis",
          "Quiz otomatis dengan jumlah, tingkat kesulitan, dan topik yang bisa diatur, plus riwayat nilai",
          "Mode terang dan gelap mengikuti perangkat",
        ],
        en: [
          "Folders per subject with class code, lecturer and file counts per type",
          "Automatic quizzes with adjustable count, difficulty and topic, plus a score history",
          "Light and dark mode follow the device",
        ],
      },
      stack: ["JavaScript", "HTML", "pdf.js", "JSZip", "Claude Artifact"],
      repo: "https://github.com/muhamadivan1/map-kuliah",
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
    // Proyek yang DISEMATKAN, ditulis PERSIS seperti urutan pin di halaman
    // profil GitHub (github.com/muhamadivan1, bagian "Pinned").
    // Isi dengan nama repository, atau id proyek di atas untuk proyek tanpa repo.
    // Proyek di daftar ini selalu tampil paling atas dengan label "Disematkan".
    // Cara mengubah: di GitHub klik "Customize your pins", lalu samakan daftar ini.
    pinned: [
      "flowbeat-tesis",
      "pantau-distribusi",
      "huawei-aiops-telemetry-sentinel",
      "aiops-lab",
      "Desa-Digital-API",
      "kasir-toko-mahyu",
    ],

    // Repository yang tidak pernah tampil di bagian Proyek.
    // "muhamadivan1" adalah repo README profil, bukan proyek.
    exclude: ["muhamadivan1.github.io", "muhamadivan1", "devlearn"],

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
        weight: 5, // sistem kelistrikan dan telemetri (bidang yang sedang saya incar)
        keywords: ["listrik", "penyulang", "gardu", "scada", "modbus", "telemetri", "telemetry", "gangguan", "pemadaman", "energi", "energy", "saidi"],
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

    // Kategori untuk repo otomatis (yang tidak ada di daftar projects).
    // Aturan dicek dari atas, aturan pertama yang cocok dipakai, jadi urutannya
    // penting: "energy" dicek paling awal karena proyek kelistrikan juga sering
    // memuat kata "data" atau "api".
    // Paksa kategori lewat topik GitHub, misalnya "category-data".
    categoryRules: [
      { category: "energy", keywords: ["listrik", "penyulang", "gardu", "pln", "scada", "modbus", "gangguan", "pemadaman", "kv", "saidi", "saifi"] },
      { category: "ai", keywords: ["ai", "ml", "machine", "llm", "rag", "aiops", "anomaly", "nlp"] },
      { category: "backend", keywords: ["api", "backend", "laravel", "flask", "fastapi", "axum", "middleware"] },
      { category: "data", keywords: ["data", "sql", "analytics", "analysis", "analisis", "pandas", "etl"] },
    ],
    defaultCategory: "app", // selain di atas dianggap aplikasi web atau mobile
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
  /* PUBLIKASI                                                               */
  /*                                                                         */
  /* Setiap publikasi punya kolom:                                           */
  /*   year  : tahun terbit                                                  */
  /*   type  : "article" (jurnal atau prosiding) atau "book" (buku)          */
  /*   title : judul asli, jangan diterjemahkan                              */
  /*   venue : nama jurnal, konferensi, atau penerbit                        */
  /*   doi   : nomor DOI TANPA "https://doi.org/" ("" bila tidak ada).       */
  /*           Tautan DOI dibuat otomatis oleh app.js dari kolom ini.        */
  /*   isbn  : nomor ISBN untuk buku ("" bila tidak ada). Buku biasanya      */
  /*           tidak punya DOI, jadi ISBN yang dipakai sebagai identitas.    */
  /*   url   : tautan lain bila tidak ada DOI, misalnya halaman penerbit.    */
  /*                                                                         */
  /* Semua DOI dan ISBN di bawah sudah dicek ulang pada 14 Desember 2026.   */
  /* ----------------------------------------------------------------------- */
  publications: [
    {
      year: "2025",
      type: "book",
      title: "Fundamental Kecerdasan Buatan: Dari Generatif AI ke Sistem Agentik",
      venue: "Yayasan Kita Menulis, Maret 2025 (penulis bersama)",
      doi: "",
      isbn: "978-623-113-792-0",
      url: "https://kitamenulis.id/2025/03/25/fundamental-kecerdasan-buatan-dari-generatif-ai-ke-sistem-agentik/",
    },
    {
      year: "2025",
      type: "book",
      title: "ChatGPT dan Etika dalam Kecerdasan Buatan",
      venue: "Yayasan Kita Menulis, April 2025 (penulis bersama)",
      doi: "",
      isbn: "978-623-113-806-4",
      url: "https://kitamenulis.id/2025/04/11/chatgpt-dan-etika-dalam-kecerdasan-buatan%E2%81%A0/",
    },
    {
      year: "2025",
      type: "article",
      title: "Internet of Things for Urban Infrastructure: Applications, Challenges, and Future Directions. A Review",
      venue: "AQILA Journal, 2(2), 71-84",
      doi: "10.62123/aqila.v2i2.102",
      isbn: "",
      url: "",
    },
    {
      year: "2025",
      type: "article",
      title: "Leveraging ICT to Enhance Bioenergy Production from Agricultural Waste: A Systematic Review",
      venue: "Gunung Djati Conference Series, 61(1), 77-88",
      doi: "10.15575/gdcs.v61i1.3269",
      isbn: "",
      url: "",
    },
    {
      year: "2024",
      type: "article",
      title: "Backend Architectures for IoT Integration in Remote Patient Monitoring Systems: A Systematic Literature Review",
      venue: "2024 4th International Conference on Electronic and Electrical Engineering and Intelligent System (ICE3IS), IEEE",
      doi: "10.1109/ICE3IS62977.2024.10775905",
      isbn: "",
      url: "",
    },
    {
      year: "2024",
      type: "article",
      title: "Business Process Management in IT Company: Systematic Literature Review",
      venue: "SITEKNIK, 1(2), 57-67",
      doi: "10.5281/zenodo.14715015",
      isbn: "",
      url: "",
    },
    {
      year: "2023",
      type: "article",
      title: "Implementation of MVC Architecture on RESTful API for Monitoring Covid-19 Patient Condition Parameters using Laravel Framework with Waterfall Method",
      venue: "Proceedings of ICOEINS 2023, Atlantis Press (Springer Nature), 258-270",
      doi: "10.2991/978-94-6463-340-5_23",
      isbn: "",
      url: "",
    },
  ],
  scholar: "", // isi dengan alamat profil Google Scholar, contoh: "https://scholar.google.com/citations?user=XXXX"

};

// Agar file ini juga bisa dibaca oleh Node.js saat menjalankan test (tests/run-tests.mjs).
if (typeof module !== "undefined" && module.exports) {
  module.exports = PORTFOLIO;
}
