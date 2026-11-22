/**
 * app.js
 * ---------------------------------------------------------------------------
 * Menghidupkan halaman: mengambil data dari data.js lalu menggambarnya ke
 * index.html, serta menangani semua interaksi pengunjung.
 *
 * Isi file (urut dari atas ke bawah):
 *   1. Alat bantu kecil (el, $, simpan pilihan)
 *   2. Teks antarmuka dan tombol bahasa atau tema
 *   3. Hero
 *   4. Demo adapter
 *   5. Daftar proyek (kurasi + GitHub, urut relevansi), filter, detail
 *   6. Pengalaman, keahlian, pendidikan, sertifikasi
 *   7. Pengambilan data GitHub API (dipakai bagian Proyek dan Aktivitas)
 *   8. Kontak
 *   9. Command palette (Ctrl+K)
 *  10. Mulai
 *
 * Catatan keamanan: semua teks dimasukkan lewat textContent (fungsi el),
 * tidak pernah lewat innerHTML, sehingga aman dari XSS.
 */

/* ========================================================================
 * 1. ALAT BANTU
 * ====================================================================== */

/** Singkatan document.querySelector. */
const $ = (selector) => document.querySelector(selector);

/**
 * Buat elemen HTML dengan aman.
 * Contoh: el("a", { href: "#", class: "btn" }, "Teks")
 */
function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === null || value === undefined || value === false) continue;
    if (key === "class") node.className = value;
    else if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
    else node.setAttribute(key, value === true ? "" : value);
  }
  for (const child of children.flat()) {
    if (child === null || child === undefined || child === false) continue;
    node.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
  return node;
}

/** Kosongkan isi sebuah elemen lalu isi dengan anak baru. */
function fill(target, ...children) {
  target.replaceChildren(...children.flat().filter(Boolean));
}

/** Link ke situs luar selalu dibuka di tab baru dengan aman. */
function externalLink(href, text, className = "") {
  return el("a", { href, class: className, target: "_blank", rel: "noopener noreferrer" }, text);
}

/* ========================================================================
 * 2. TEKS ANTARMUKA, BAHASA, DAN TEMA
 * ====================================================================== */

/** Isi semua elemen yang punya atribut data-i18n dengan teks bahasa aktif. */
function applyStaticText() {
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = I18n.t(node.dataset.i18n);
  });
  const btnLang = $("#btn-lang");
  btnLang.textContent = I18n.lang === "id" ? "EN" : "ID";
  btnLang.setAttribute("aria-label", I18n.t("lang_toggle"));
  $("#btn-theme").setAttribute("aria-label", I18n.t("theme_toggle"));
  $("#palette-input").placeholder = I18n.t("palette_placeholder");
}

function toggleLang() {
  I18n.setLang(I18n.lang === "id" ? "en" : "id");
  renderAll();
}

function toggleTheme() {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  $("#btn-theme").setAttribute("aria-pressed", String(next === "light"));
  try {
    localStorage.setItem("theme", next);
  } catch (e) {
    /* pilihan tema tidak tersimpan, tetapi tetap berlaku di sesi ini */
  }
}

/* ========================================================================
 * 3. HERO
 * ====================================================================== */

function renderHero() {
  const p = PORTFOLIO.profile;
  $("#hero-name").textContent = p.name;
  $("#hero-headline").textContent = I18n.pick(p.headline);
  $("#hero-summary").textContent = I18n.pick(p.summary);
  fill(
    $("#hero-actions"),
    el("a", { class: "btn btn-primary", href: "#proyek" }, I18n.t("hero_cta_projects")),
    externalLink(p.github, I18n.t("hero_cta_github"), "btn"),
    p.cv ? el("a", { class: "btn", href: p.cv, download: true }, I18n.t("hero_cta_cv")) : null,
  );
}

/* ========================================================================
 * 4. DEMO ADAPTER
 * ====================================================================== */

let activeSample = "records"; // kunci di AdapterDemo.SAMPLE_PAYLOADS

function loadSample(key) {
  activeSample = key;
  $("#demo-input").value = JSON.stringify(AdapterDemo.SAMPLE_PAYLOADS[key].payload, null, 2);
  renderDemoTabs();
  runDemo();
}

function renderDemoTabs() {
  fill(
    $("#demo-tabs"),
    Object.entries(AdapterDemo.SAMPLE_PAYLOADS).map(([key, sample]) =>
      el("button", { type: "button", role: "tab", class: "tab", "aria-selected": String(key === activeSample), onclick: () => loadSample(key) }, sample.label),
    ),
  );
}

/** Kirim isi textarea ke fungsi ingest lalu tampilkan responsnya. */
async function runDemo() {
  const statusNode = $("#demo-status");
  const outputNode = $("#demo-output");

  let payload;
  try {
    payload = JSON.parse($("#demo-input").value);
  } catch (e) {
    statusNode.textContent = "400 Bad Request";
    statusNode.dataset.kind = "error";
    outputNode.textContent = I18n.t("demo_bad_json");
    return;
  }

  const response = await AdapterDemo.ingest(payload);
  statusNode.textContent = response.status === 201 ? "201 Created" : "422 Unprocessable";
  statusNode.dataset.kind = response.status === 201 ? "ok" : "error";
  outputNode.textContent = JSON.stringify(response.body, null, 2);
}

function initDemo() {
  $("#demo-send").addEventListener("click", runDemo);
  $("#demo-reset").addEventListener("click", () => loadSample(activeSample));
  loadSample(activeSample);
}

/* ========================================================================
 * 5. PROYEK
 * Daftar proyek = proyek kurasi di data.js + repository GitHub, diurutkan
 * oleh github-projects.js berdasarkan relevansi dengan profil (bukan tanggal).
 * Sebelum data GitHub datang, yang tampil adalah proyek kurasi saja.
 * ====================================================================== */

let activeFilter = "all";
let showAllProjects = false; // false = hanya tampilkan sebanyak ranking.maxVisible
const FILTERS = ["all", "backend", "web", "data", "ai"];
const KNOWN_STATUS = ["done", "active", "prototype"];

/** Daftar proyek terurut. Diisi ulang setiap kali data GitHub berhasil diambil. */
let projectList = GithubProjects.buildProjectList(PORTFOLIO.projects, null, PORTFOLIO.ranking);

function renderFilters() {
  const countOf = (key) => (key === "all" ? projectList.length : projectList.filter((p) => p.category === key).length);
  fill(
    $("#project-filters"),
    FILTERS.filter((key) => key === "all" || countOf(key) > 0) // kategori kosong tidak ditampilkan
      .map((key) =>
        el(
          "button",
          {
            type: "button",
            class: "chip",
            "aria-pressed": String(key === activeFilter),
            onclick: () => {
              activeFilter = key;
              renderFilters();
              renderProjects();
            },
          },
          I18n.t(`filter_${key}`),
          el("span", { class: "chip-count" }, countOf(key)),
        ),
      ),
  );
}

/** Teks ringkas satu baris: proyek kurasi punya dua bahasa, repo GitHub hanya satu. */
function taglineOf(project) {
  return I18n.pick(project.tagline);
}

/** Label status. Repo GitHub tanpa topik status-xxx tidak diberi label. */
function statusOf(project) {
  if (!KNOWN_STATUS.includes(project.status)) return null;
  return el("span", { class: `status status-${project.status}` }, I18n.t(`status_${project.status}`));
}

function renderProjects() {
  // Jika filter yang aktif hilang (misal kategori jadi kosong), kembali ke "Semua".
  if (activeFilter !== "all" && !projectList.some((p) => p.category === activeFilter)) activeFilter = "all";

  const filtered = projectList.filter((p) => activeFilter === "all" || p.category === activeFilter);
  const limit = PORTFOLIO.ranking.maxVisible;
  const visible = showAllProjects ? filtered : filtered.slice(0, limit);

  fill(
    $("#project-list"),
    visible.map((project) =>
      el(
        "li",
        {},
        // Seluruh baris adalah satu tombol supaya mudah diklik dan ramah keyboard.
        el(
          "button",
          { type: "button", class: "project", onclick: () => openProject(project.id) },
          el("span", { class: "project-main" }, el("span", { class: "project-name" }, project.name), el("span", { class: "project-tagline" }, taglineOf(project))),
          el("span", { class: "project-stack" }, project.stack.slice(0, 4).map((s) => el("code", {}, s))),
          el("span", { class: "project-meta" }, statusOf(project), el("span", { class: "project-year" }, project.year)),
        ),
      ),
    ),
  );

  // Tombol tampilkan semua atau ringkas, hanya jika proyeknya lebih dari batas.
  const more = $("#project-more");
  if (filtered.length > limit) {
    more.hidden = false;
    more.textContent = showAllProjects ? I18n.t("projects_less") : I18n.t("projects_more").replace("{n}", filtered.length);
  } else {
    more.hidden = true;
  }
}

function toggleShowAll() {
  showAllProjects = !showAllProjects;
  renderProjects();
  if (!showAllProjects) $("#proyek").scrollIntoView();
}

/** Buka jendela detail untuk satu proyek. */
function openProject(id) {
  const project = projectList.find((p) => p.id === id);
  if (!project) return;
  const dialog = $("#project-dialog");

  const block = (titleKey, body) => el("section", { class: "detail-block" }, el("h3", {}, I18n.t(titleKey)), body);
  const stackLine = (items) => el("p", { class: "stack-line" }, items.map((s) => el("code", {}, s)));

  // Proyek kurasi: cerita lengkap. Repo GitHub: deskripsinya sudah tampil di judul,
  // jadi isi detail cukup teknologi dan tanggal.
  const body =
    project.source === "github"
      ? [
          project.stack.length ? block("detail_stack", stackLine(project.stack)) : null,
          block("detail_updated", el("p", {}, formatDate(project.pushedAt))),
          el("p", { class: "detail-note" }, I18n.t("detail_from_github")),
        ]
      : [
          block("detail_problem", el("p", {}, I18n.pick(project.problem))),
          block("detail_solution", el("p", {}, I18n.pick(project.solution))),
          block("detail_role", el("p", {}, I18n.pick(project.role))),
          block("detail_highlights", el("ul", {}, I18n.pick(project.highlights).map((item) => el("li", {}, item)))),
          block("detail_stack", stackLine(project.stack)),
        ];

  fill(
    dialog,
    el(
      "div",
      { class: "dialog-head" },
      el("div", {}, el("h2", { id: "dialog-title" }, project.name), el("p", {}, taglineOf(project))),
      el("button", { type: "button", class: "tool", onclick: () => dialog.close(), "aria-label": I18n.t("detail_close") }, "Esc"),
    ),
    el("div", { class: "dialog-body" }, body),
    project.repo || project.demo
      ? el(
          "div",
          { class: "dialog-foot actions" },
          project.demo ? externalLink(project.demo, I18n.t("detail_demo"), "btn btn-primary") : null,
          project.repo ? externalLink(project.repo, I18n.t("detail_repo"), "btn") : null,
        )
      : null,
  );
  dialog.showModal();
}

/* ========================================================================
 * 6. PENGALAMAN, KEAHLIAN, PENDIDIKAN, SERTIFIKASI
 * ====================================================================== */

function renderExperience() {
  fill(
    $("#experience-list"),
    PORTFOLIO.experience.map((job) =>
      el(
        "li",
        { class: "timeline-item" },
        el("span", { class: "timeline-period" }, job.period),
        el("div", {}, el("h3", {}, I18n.pick(job.role)), el("p", { class: "timeline-org" }, job.org), el("ul", {}, I18n.pick(job.points).map((point) => el("li", {}, point)))),
      ),
    ),
  );
}

function renderSkills() {
  fill(
    $("#skill-list"),
    PORTFOLIO.skills.map((group) => el("div", { class: "skill-row" }, el("dt", {}, I18n.pick(group.group)), el("dd", {}, group.items.map((item) => el("code", {}, item))))),
  );
}

function renderEducation() {
  fill(
    $("#education-list"),
    PORTFOLIO.education.map((edu) => el("li", {}, el("span", { class: "plain-year" }, edu.period), el("div", {}, el("strong", {}, I18n.pick(edu.title)), el("span", {}, `${edu.org}. ${I18n.pick(edu.note)}`)))),
  );
  fill(
    $("#cert-list"),
    PORTFOLIO.certifications.map((cert) => el("li", {}, el("span", { class: "plain-year" }, cert.year), el("div", {}, el("strong", {}, cert.title), el("span", {}, cert.org)))),
  );
}

/* ========================================================================
 * 7. GITHUB
 * Mengambil repository publik langsung dari GitHub API, jadi bagian Proyek
 * dan Aktivitas GitHub selalu mengikuti isi akun tanpa perlu diubah manual.
 * ====================================================================== */

let repoCache = null; // null = belum diambil, [] = kosong, "error" = gagal

const CACHE_KEY = "github-repos-v1";
const CACHE_MINUTES = 30; // batas GitHub API tanpa login: 60 permintaan per jam per alamat IP

/** Ambil dari cache sessionStorage jika masih baru, supaya tidak boros kuota API. */
function readRepoCache() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(CACHE_KEY));
    if (saved && Date.now() - saved.time < CACHE_MINUTES * 60 * 1000) return saved.repos;
  } catch (e) {
    /* cache rusak atau diblokir, ambil ulang saja */
  }
  return null;
}

function writeRepoCache(repos) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ time: Date.now(), repos }));
  } catch (e) {
    /* tidak masalah jika gagal menyimpan */
  }
}

/**
 * SATU permintaan ke GitHub dipakai untuk dua bagian sekaligus:
 *   - Proyek: diurutkan berdasarkan relevansi (github-projects.js)
 *   - Aktivitas GitHub terbaru: diurutkan berdasarkan waktu push
 */
async function loadRepos() {
  const user = PORTFOLIO.profile.githubUser;
  let repos = readRepoCache();
  if (!repos) {
    try {
      const response = await fetch(`https://api.github.com/users/${user}/repos?sort=pushed&per_page=100`);
      if (!response.ok) throw new Error(`GitHub API ${response.status}`);
      repos = await response.json();
      writeRepoCache(repos);
    } catch (e) {
      repoCache = "error"; // misalnya offline atau kena batas permintaan
      renderRepos(); // bagian Proyek tetap menampilkan proyek kurasi
      return;
    }
  }

  repoCache = repos.filter((repo) => !repo.fork);
  projectList = GithubProjects.buildProjectList(PORTFOLIO.projects, repos, PORTFOLIO.ranking);
  renderFilters();
  renderProjects();
  renderRepos();
  logRanking();
}

/** Tanggal pendek sesuai bahasa: "18 Nov 2026". */
function formatDate(value) {
  if (!value) return "";
  return new Intl.DateTimeFormat(I18n.lang === "id" ? "id-ID" : "en-GB", { day: "numeric", month: "short", year: "numeric" }).format(new Date(value));
}

function renderRepos() {
  const list = $("#repo-list");
  const message = (key) => fill(list, el("li", { class: "repo-message" }, I18n.t(key), " ", externalLink(PORTFOLIO.profile.github, PORTFOLIO.profile.github.replace("https://", ""))));

  if (repoCache === null) return message("github_loading");
  if (repoCache === "error") return message("github_error");
  if (repoCache.length === 0) return message("github_empty");

  fill(
    list,
    GithubProjects.latestRepos(repoCache, 6).map((repo) =>
      el(
        "li",
        { class: "repo" },
        externalLink(repo.html_url, repo.name, "repo-name"),
        el("span", { class: "repo-desc" }, repo.description || ""),
        el("span", { class: "repo-meta" }, repo.language ? el("code", {}, repo.language) : null, `${I18n.t("github_updated")} ${formatDate(repo.pushed_at)}`),
      ),
    ),
  );
}

/** Buka website dengan ?ranking lalu lihat Console (F12) untuk tabel skor. */
function logRanking() {
  if (!new URLSearchParams(location.search).has("ranking")) return;
  console.table(projectList.map((p) => ({ proyek: p.name, sumber: p.source, kategori: p.category, skor: p.score, alasan: p.reasons.join(" | ") })));
}

/* ========================================================================
 * 8. KONTAK
 * ====================================================================== */

function renderContact() {
  const p = PORTFOLIO.profile;
  fill(
    $("#contact-actions"),
    el("a", { class: "btn btn-primary", href: `mailto:${p.email}` }, I18n.t("contact_email")),
    externalLink(p.linkedin, "LinkedIn", "btn"),
    externalLink(p.github, "GitHub", "btn"),
  );
  $("#footer-source").href = p.github;
  $("#year").textContent = new Date().getFullYear();
}

/* ========================================================================
 * 9. COMMAND PALETTE
 * Pencarian cepat ala editor kode. Buka dengan Ctrl+K atau tombol "/".
 * ====================================================================== */

let paletteIndex = 0; // baris yang sedang disorot

/** Susun daftar perintah sesuai bahasa aktif. */
function paletteCommands() {
  const goto = (hash) => () => { location.hash = hash; };
  return [
    { group: "palette_goto", label: I18n.t("projects_title"), run: goto("#proyek") },
    { group: "palette_goto", label: I18n.t("experience_title"), run: goto("#pengalaman") },
    { group: "palette_goto", label: I18n.t("skills_title"), run: goto("#keahlian") },
    { group: "palette_goto", label: I18n.t("education_title"), run: goto("#pendidikan") },
    { group: "palette_goto", label: "GitHub", run: goto("#github") },
    { group: "palette_goto", label: I18n.t("contact_title"), run: goto("#kontak") },
    ...projectList.map((p) => ({ group: "palette_project", label: p.name, run: () => openProject(p.id) })),
    { group: "palette_action", label: I18n.t("theme_toggle"), run: toggleTheme },
    { group: "palette_action", label: I18n.t("lang_toggle"), run: toggleLang },
    { group: "palette_action", label: I18n.t("contact_email"), run: () => { location.href = `mailto:${PORTFOLIO.profile.email}`; } },
  ];
}

function renderPalette() {
  const query = $("#palette-input").value.trim().toLowerCase();
  const matches = paletteCommands().filter((cmd) => cmd.label.toLowerCase().includes(query));
  paletteIndex = Math.min(paletteIndex, Math.max(matches.length - 1, 0));

  fill(
    $("#palette-list"),
    matches.length === 0
      ? el("li", { class: "palette-empty" }, I18n.t("palette_empty"))
      : matches.map((cmd, index) =>
          el(
            "li",
            { role: "option", "aria-selected": String(index === paletteIndex), onclick: () => runPalette(cmd) },
            el("span", { class: "palette-group" }, I18n.t(cmd.group)),
            cmd.label,
          ),
        ),
  );
  $("#palette-list").querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  return matches;
}

function runPalette(cmd) {
  $("#palette").close();
  cmd.run();
}

function openPalette() {
  const palette = $("#palette");
  if (palette.open) return;
  $("#palette-input").value = "";
  paletteIndex = 0;
  palette.showModal();
  renderPalette();
}

function initPalette() {
  const input = $("#palette-input");
  $("#btn-palette").addEventListener("click", openPalette);
  input.addEventListener("input", () => { paletteIndex = 0; renderPalette(); });

  // Panah atas dan bawah untuk memilih, Enter untuk menjalankan.
  input.addEventListener("keydown", (event) => {
    const matches = renderPalette();
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      paletteIndex = (paletteIndex + step + matches.length) % Math.max(matches.length, 1);
      renderPalette();
    } else if (event.key === "Enter" && matches[paletteIndex]) {
      event.preventDefault();
      runPalette(matches[paletteIndex]);
    }
  });

  // Pintasan global. Tombol "/" diabaikan saat pengunjung sedang mengetik.
  document.addEventListener("keydown", (event) => {
    const typing = ["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName);
    if ((event.key.toLowerCase() === "k" && (event.ctrlKey || event.metaKey)) || (event.key === "/" && !typing)) {
      event.preventDefault();
      openPalette();
    }
  });
}

/** Tutup dialog saat area gelap di luar kotak diklik. */
function closeOnBackdrop(dialog) {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}

/* ========================================================================
 * 10. MULAI
 * ====================================================================== */

/** Gambar ulang semua bagian. Dipanggil saat awal dan saat bahasa diganti. */
function renderAll() {
  applyStaticText();
  renderHero();
  renderFilters();
  renderProjects();
  renderExperience();
  renderSkills();
  renderEducation();
  renderRepos();
  renderContact();
}

function start() {
  I18n.init();
  renderAll();
  initDemo();
  initPalette();
  $("#btn-lang").addEventListener("click", toggleLang);
  $("#btn-theme").addEventListener("click", toggleTheme);
  $("#project-more").addEventListener("click", toggleShowAll);
  closeOnBackdrop($("#project-dialog"));
  closeOnBackdrop($("#palette"));
  loadRepos();
}

start();
