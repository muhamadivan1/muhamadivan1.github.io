/**
 * i18n.js
 * ---------------------------------------------------------------------------
 * Mengurus dua bahasa (Indonesia dan Inggris).
 *
 * Ada dua jenis teks di website ini:
 *   1. Teks antarmuka (judul bagian, tombol). Disimpan di objek UI_TEXT di bawah.
 *   2. Teks isi (proyek, pengalaman). Disimpan di data.js dalam bentuk { id, en }.
 *
 * Fungsi yang dipakai file lain:
 *   I18n.t("kunci")   -> teks antarmuka sesuai bahasa aktif
 *   I18n.pick(objek)  -> memilih objek.id atau objek.en sesuai bahasa aktif
 *   I18n.setLang("en")
 */

const UI_TEXT = {
  id: {
    nav_projects: "Proyek",
    nav_experience: "Pengalaman",
    nav_skills: "Keahlian",
    nav_contact: "Kontak",
    palette_open: "Cari atau lompat",
    theme_toggle: "Ganti tema terang atau gelap",
    lang_toggle: "Switch to English",
    hero_cta_projects: "Lihat proyek",
    hero_cta_github: "Buka GitHub",
    hero_cta_cv: "Unduh CV",
    demo_title: "Coba inti tesis saya",
    demo_lead: "Dua payload tensimeter dengan struktur berbeda masuk ke satu endpoint, lalu keluar sebagai satu skema kanonik. Ubah angkanya, misalnya sys menjadi 400, lalu kirim lagi.",
    demo_input: "Payload masuk",
    demo_output: "Respons",
    demo_send: "Kirim ke POST /api/v1/ingest",
    demo_reset: "Kembalikan contoh",
    demo_note: "Simulasi di browser dengan data contoh. Implementasi aslinya memakai Laravel 11.",
    demo_bad_json: "JSON tidak valid. Periksa tanda kutip dan koma, lalu kirim lagi.",
    projects_title: "Proyek",
    projects_lead: "Diurutkan dari yang paling relevan dengan bidang saya dan diperbarui otomatis dari GitHub. Pilih salah satu untuk membaca detailnya.",
    filter_all: "Semua",
    filter_backend: "Backend dan API",
    filter_web: "Aplikasi web",
    filter_data: "Data",
    filter_ai: "AI dan ML",
    projects_more: "Tampilkan semua ({n} proyek)",
    projects_less: "Ringkas daftar",
    status_done: "Selesai",
    status_active: "Dikembangkan",
    status_prototype: "Prototipe",
    detail_problem: "Masalah",
    detail_solution: "Solusi",
    detail_role: "Peran saya",
    detail_highlights: "Hasil dan sorotan",
    detail_stack: "Teknologi",
    detail_repo: "Lihat kode",
    detail_demo: "Buka demo",
    detail_close: "Tutup",
    detail_updated: "Terakhir diperbarui",
    detail_from_github: "Proyek ini tampil otomatis dari GitHub. Penjelasan lengkapnya ada di README repository.",
    experience_title: "Pengalaman",
    skills_title: "Keahlian",
    education_title: "Pendidikan",
    cert_title: "Sertifikasi dan pelatihan",
    github_title: "Aktivitas GitHub terbaru",
    github_loading: "Mengambil daftar repository dari GitHub.",
    github_error: "Daftar repository tidak bisa diambil saat ini. Buka profil GitHub untuk melihatnya langsung.",
    github_empty: "Belum ada repository publik.",
    github_updated: "diperbarui",
    contact_title: "Kontak",
    contact_lead: "Terbuka untuk posisi backend developer, system analyst, dan data analyst. Cara tercepat menghubungi saya adalah lewat email.",
    contact_email: "Kirim email",
    palette_placeholder: "Ketik nama bagian atau proyek",
    palette_empty: "Tidak ada yang cocok.",
    palette_goto: "Ke bagian",
    palette_project: "Proyek",
    palette_action: "Aksi",
    footer: "Dibangun dengan HTML, CSS, dan JavaScript tanpa framework.",
    footer_source: "Lihat kode sumber website ini",
  },
  en: {
    nav_projects: "Projects",
    nav_experience: "Experience",
    nav_skills: "Skills",
    nav_contact: "Contact",
    palette_open: "Search or jump",
    theme_toggle: "Toggle light or dark theme",
    lang_toggle: "Ganti ke Bahasa Indonesia",
    hero_cta_projects: "View projects",
    hero_cta_github: "Open GitHub",
    hero_cta_cv: "Download CV",
    demo_title: "Try the core of my thesis",
    demo_lead: "Two blood pressure payloads with different structures go into one endpoint and come out as one canonical schema. Change a number, for example set sys to 400, and send it again.",
    demo_input: "Incoming payload",
    demo_output: "Response",
    demo_send: "Send to POST /api/v1/ingest",
    demo_reset: "Restore sample",
    demo_note: "Simulated in the browser with sample data. The real implementation runs on Laravel 11.",
    demo_bad_json: "Invalid JSON. Check the quotes and commas, then send again.",
    projects_title: "Projects",
    projects_lead: "Ordered by relevance to my field and updated automatically from GitHub. Pick one to read the details.",
    filter_all: "All",
    filter_backend: "Backend and API",
    filter_web: "Web apps",
    filter_data: "Data",
    filter_ai: "AI and ML",
    projects_more: "Show all ({n} projects)",
    projects_less: "Show fewer",
    status_done: "Done",
    status_active: "In development",
    status_prototype: "Prototype",
    detail_problem: "Problem",
    detail_solution: "Solution",
    detail_role: "My role",
    detail_highlights: "Results and highlights",
    detail_stack: "Tech stack",
    detail_repo: "View code",
    detail_demo: "Open demo",
    detail_close: "Close",
    detail_updated: "Last updated",
    detail_from_github: "This project is listed automatically from GitHub. The full write-up is in the repository README.",
    experience_title: "Experience",
    skills_title: "Skills",
    education_title: "Education",
    cert_title: "Certifications and training",
    github_title: "Latest GitHub activity",
    github_loading: "Fetching repositories from GitHub.",
    github_error: "The repository list is unavailable right now. Open the GitHub profile to see it directly.",
    github_empty: "No public repositories yet.",
    github_updated: "updated",
    contact_title: "Contact",
    contact_lead: "Open to backend developer, system analyst and data analyst roles. Email is the fastest way to reach me.",
    contact_email: "Send an email",
    palette_placeholder: "Type a section or project name",
    palette_empty: "Nothing matches.",
    palette_goto: "Go to",
    palette_project: "Project",
    palette_action: "Action",
    footer: "Built with HTML, CSS and JavaScript, no framework.",
    footer_source: "View this site's source code",
  },
};

const I18n = {
  lang: "id",

  /** Baca bahasa tersimpan. Jika belum ada, ikuti bahasa browser. */
  init() {
    let saved = null;
    try {
      saved = localStorage.getItem("lang");
    } catch (e) {
      /* localStorage bisa diblokir browser, abaikan saja */
    }
    const browserLang = (navigator.language || "id").toLowerCase().startsWith("id") ? "id" : "en";
    this.lang = saved === "id" || saved === "en" ? saved : browserLang;
    document.documentElement.lang = this.lang;
  },

  /** Ganti bahasa dan simpan pilihannya. */
  setLang(lang) {
    this.lang = lang === "en" ? "en" : "id";
    document.documentElement.lang = this.lang;
    try {
      localStorage.setItem("lang", this.lang);
    } catch (e) {
      /* tidak apa-apa jika gagal menyimpan */
    }
  },

  /** Ambil teks antarmuka. Jika kunci tidak ada, kembalikan kuncinya agar mudah dilacak. */
  t(key) {
    return UI_TEXT[this.lang][key] ?? UI_TEXT.id[key] ?? key;
  },

  /** Pilih teks isi dari objek { id, en }. Teks biasa dikembalikan apa adanya. */
  pick(value) {
    if (value && typeof value === "object" && !Array.isArray(value) && "id" in value) {
      return value[this.lang] ?? value.id;
    }
    return value;
  },
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = { I18n, UI_TEXT };
}
