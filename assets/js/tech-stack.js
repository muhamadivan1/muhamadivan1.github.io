/**
 * tech-stack.js
 * ---------------------------------------------------------------------------
 * Mengubah daftar tech stack menjadi "Starting XI", yaitu susunan pemain di
 * papan taktik sepak bola. Tujuannya supaya pengunjung awam pun langsung
 * paham peran tiap teknologi:
 *
 *   Kiper          -> version control: menjaga setiap perubahan kode
 *   Lini belakang  -> database dan pengujian: menjaga data tetap aman dan benar
 *   Lini tengah    -> bahasa pemrograman: mesin yang mengatur aliran kerja
 *   Lini depan     -> framework backend, frontend, data/AI: yang dirasakan pengguna
 *   Cadangan       -> teknologi lain yang juga pernah dipakai
 *
 * Sumber data utamanya adalah README profil GitHub (repository muhamadivan1).
 * Bagian tech stack di README itu diperbarui otomatis oleh GitHub Action
 * setiap kali ada teknologi baru di repository publik. Jadi website ini cukup
 * membaca README tersebut, tanpa perlu diubah manual.
 *
 * File ini berisi logika murni (tanpa DOM dan tanpa fetch) supaya bisa diuji
 * dengan Node.js. Pengambilan README ada di app.js.
 */

const TECH_START = "<!-- TECH-STACK:START -->";
const TECH_END = "<!-- TECH-STACK:END -->";

/* --------------------------------------------------------------------------
 * 1. Membaca README profil
 * ------------------------------------------------------------------------ */

/**
 * Ambil bagian tech stack dari README. Utamakan teks di antara penanda
 * TECH-STACK. Kalau penanda belum ada, pakai isi di bawah judul "Tech stack"
 * sampai garis pemisah berikutnya.
 */
function extractTechSection(markdown) {
  const text = String(markdown || "");
  const start = text.indexOf(TECH_START);
  const end = text.indexOf(TECH_END);
  if (start !== -1 && end > start) return text.slice(start + TECH_START.length, end);

  const heading = text.search(/^#{2,4}[^\n]*tech stack[^\n]*$/im);
  if (heading === -1) return "";
  const rest = text.slice(heading);
  const stop = rest.search(/\n-{3,}\s*\n/);
  return stop === -1 ? rest : rest.slice(0, stop);
}

/** Baca satu badge shields.io: nama, warna, logo, dan warna logo. */
function parseBadge(alt, url) {
  let color = "4C6A9A";
  let logo = "";
  let logoColor = "white";
  try {
    const parsed = new URL(url);
    const label = decodeURIComponent(parsed.pathname.split("/badge/")[1] || "");
    const match = label.match(/-([0-9A-Fa-f]{6})$/); // "Python-3776AB" -> 3776AB
    if (match) color = match[1].toUpperCase();
    logo = parsed.searchParams.get("logo") || "";
    logoColor = parsed.searchParams.get("logoColor") || "white";
  } catch (e) {
    /* URL tidak lengkap, pakai warna bawaan */
  }
  return { name: alt.trim(), color, logo, logoColor };
}

/**
 * Ubah markdown tech stack menjadi struktur data.
 * Hasil: { categories: [{ name, items: [{ name, color, logo, logoColor }] }], recent: ["Rust", ...] }
 */
function parseTechStack(markdown) {
  const section = extractTechSection(markdown);
  const categories = [];
  let current = null;

  for (const line of section.split(/\r?\n/)) {
    const heading = line.match(/^\s*\*\*([^*]+)\*\*\s*(<br\s*\/?>)?\s*$/i);
    if (heading) {
      current = { name: heading[1].trim(), items: [] };
      categories.push(current);
      continue;
    }
    const badgeRe = /!\[([^\]]+)\]\((https:\/\/img\.shields\.io\/badge\/[^)\s]+)\)/g;
    let found;
    while ((found = badgeRe.exec(line)) && current) {
      const item = parseBadge(found[1], found[2]);
      if (!current.items.some((existing) => existing.name === item.name)) current.items.push(item);
    }
  }

  const recentLine = section.match(/Recently picked up:\**\s*([^\n]+)/i);
  const recent = recentLine
    ? recentLine[1]
        .replace(/<[^>]+>/g, "")
        .split(",")
        .map((s) => s.replace(/[*_]/g, "").trim())
        .filter(Boolean)
    : [];

  return { categories: categories.filter((c) => c.items.length), recent };
}

/* --------------------------------------------------------------------------
 * 2. Menyusun Starting XI
 * ------------------------------------------------------------------------ */

/** Kelompokkan nama kategori README ke peran di lapangan. */
function roleOfCategory(name) {
  const n = name.toLowerCase();
  if (n.includes("ai tool")) return "ai";
  if (n.includes("language")) return "language";
  if (n.includes("backend")) return "backend";
  if (n.includes("frontend")) return "frontend";
  if (n.includes("database")) return "database";
  if (n.includes("machine") || n.startsWith("data")) return "data";
  if (n.includes("test")) return "testing";
  if (n.includes("ci/cd") || n.includes("deploy")) return "devops";
  return "tools";
}

// Teknologi yang dianggap database walau berada di kategori lain (misalnya "Data & machine learning").
const DATABASE_NAMES = ["mysql", "postgresql", "postgis", "sqlite", "mongodb", "redis", "mariadb", "oracle database", "sql server"];
// Markup tidak dimainkan di lini depan karena hampir semua web memakainya.
const MARKUP_NAMES = ["html", "html5", "css", "css3", "blade"];

/**
 * Susun formasi 4-3-3 dari hasil parseTechStack.
 * Hasil: { gk, def: [4], mid: [3], fwd: [3], bench: [{ name, items }] }
 * Setiap pemain: { name, color, logo, logoColor, category, role, isNew }
 */
function buildFormation(stack) {
  const recent = new Set((stack.recent || []).map((r) => r.toLowerCase()));
  const pool = [];
  for (const cat of stack.categories || []) {
    for (const item of cat.items) {
      const lower = item.name.toLowerCase();
      let role = roleOfCategory(cat.name);
      if (DATABASE_NAMES.includes(lower)) role = "database";
      pool.push({ ...item, category: cat.name, role, isNew: recent.has(lower) });
    }
  }

  const used = new Set();
  const take = (predicate, count) => {
    const picked = [];
    for (const player of pool) {
      if (picked.length >= count) break;
      if (!used.has(player.name) && predicate(player)) {
        picked.push(player);
        used.add(player.name);
      }
    }
    return picked;
  };
  const isRole = (...roles) => (p) => roles.includes(p.role);
  const notMarkup = (p) => !MARKUP_NAMES.includes(p.name.toLowerCase());

  // Kiper: Git bila ada, lalu tools lain.
  const gk = take((p) => p.name.toLowerCase() === "git", 1)[0] || take(isRole("devops"), 1)[0] || take(isRole("tools"), 1)[0] || null;

  // Lini belakang: database, lalu pengujian, lalu deployment.
  const def = [...take(isRole("database"), 2)];
  def.push(...take(isRole("testing"), 4 - def.length));
  def.push(...take(isRole("database"), 4 - def.length));
  def.push(...take(isRole("devops"), 4 - def.length));

  // Lini tengah: bahasa pemrograman (bukan markup).
  const mid = take((p) => p.role === "language" && notMarkup(p), 3);
  mid.push(...take(isRole("backend"), 3 - mid.length));

  // Lini depan: satu framework backend, satu frontend, satu data atau AI.
  const fwd = [
    ...take(isRole("backend"), 1),
    ...take((p) => p.role === "frontend" && notMarkup(p), 1),
    ...take(isRole("data"), 1),
  ];
  fwd.push(...take(isRole("ai", "backend", "frontend"), 3 - fwd.length));

  // Cadangan: sisanya, tetap dikelompokkan sesuai kategori README.
  const bench = (stack.categories || [])
    .map((cat) => ({ name: cat.name, items: pool.filter((p) => p.category === cat.name && !used.has(p.name)) }))
    .filter((group) => group.items.length);

  return { gk, def, mid, fwd, bench };
}

/** Singkatan untuk lingkaran pemain bila ikonnya gagal dimuat. "FastAPI" -> "FA". */
function initials(name) {
  const parts = String(name).replace(/[^A-Za-z0-9 .+#-]/g, "").split(/[\s.-]+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  const caps = String(name).match(/[A-Z]/g);
  if (caps && caps.length >= 2) return caps.slice(0, 2).join("");
  return String(name).slice(0, 2).toUpperCase();
}

/** Jumlah total teknologi (untuk angka di judul bagian). */
function countTech(stack) {
  return (stack.categories || []).reduce((sum, c) => sum + c.items.length, 0);
}

const TechStack = { TECH_START, TECH_END, extractTechSection, parseBadge, parseTechStack, roleOfCategory, buildFormation, initials, countTech };

if (typeof module !== "undefined" && module.exports) {
  module.exports = TechStack;
}
