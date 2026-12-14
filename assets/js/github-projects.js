/**
 * github-projects.js
 * ---------------------------------------------------------------------------
 * Menyusun daftar proyek secara otomatis dari dua sumber:
 *
 *   1. Proyek kurasi di data.js  -> punya cerita lengkap (masalah, solusi, peran)
 *   2. Repository publik GitHub  -> selalu mengikuti apa yang terakhir di-push
 *
 * Keduanya digabung, lalu DIURUTKAN dengan dua aturan:
 *
 *   1. Proyek yang DISEMATKAN (pinned) selalu paling atas, persis mengikuti
 *      urutan di PORTFOLIO.ranking.pinned. Daftar ini disamakan dengan
 *      repository yang di-pin di halaman profil GitHub.
 *   2. Sisanya diurutkan berdasarkan skor relevansi dengan profil lulusan
 *      S2 Sistem Informasi (bukan berdasarkan tanggal seperti bagian
 *      "Aktivitas GitHub terbaru").
 *
 * Skor = bobot kurasi + kecocokan kata kunci profil + topik GitHub
 *        + bukti kualitas (deskripsi, demo, bintang) + keaktifan
 *
 * Setiap proyek juga punya STATUS yang seragam (lihat bagian 3b):
 *   done = selesai, active = masih dikembangkan, prototype = prototipe,
 *   learning = proyek belajar, archived = diarsipkan.
 *
 * Semua angka bobot, kata kunci, dan daftar pin diatur di data.js
 * (PORTFOLIO.ranking), jadi urutan bisa disetel tanpa mengubah file ini.
 *
 * File ini berisi logika murni (tanpa DOM dan tanpa fetch) agar bisa diuji
 * lewat Node.js. Pengambilan data dari GitHub ada di app.js.
 */

const DAY_MS = 24 * 60 * 60 * 1000;

/* --------------------------------------------------------------------------
 * 1. Alat bantu teks
 * ------------------------------------------------------------------------ */

/** Ubah teks menjadi huruf kecil dan pisahkan per kata. "Data-Analyst API" -> ["data","analyst","api"] */
function words(text) {
  return String(text || "")
    .toLowerCase()
    .split(/[^a-z0-9+#]+/)
    .filter(Boolean);
}

/** Kumpulkan semua kata dari nama, deskripsi, topik, bahasa, dan stack. */
function wordSetOf(item) {
  const parts = [item.repoName, item.name, item.descriptionText, item.language, ...(item.topics || []), ...(item.stack || [])];
  return new Set(parts.flatMap(words));
}

/* --------------------------------------------------------------------------
 * 2. Bentuk seragam untuk repository GitHub
 * ------------------------------------------------------------------------ */

/** Ambil hanya kolom yang dibutuhkan dari respons GitHub API. */
function normalizeRepo(repo) {
  return {
    repoName: repo.name,
    name: repo.name,
    descriptionText: repo.description || "",
    language: repo.language || "",
    topics: Array.isArray(repo.topics) ? repo.topics.map((t) => t.toLowerCase()) : [],
    stars: Number(repo.stargazers_count) || 0,
    homepage: repo.homepage || "",
    url: repo.html_url,
    fork: Boolean(repo.fork),
    archived: Boolean(repo.archived),
    createdAt: repo.created_at,
    pushedAt: repo.pushed_at,
  };
}

/** Apakah repository ini boleh tampil di bagian Proyek? */
function isEligible(repo, config) {
  const exclude = new Set((config.exclude || []).map((n) => n.toLowerCase()));
  if (repo.fork || repo.archived) return false; // salinan orang lain atau sudah diarsip
  if (exclude.has(repo.repoName.toLowerCase())) return false; // dikecualikan manual di data.js
  if (repo.topics.includes(config.hideTopic)) return false; // dikecualikan lewat topik GitHub
  if (!repo.descriptionText.trim()) return false; // repo tanpa deskripsi dianggap belum siap tampil
  return true;
}

/* --------------------------------------------------------------------------
 * 3. Kategori (untuk tombol filter)
 * ------------------------------------------------------------------------ */

/**
 * Kategori dipilih dari aturan pertama yang cocok di config.categoryRules.
 * Urutan aturan penting (lihat ranking.categoryRules di data.js): "energy",
 * lalu "ai", "backend", dan "data". Aturan pertama yang cocok yang dipakai.
 * Topik GitHub "category-xxx" (misal category-data) selalu menang.
 */
function categorize(item, config) {
  const forced = (item.topics || []).find((t) => t.startsWith("category-"));
  if (forced) return forced.replace("category-", "");
  const found = wordSetOf(item);
  for (const rule of config.categoryRules) {
    if (rule.keywords.some((k) => found.has(k))) return rule.category;
  }
  return config.defaultCategory;
}

/* --------------------------------------------------------------------------
 * 3b. Status proyek
 * ------------------------------------------------------------------------ */

/**
 * Daftar status yang dikenal, sekaligus urutan tampilnya di tombol filter.
 * Status lain (salah ketik, atau topik GitHub yang tidak dikenal) dianggap
 * kosong supaya tidak muncul label aneh di kartu.
 */
const STATUSES = ["done", "active", "prototype", "learning", "archived"];

/**
 * Tentukan status satu proyek.
 *
 * Urutan sumber (yang pertama ditemukan dipakai):
 *   1. Kolom status di data.js (proyek kurasi), karena Anda yang paling tahu.
 *   2. Repository yang diarsipkan di GitHub otomatis "archived".
 *   3. Topik GitHub "status-xxx", misalnya status-active atau status-done.
 *   4. Selain itu kosong ("").
 *
 * @param {Object} item  proyek kurasi atau repo yang sudah dinormalisasi
 * @returns {string} salah satu isi STATUSES, atau ""
 */
function statusOf(item) {
  const fromData = String(item.status || "").toLowerCase();
  if (STATUSES.includes(fromData)) return fromData;
  if (item.archived) return "archived";
  const topic = (item.topics || []).find((t) => t.startsWith("status-"));
  const fromTopic = topic ? topic.replace("status-", "") : "";
  return STATUSES.includes(fromTopic) ? fromTopic : "";
}

/* --------------------------------------------------------------------------
 * 3c. Proyek yang disematkan (pinned)
 * ------------------------------------------------------------------------ */

/**
 * Posisi proyek di daftar pin, mulai dari 0. Mengembalikan -1 bila tidak di-pin.
 *
 * Daftar pin boleh berisi nama repository GitHub (misal "flowbeat-tesis")
 * atau id proyek di data.js (misal "lifetrack" untuk proyek tanpa repo).
 * Pencocokan tidak membedakan huruf besar dan kecil.
 *
 * @param {Object} item  proyek yang punya repoName dan/atau id
 * @param {string[]} pinned  PORTFOLIO.ranking.pinned
 */
function pinIndexOf(item, pinned) {
  const list = (pinned || []).map((name) => String(name).toLowerCase());
  const keys = [item.repoName, item.id].filter(Boolean).map((k) => String(k).toLowerCase());
  for (const key of keys) {
    const index = list.indexOf(key);
    if (index !== -1) return index;
  }
  return -1;
}

/**
 * Pembanding untuk Array.sort.
 *   1. Proyek yang di-pin di depan, sesuai urutan pin.
 *   2. Lalu skor tertinggi.
 *   3. Bila skor sama, yang paling baru di-push.
 *   4. Bila masih sama, urut abjad supaya hasilnya selalu tetap (stabil).
 */
function compareProjects(a, b) {
  const pinA = a.pinIndex === -1 ? Infinity : a.pinIndex;
  const pinB = b.pinIndex === -1 ? Infinity : b.pinIndex;
  if (pinA !== pinB) return pinA - pinB;
  if (b.score !== a.score) return b.score - a.score;
  const pushed = new Date(b.pushedAt || 0) - new Date(a.pushedAt || 0);
  if (pushed !== 0) return pushed;
  return a.name.localeCompare(b.name);
}

/* --------------------------------------------------------------------------
 * 4. Skor relevansi
 * ------------------------------------------------------------------------ */

/**
 * Hitung skor satu proyek. Mengembalikan { score, reasons } supaya urutan
 * bisa dijelaskan (buka website dengan ?ranking untuk melihat tabelnya).
 */
function scoreItem(item, config, now = new Date()) {
  const w = config.weights;
  const reasons = [];
  let score = 0;
  const add = (points, why) => {
    if (!points) return;
    score += points;
    reasons.push(`${points > 0 ? "+" : ""}${points} ${why}`);
  };

  // a. Bobot kurasi: nilai yang Anda tetapkan sendiri di data.js (0 sampai 40).
  add(item.boost || 0, "kurasi");

  // b. Kecocokan dengan profil: setiap kata kunci hanya dihitung sekali per grup.
  const found = wordSetOf(item);
  let relevance = 0;
  const matched = [];
  for (const group of config.profileKeywords) {
    const hits = group.keywords.filter((k) => found.has(k));
    relevance += hits.length * group.weight;
    matched.push(...hits);
  }
  add(Math.min(relevance, w.relevanceMax), `relevan (${matched.join(", ") || "tidak ada"})`);

  // c. Topik GitHub yang Anda pasang sendiri sebagai penanda.
  if (item.topics?.includes(config.featuredTopic)) add(w.featuredTopic, `topik ${config.featuredTopic}`);
  if (item.topics?.includes(config.portfolioTopic)) add(w.portfolioTopic, `topik ${config.portfolioTopic}`);

  // d. Bukti kualitas yang bisa dilihat perekrut.
  if (item.descriptionText?.trim()) add(w.description, "ada deskripsi");
  if (item.demo || item.homepage) add(w.demo, "ada demo");
  add(Math.min((item.stars || 0) * w.perStar, w.starsMax), "bintang");

  // e. Keaktifan: proyek yang masih dirawat sedikit didahulukan.
  if (item.pushedAt) {
    const days = (now - new Date(item.pushedAt)) / DAY_MS;
    const tier = config.recency.find((r) => days <= r.days);
    if (tier) add(tier.points, `di-push ${Math.max(0, Math.round(days))} hari lalu`);
  }

  return { score, reasons };
}

/* --------------------------------------------------------------------------
 * 5. Penggabungan dan pengurutan
 * ------------------------------------------------------------------------ */

/** Tahun tampil: "2025 - 2026" atau "2026". */
function yearRange(createdAt, pushedAt) {
  const start = createdAt ? new Date(createdAt).getFullYear() : null;
  const end = pushedAt ? new Date(pushedAt).getFullYear() : start;
  if (!start) return String(end || "");
  return start === end ? String(start) : `${start} - ${end}`;
}

/**
 * Gabungkan proyek kurasi dengan repository GitHub lalu urutkan.
 *
 * @param {Array} curated  PORTFOLIO.projects
 * @param {Array|null} rawRepos  respons GitHub API, atau null jika gagal diambil
 * @param {Object} config  PORTFOLIO.ranking
 * @returns {Array} proyek terurut, skor tertinggi di atas
 */
function buildProjectList(curated, rawRepos, config, now = new Date()) {
  const repos = (rawRepos || []).map(normalizeRepo);
  const byName = new Map(repos.map((r) => [r.repoName.toLowerCase(), r]));
  const used = new Set();

  // A. Proyek kurasi, diperkaya data GitHub jika repository-nya ditemukan.
  const fromCurated = curated
    .filter((p) => !p.hidden)
    .map((p) => {
      const repo = p.repoName ? byName.get(p.repoName.toLowerCase()) : null;
      if (repo) used.add(repo.repoName.toLowerCase());
      return {
        ...p,
        source: "curated",
        repoName: p.repoName || "",
        descriptionText: [p.tagline?.id, p.tagline?.en, p.problem?.id, p.solution?.id].join(" "),
        topics: repo ? repo.topics : [],
        language: repo ? repo.language : "",
        stars: repo ? repo.stars : 0,
        homepage: repo ? repo.homepage : "",
        pushedAt: repo ? repo.pushedAt : null,
        repo: repo ? repo.url : p.repo, // link dari GitHub selalu yang terbaru
        demo: p.demo || (repo ? repo.homepage : ""),
        archived: repo ? repo.archived : false,
      };
    });

  // B. Repository yang belum ada di data.js, otomatis menjadi proyek baru.
  const fromGithub = repos
    // Repo yang di-pin tetap ikut walau belum punya deskripsi, karena Anda sendiri
    // yang memilihnya untuk dipajang di profil GitHub.
    .filter((r) => !used.has(r.repoName.toLowerCase()) && (isEligible(r, config) || (!r.fork && pinIndexOf(r, config.pinned) !== -1)))
    .map((r) => {
      return {
        id: `gh-${r.repoName}`,
        source: "github",
        name: r.repoName,
        repoName: r.repoName,
        tagline: r.descriptionText,
        descriptionText: r.descriptionText,
        status: "", // diisi oleh statusOf() di langkah C (dari topik status-xxx)
        year: yearRange(r.createdAt, r.pushedAt),
        // Kolom teknologi: bahasa utama + topik, tanpa topik penanda.
        stack: [r.language, ...r.topics.filter((t) => !isMarkerTopic(t, config))].filter(Boolean),
        topics: r.topics,
        language: r.language,
        stars: r.stars,
        homepage: r.homepage,
        pushedAt: r.pushedAt,
        repo: r.url,
        demo: r.homepage,
        boost: 0,
      };
    });

  // C. Lengkapi setiap proyek dengan kategori, status, posisi pin, dan skor.
  return [...fromCurated, ...fromGithub]
    .map((item) => {
      const { score, reasons } = scoreItem(item, config, now);
      const pinIndex = pinIndexOf(item, config.pinned);
      return {
        ...item,
        category: item.category || categorize(item, config),
        status: statusOf(item),
        pinned: pinIndex !== -1, // dipakai app.js untuk menampilkan label "Disematkan"
        pinIndex,
        score,
        reasons: pinIndex !== -1 ? [`pin ke-${pinIndex + 1}`, ...reasons] : reasons,
      };
    })
    // D. Saring. Repo otomatis harus mencapai skor minimum (misal repo latihan
    //    kursus tersaring), kecuali repo itu di-pin. Proyek kurasi selalu tampil
    //    karena sudah Anda pilih sendiri.
    .filter((item) => item.source === "curated" || item.pinned || item.score >= (config.minScore || 0))
    // E. Urutkan: pin dulu, lalu skor (lihat compareProjects di bagian 3c).
    .sort(compareProjects);
}

/** Topik yang hanya berfungsi sebagai penanda, tidak ditampilkan sebagai teknologi. */
function isMarkerTopic(topic, config) {
  return [config.portfolioTopic, config.featuredTopic, config.hideTopic].includes(topic) || /^(status|category)-/.test(topic);
}

/** Urutkan repository untuk bagian "Aktivitas GitHub terbaru" (berdasarkan waktu push). */
function latestRepos(rawRepos, limit = 6) {
  return (rawRepos || [])
    .filter((r) => !r.fork)
    .slice()
    .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
    .slice(0, limit);
}

/** Hitung jumlah proyek per nilai kolom tertentu, misal per kategori atau per status. */
function countBy(projects, field) {
  const counts = {};
  for (const project of projects) {
    const key = project[field] || "";
    counts[key] = (counts[key] || 0) + 1;
  }
  return counts;
}

const GithubProjects = {
  STATUSES,
  normalizeRepo,
  isEligible,
  categorize,
  statusOf,
  pinIndexOf,
  compareProjects,
  scoreItem,
  buildProjectList,
  latestRepos,
  yearRange,
  countBy,
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = GithubProjects;
}
