/**
 * github-projects.js
 * ---------------------------------------------------------------------------
 * Menyusun daftar proyek secara otomatis dari dua sumber:
 *
 *   1. Proyek kurasi di data.js  -> punya cerita lengkap (masalah, solusi, peran)
 *   2. Repository publik GitHub  -> selalu mengikuti apa yang terakhir di-push
 *
 * Keduanya digabung, lalu DIURUTKAN berdasarkan skor relevansi dengan profil
 * lulusan S2 Sistem Informasi (bukan berdasarkan tanggal seperti bagian
 * "Aktivitas GitHub terbaru").
 *
 * Skor = bobot kurasi + kecocokan kata kunci profil + topik GitHub
 *        + bukti kualitas (deskripsi, demo, bintang) + keaktifan
 *
 * Semua angka bobot dan kata kunci diatur di data.js (PORTFOLIO.ranking),
 * jadi urutan bisa disetel tanpa mengubah file ini.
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
 * Urutan aturan penting: "ai" dicek sebelum "data", "data" sebelum "backend".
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
      };
    });

  // B. Repository yang belum ada di data.js, otomatis menjadi proyek baru.
  const fromGithub = repos
    .filter((r) => !used.has(r.repoName.toLowerCase()) && isEligible(r, config))
    .map((r) => {
      const statusTopic = r.topics.find((t) => t.startsWith("status-"));
      return {
        id: `gh-${r.repoName}`,
        source: "github",
        name: r.repoName,
        repoName: r.repoName,
        tagline: r.descriptionText,
        descriptionText: r.descriptionText,
        status: statusTopic ? statusTopic.replace("status-", "") : "",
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

  // C. Beri kategori dan skor, lalu urutkan.
  return [...fromCurated, ...fromGithub]
    .map((item) => {
      const { score, reasons } = scoreItem(item, config, now);
      return { ...item, category: item.category || categorize(item, config), score, reasons };
    })
    // Repo otomatis harus mencapai skor minimum (misal repo latihan kursus tersaring).
    // Proyek kurasi selalu tampil karena sudah Anda pilih sendiri.
    .filter((item) => item.source === "curated" || item.score >= (config.minScore || 0))
    .sort((a, b) => b.score - a.score || new Date(b.pushedAt || 0) - new Date(a.pushedAt || 0) || a.name.localeCompare(b.name));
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

const GithubProjects = { normalizeRepo, isEligible, categorize, scoreItem, buildProjectList, latestRepos, yearRange };

if (typeof module !== "undefined" && module.exports) {
  module.exports = GithubProjects;
}
