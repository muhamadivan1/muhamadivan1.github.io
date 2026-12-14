/**
 * app.js (versi 2)
 * ---------------------------------------------------------------------------
 * Menghidupkan halaman: membaca data.js, GitHub API, dan README profil GitHub,
 * lalu menggambarnya ke index.html. Juga menangani semua interaksi.
 *
 * Isi file (urut dari atas ke bawah):
 *   1. Alat bantu kecil (el, $, waktu relatif, simpan pilihan)
 *   2. Bahasa, tema, dan gaya baca (Umum atau Teknis)
 *   3. Hero dan papan skor GitHub
 *   4. Proyek (kurasi + GitHub, urut relevansi), filter, detail
 *   5. Starting XI (tech stack dari README profil GitHub)
 *   6. Demo adapter
 *   7. Aktivitas GitHub (feed)
 *   8. Perjalanan, publikasi, kontak
 *   9. Pengambilan data (GitHub API dan README) dengan cache
 *  10. Command palette (Ctrl+K)
 *  11. Navigasi aktif dan mulai
 *
 * Catatan keamanan: semua teks dimasukkan lewat textContent (fungsi el),
 * tidak pernah lewat innerHTML, sehingga aman dari XSS walau data datang
 * dari GitHub.
 */

/* ========================================================================
 * 1. ALAT BANTU
 * ====================================================================== */

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

/** Buat elemen HTML dengan aman. Contoh: el("a", { href: "#", class: "btn" }, "Teks") */
function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === null || value === undefined || value === false) continue;
    if (key === "class") node.className = value;
    else if (key === "style") Object.entries(value).forEach(([prop, v]) => node.style.setProperty(prop, v));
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

/** Simpan pilihan pengunjung. Gagal diam-diam bila browser memblokir penyimpanan. */
function remember(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (e) {
    /* pilihan tetap berlaku di sesi ini */
  }
}

/** Tanggal pendek sesuai bahasa: "18 Nov 2026". */
function formatDate(value) {
  if (!value) return "";
  return new Intl.DateTimeFormat(I18n.lang === "id" ? "id-ID" : "en-GB", { day: "numeric", month: "short", year: "numeric" }).format(new Date(value));
}

/** Waktu relatif: "3 jam lalu". Dipakai di papan skor dan feed. */
function ago(value) {
  const minutes = Math.max(0, Math.round((Date.now() - new Date(value)) / 60000));
  const pick = (key, n) => I18n.t(key).replace("{n}", n);
  if (minutes < 1) return I18n.t("ago_now");
  if (minutes < 60) return pick("ago_min", minutes);
  if (minutes < 60 * 24) return pick("ago_hour", Math.round(minutes / 60));
  if (minutes < 60 * 24 * 30) return pick("ago_day", Math.round(minutes / 1440));
  if (minutes < 60 * 24 * 365) return pick("ago_month", Math.round(minutes / 43200));
  return pick("ago_year", Math.round(minutes / 525600));
}

/* ========================================================================
 * 2. BAHASA, TEMA, DAN GAYA BACA
 * ====================================================================== */

function applyStaticText() {
  $$("[data-i18n]").forEach((node) => {
    node.textContent = I18n.t(node.dataset.i18n);
  });
  const btnLang = $("#btn-lang");
  btnLang.textContent = I18n.lang === "id" ? "EN" : "ID";
  btnLang.setAttribute("aria-label", I18n.t("lang_toggle"));
  $("#btn-theme").setAttribute("aria-label", I18n.t("theme_toggle"));
  $("#palette-input").placeholder = I18n.t("palette_placeholder");
  syncReadButtons();
}

function toggleLang() {
  I18n.setLang(I18n.lang === "id" ? "en" : "id");
  renderAll();
}

function toggleTheme() {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  $("#btn-theme").setAttribute("aria-pressed", String(next === "light"));
  remember("theme", next);
}

/**
 * Gaya baca: "plain" (bahasa sehari-hari) atau "tech" (istilah teknis).
 * Teks statis diatur lewat CSS (.only-plain dan .only-tech). Teks proyek
 * digambar ulang karena isinya dipilih di JavaScript.
 */
function readMode() {
  return document.documentElement.dataset.read === "tech" ? "tech" : "plain";
}

function setRead(mode) {
  document.documentElement.dataset.read = mode === "tech" ? "tech" : "plain";
  remember("read", readMode());
  syncReadButtons();
  renderProjects();
  renderXi();
}

function syncReadButtons() {
  $$("[data-read-set]").forEach((btn) => btn.setAttribute("aria-pressed", String(btn.dataset.readSet === readMode())));
}

/* ========================================================================
 * 3. HERO DAN PAPAN SKOR
 * ====================================================================== */

function renderHero() {
  const p = PORTFOLIO.profile;
  $("#hero-name").textContent = p.name;
  $("#hero-role").textContent = I18n.pick(p.role);
  $("#hero-plain").textContent = I18n.pick(p.plain);
  $("#hero-tech").textContent = I18n.pick(p.headline);
  fill(
    $("#hero-actions"),
    el("a", { class: "btn btn-primary", href: "#proyek" }, I18n.t("hero_cta_projects")),
    el("a", { class: "btn", href: "#kontak" }, I18n.t("hero_cta_contact")),
    p.cv ? el("a", { class: "btn btn-ghost", href: p.cv, download: true }, I18n.t("hero_cta_cv")) : null,
  );
  fill(
    $("#hero-facts"),
    (p.facts || []).map((f) => el("div", {}, el("dt", {}, f.value), el("dd", {}, I18n.pick(f.label)))),
  );
}

/** Angka di papan skor dihitung dari daftar repo publik (tanpa fork). */
function renderBoard() {
  const stats = $("#board-stats");
  const last = $("#board-last");
  if (repoCache === null) {
    fill(stats);
    return fill(last, el("p", { class: "skeleton" }, I18n.t("board_loading")));
  }
  if (repoCache === "error" || repoCache.length === 0) {
    fill(stats);
    return fill(last, el("p", { class: "skeleton" }, I18n.t("board_error")));
  }

  const languages = new Set(repoCache.map((r) => r.language).filter(Boolean));
  const stars = repoCache.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
  const stat = (value, key) => el("div", {}, el("dd", {}, value), el("dt", {}, I18n.t(key)));
  fill(stats, stat(repoCache.length, "board_repos"), stat(languages.size, "board_langs"), stat(stars, "board_stars"));

  const latest = GithubProjects.latestRepos(repoCache, 4);
  fill(
    last,
    el("span", { class: "label" }, I18n.t("board_last")),
    el(
      "ol",
      { class: "ticker" },
      latest.map((repo) => el("li", {}, externalLink(repo.html_url, repo.name), el("time", { datetime: repo.pushed_at }, ago(repo.pushed_at)))),
    ),
  );
}

/* ========================================================================
 * 4. PROYEK
 * ====================================================================== */

/*
 * Dua filter bekerja bersamaan:
 *   activeFilter  -> kategori (Backend, Kelistrikan, AI, Data, Aplikasi)
 *   activeStatus  -> status (Selesai, Dikembangkan, Prototipe, Proyek belajar, Diarsipkan)
 * Proyek tampil bila cocok dengan KEDUANYA. "all" berarti tidak menyaring.
 */
let activeFilter = "all";
let activeStatus = "all";
let showAllProjects = false;

// Urutan tombol kategori. Kategori yang tidak punya proyek otomatis disembunyikan.
const FILTERS = ["all", "backend", "energy", "ai", "data", "app"];

// Daftar status diambil dari github-projects.js supaya hanya ada satu sumber kebenaran.
const KNOWN_STATUS = GithubProjects.STATUSES;

/** Daftar proyek terurut. Diisi ulang setiap kali data GitHub berhasil diambil. */
let projectList = GithubProjects.buildProjectList(PORTFOLIO.projects, null, PORTFOLIO.ranking);

/** Apakah proyek lolos kedua filter? Dipakai oleh daftar proyek dan penghitung tombol. */
function matchesFilters(project, category = activeFilter, status = activeStatus) {
  const okCategory = category === "all" || project.category === category;
  const okStatus = status === "all" || project.status === status;
  return okCategory && okStatus;
}

/**
 * Satu baris tombol filter (chip).
 * @param {string} containerId  id elemen pembungkus di index.html
 * @param {string[]} keys       nilai setiap tombol, "all" selalu di depan
 * @param {string} active       nilai yang sedang dipilih
 * @param {Function} label      mengubah nilai menjadi teks tombol
 * @param {Function} count      menghitung jumlah proyek untuk nilai itu
 * @param {Function} onPick     dijalankan saat tombol ditekan
 */
function renderChipRow(containerId, keys, active, label, count, onPick) {
  fill(
    $(containerId),
    keys
      .filter((key) => key === "all" || count(key) > 0) // sembunyikan tombol yang isinya nol
      .map((key) =>
        el(
          "button",
          {
            type: "button",
            class: "chip",
            "aria-pressed": String(key === active), // dibaca pembaca layar sebagai tombol aktif
            onclick: () => onPick(key),
          },
          label(key),
          el("span", { class: "chip-count" }, count(key)),
        ),
      ),
  );
}

function renderFilters() {
  // Angka di tombol kategori dihitung dengan memperhitungkan status yang sedang dipilih,
  // dan sebaliknya, supaya angka selalu sama dengan jumlah kartu yang akan muncul.
  renderChipRow(
    "#project-filters",
    FILTERS,
    activeFilter,
    (key) => I18n.t(`filter_${key}`),
    (key) => projectList.filter((p) => matchesFilters(p, key, activeStatus)).length,
    (key) => {
      activeFilter = key;
      renderFilters();
      renderProjects();
    },
  );
  renderChipRow(
    "#project-status-filters",
    ["all", ...KNOWN_STATUS],
    activeStatus,
    (key) => (key === "all" ? I18n.t("filter_status_all") : I18n.t(`status_${key}`)),
    (key) => projectList.filter((p) => matchesFilters(p, activeFilter, key)).length,
    (key) => {
      activeStatus = key;
      renderFilters();
      renderProjects();
    },
  );
}

/** Teks kartu: mode Umum memakai penjelasan sederhana bila ada. */
function cardTextOf(project) {
  if (readMode() === "plain" && project.plain) return I18n.pick(project.plain);
  return I18n.pick(project.tagline);
}

/** Label status berwarna, misal "Selesai". null bila status tidak dikenal. */
function statusBadgeOf(project) {
  if (!KNOWN_STATUS.includes(project.status)) return null;
  return el("span", { class: `status status-${project.status}` }, I18n.t(`status_${project.status}`));
}

/** Label kecil "Disematkan" untuk proyek yang di-pin di profil GitHub. */
function pinBadgeOf(project) {
  if (!project.pinned) return null;
  return el("span", { class: "pin-badge", title: I18n.t("pinned_hint") }, I18n.t("pinned"));
}

function renderProjects() {
  // Bila kombinasi filter ternyata kosong (misal setelah data GitHub berubah), kembali ke "Semua".
  if (!projectList.some((p) => matchesFilters(p))) {
    activeFilter = "all";
    activeStatus = "all";
    renderFilters();
  }
  const filtered = projectList.filter((p) => matchesFilters(p));
  const limit = PORTFOLIO.ranking.maxVisible;
  const visible = showAllProjects ? filtered : filtered.slice(0, limit);

  fill(
    $("#project-list"),
    visible.map((project) =>
      el(
        "li",
        {},
        el(
          "button",
          { type: "button", class: "project", onclick: () => openProject(project.id) },
          // Baris atas kartu: status (atau label GitHub untuk repo otomatis), pin, dan tahun.
          el(
            "span",
            { class: "project-top" },
            el("span", { class: "project-badges" }, statusBadgeOf(project) || el("span", { class: "source-github" }, "GitHub"), pinBadgeOf(project)),
            el("span", {}, project.year),
          ),
          el("span", { class: "project-name" }, project.name),
          el("span", { class: "project-cat" }, I18n.t(`filter_${project.category}`)),
          el("span", { class: "project-text" }, cardTextOf(project)),
          el("span", { class: "project-stack" }, project.stack.slice(0, 5).map((s) => el("code", { class: "tag" }, s))),
        ),
      ),
    ),
  );

  const more = $("#project-more");
  more.hidden = filtered.length <= limit;
  more.textContent = showAllProjects ? I18n.t("projects_less") : I18n.t("projects_more").replace("{n}", filtered.length);
}

function toggleShowAll() {
  showAllProjects = !showAllProjects;
  renderProjects();
  if (!showAllProjects) $("#proyek").scrollIntoView();
}

function openProject(id) {
  const project = projectList.find((p) => p.id === id);
  if (!project) return;
  const dialog = $("#project-dialog");
  const block = (titleKey, body, cls = "") => el("section", { class: `detail-block ${cls}` }, el("h3", {}, I18n.t(titleKey)), body);
  const stackLine = (items) => el("p", { class: "stack-line" }, items.map((s) => el("code", { class: "tag" }, s)));

  const body =
    project.source === "github"
      ? [
          project.stack.length ? block("detail_stack", stackLine(project.stack)) : null,
          block("detail_updated", el("p", {}, formatDate(project.pushedAt))),
          el("p", { class: "detail-note" }, I18n.t("detail_from_github")),
        ]
      : [
          project.plain ? block("detail_plain", el("p", {}, I18n.pick(project.plain)), "detail-plain") : null,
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
      el("div", {}, el("h2", { id: "dialog-title" }, project.name), el("p", {}, I18n.pick(project.tagline))),
      el("button", { type: "button", class: "tool", onclick: () => dialog.close(), "aria-label": I18n.t("detail_close") }, "Esc"),
    ),
    // Baris info singkat: status, kategori, label pin, dan tanggal push terakhir dari GitHub.
    el(
      "p",
      { class: "dialog-meta" },
      statusBadgeOf(project),
      el("span", { class: "tag" }, I18n.t(`filter_${project.category}`)),
      pinBadgeOf(project),
      project.pushedAt ? el("span", { class: "dialog-updated" }, `${I18n.t("github_updated")} ${formatDate(project.pushedAt)}`) : null,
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
 * 5. STARTING XI
 * Tech stack dibaca dari README profil GitHub (diperbarui GitHub Action),
 * lalu disusun menjadi formasi 4-3-3 oleh tech-stack.js.
 * ====================================================================== */

let techStack = PORTFOLIO.techStackFallback; // diganti isi README begitu berhasil diambil
let techSource = "loading"; // "loading" | "readme" | "fallback"
let selectedPlayer = null;

// Posisi pemain dalam persen. x,y untuk lapangan mendatar, mx,my untuk lapangan tegak (layar HP).
const SLOTS = {
  gk: [{ x: 7, y: 50, mx: 50, my: 90 }],
  def: [14, 38, 62, 86].map((y, i) => ({ x: 25, y, mx: [14, 38, 62, 86][i], my: 71 })),
  mid: [22, 50, 78].map((y, i) => ({ x: 50, y, mx: [20, 50, 80][i], my: 49 })),
  fwd: [16, 50, 84].map((y, i) => ({ x: 76, y, mx: [18, 50, 82][i], my: 24 })),
};

/** Warna tulisan di atas warna lingkaran: hitam untuk warna terang, putih untuk gelap. */
function inkFor(hex) {
  const n = parseInt(hex, 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.299 * r + 0.587 * g + 0.114 * b > 160 ? "#0a1a33" : "#ffffff";
}

/** Ikon dari Simple Icons. Bila gagal dimuat, diganti inisial nama. */
function iconFor(player) {
  const ini = el("span", { class: "ini" }, TechStack.initials(player.name));
  if (!player.logo) return ini;
  const color = { white: "ffffff", black: "000000" }[player.logoColor] || player.logoColor || "ffffff";
  const img = el("img", { src: `https://cdn.simpleicons.org/${encodeURIComponent(player.logo)}/${encodeURIComponent(color)}`, alt: "", loading: "lazy", width: 26, height: 26 });
  img.addEventListener("error", () => img.replaceWith(ini));
  return img;
}

function renderXi() {
  const formation = TechStack.buildFormation(techStack);
  const lines = [
    ["gk", formation.gk ? [formation.gk] : []],
    ["def", formation.def],
    ["mid", formation.mid],
    ["fwd", formation.fwd],
  ];

  $("#xi-count").textContent = I18n.t("xi_count").replace("{n}", TechStack.countTech(techStack));

  let order = 0;
  fill(
    $("#pitch-players"),
    lines.flatMap(([line, players]) =>
      players.map((player, i) => {
        const slot = SLOTS[line][i];
        const selected = selectedPlayer && selectedPlayer.name === player.name;
        order += 1;
        return el(
          "button",
          {
            type: "button",
            class: "player",
            "aria-pressed": String(Boolean(selected)),
            "aria-label": `${player.name}, ${I18n.t(`pos_${line}`)}`,
            style: { "--x": `${slot.x}%`, "--y": `${slot.y}%`, "--mx": `${slot.mx}%`, "--my": `${slot.my}%`, "--d": `${order * 60}ms` },
            onclick: () => selectPlayer({ ...player, line }),
          },
          el(
            "span",
            { class: "player-disc", style: { "--disc": `#${player.color}`, "--disc-ink": inkFor(player.color) } },
            iconFor(player),
            player.isNew ? el("span", { class: "badge-new" }, I18n.t("xi_new")) : null,
          ),
          el("span", { class: "player-name" }, player.name),
        );
      }),
    ),
  );

  fill(
    $("#xi-lines"),
    ["gk", "def", "mid", "fwd"].map((line) => el("li", {}, el("strong", {}, I18n.t(`pos_${line}`)), el("p", {}, I18n.t(`pos_${line}_d`)))),
  );

  fill(
    $("#bench"),
    formation.bench.map((group) =>
      el(
        "div",
        {},
        el("h4", {}, group.name),
        el(
          "div",
          { class: "bench-list" },
          group.items.map((item) =>
            el(
              "span",
              { class: `bench-chip${item.isNew ? " is-new" : ""}`, title: item.isNew ? I18n.t("xi_new_title") : null },
              el("span", { class: "dot", style: { "--disc": `#${item.color}` } }),
              item.name,
              item.isNew ? el("span", { class: "badge-new", style: { position: "static" } }, I18n.t("xi_new")) : null,
            ),
          ),
        ),
      ),
    ),
  );

  const readmeUrl = `https://github.com/${PORTFOLIO.profile.githubUser}`;
  fill(
    $("#xi-source"),
    techSource === "fallback" ? I18n.t("xi_source_fallback") : I18n.t("xi_source"),
    " ",
    externalLink(readmeUrl, I18n.t("xi_source_link")),
  );

  // Kartu pemain: tampilkan pilihan terakhir, atau penyerang tengah sebagai awal.
  const all = lines.flatMap(([line, players]) => players.map((p) => ({ ...p, line })));
  const current = all.find((p) => selectedPlayer && p.name === selectedPlayer.name) || all.find((p) => p.line === "fwd") || all[0];
  if (current) renderPlayerCard(current);
}

function selectPlayer(player) {
  selectedPlayer = player;
  renderXi();
}

function renderPlayerCard(player) {
  fill(
    $("#player-card"),
    el("p", { class: "pos" }, I18n.t(`pos_${player.line}`)),
    el("h3", {}, player.name, player.isNew ? el("span", { class: "badge-new", style: { position: "static", "margin-left": "0.5rem" } }, I18n.t("xi_new")) : null),
    el("p", {}, I18n.t(`pos_${player.line}_d`)),
    el("p", { class: "meta" }, el("span", { class: "swatch", style: { background: `#${player.color}` } }), `${I18n.t("xi_category")}: ${player.category}`),
  );
}

/** Animasi pemain masuk lapangan, sekali saja saat bagian ini pertama terlihat. */
function observePitch() {
  const pitch = $("#pitch");
  if (!("IntersectionObserver" in window)) return pitch.classList.add("is-in");
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      pitch.classList.add("is-in");
      io.disconnect();
    }
  }, { threshold: 0.25 });
  io.observe(pitch);
}

/* ========================================================================
 * 6. DEMO ADAPTER
 * ====================================================================== */

let activeSample = "records";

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
 * 7. AKTIVITAS GITHUB
 * ====================================================================== */

function renderRepos() {
  const list = $("#repo-list");
  const message = (key) => fill(list, el("li", { class: "feed-message" }, I18n.t(key), " ", externalLink(PORTFOLIO.profile.github, PORTFOLIO.profile.github.replace("https://", ""))));
  if (repoCache === null) return message("github_loading");
  if (repoCache === "error") return message("github_error");
  if (repoCache.length === 0) return message("github_empty");

  fill(
    list,
    GithubProjects.latestRepos(repoCache, 8).map((repo) =>
      el(
        "li",
        { class: "feed-item" },
        el("time", { class: "feed-time", datetime: repo.pushed_at, title: formatDate(repo.pushed_at) }, ago(repo.pushed_at)),
        externalLink(repo.html_url, repo.name, "feed-name"),
        repo.description ? el("span", { class: "feed-desc" }, repo.description) : null,
        el("span", { class: "feed-meta" }, repo.language ? el("code", { class: "tag" }, repo.language) : null, `${I18n.t("github_updated")} ${formatDate(repo.pushed_at)}`),
      ),
    ),
  );
}

/* ========================================================================
 * 8. PERJALANAN, PUBLIKASI, KONTAK
 * ====================================================================== */

function renderJourney() {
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
  fill(
    $("#education-list"),
    PORTFOLIO.education.map((edu) => el("li", {}, el("span", { class: "plain-year" }, edu.period.split(" ").pop()), el("div", {}, el("strong", {}, I18n.pick(edu.title)), el("span", {}, `${edu.org}. ${I18n.pick(edu.note)}`)))),
  );
  fill(
    $("#cert-list"),
    PORTFOLIO.certifications.map((cert) => el("li", {}, el("span", { class: "plain-year" }, cert.year), el("div", {}, el("strong", {}, cert.title), el("span", {}, cert.org)))),
  );
  fill(
    $("#skill-list"),
    PORTFOLIO.skills.map((group) => el("div", {}, el("dt", {}, I18n.pick(group.group)), el("dd", {}, group.items.map((item) => el("code", { class: "tag" }, item))))),
  );
}

/**
 * Tautan utama sebuah publikasi.
 * Urutan prioritas: DOI (paling resmi), lalu url biasa (misalnya halaman penerbit buku).
 * Mengembalikan "" bila keduanya kosong, supaya tombol "Buka" tidak ditampilkan.
 */
function publicationLink(pub) {
  if (pub.doi) return `https://doi.org/${pub.doi}`;
  return pub.url || "";
}

function renderPublications() {
  fill(
    $("#pub-list"),
    PORTFOLIO.publications.map((pub) => {
      const link = publicationLink(pub);

      // Baris identitas: "DOI 10.xxx" untuk artikel, "ISBN 978-xxx" untuk buku.
      // Ditampilkan sebagai teks juga (bukan hanya tautan) supaya perekrut bisa
      // menyalinnya langsung ke formulir lamaran atau CV.
      const ids = [pub.doi ? `DOI ${pub.doi}` : "", pub.isbn ? `ISBN ${pub.isbn}` : ""].filter(Boolean);

      return el(
        "li",
        { class: "pub" },
        el("span", { class: "plain-year" }, pub.year),
        el("span", { class: "pub-type" }, I18n.t(pub.type === "book" ? "pubs_book" : "pubs_article")),
        el(
          "span",
          { class: "pub-main" },
          el("span", { class: "pub-title" }, pub.title),
          el("span", { class: "pub-venue" }, pub.venue),
          ids.length ? el("code", { class: "pub-id" }, ids.join("  ")) : null,
        ),
        link ? externalLink(link, I18n.t("pubs_open")) : el("span"),
      );
    }),
  );
  fill($("#pubs-scholar"), PORTFOLIO.scholar ? externalLink(PORTFOLIO.scholar, I18n.t("pubs_scholar"), "btn btn-ghost") : null);
}

function renderContact() {
  const p = PORTFOLIO.profile;
  fill(
    $("#contact-actions"),
    el("a", { class: "btn btn-primary", href: `mailto:${p.email}` }, I18n.t("contact_email")),
    externalLink(p.linkedin, "LinkedIn", "btn"),
    externalLink(p.github, "GitHub", "btn"),
  );
  $("#offpitch-text").textContent = I18n.pick(p.offPitch);
  $("#year").textContent = new Date().getFullYear();
}

/* ========================================================================
 * 9. PENGAMBILAN DATA
 * Dua sumber, masing-masing satu permintaan, disimpan 30 menit di
 * sessionStorage supaya tidak boros kuota GitHub (60 permintaan per jam
 * per alamat IP tanpa login).
 * ====================================================================== */

let repoCache = null; // null = belum diambil, [] = kosong, "error" = gagal
const CACHE_MINUTES = 30;

function readCache(key) {
  try {
    const saved = JSON.parse(sessionStorage.getItem(key));
    if (saved && Date.now() - saved.time < CACHE_MINUTES * 60 * 1000) return saved.value;
  } catch (e) {
    /* cache rusak atau diblokir, ambil ulang saja */
  }
  return null;
}

function writeCache(key, value) {
  try {
    sessionStorage.setItem(key, JSON.stringify({ time: Date.now(), value }));
  } catch (e) {
    /* tidak masalah jika gagal menyimpan */
  }
}

/** Satu permintaan ke GitHub API dipakai papan skor, proyek, dan aktivitas. */
async function loadRepos() {
  let repos = readCache("github-repos-v2");
  if (!repos) {
    try {
      const response = await fetch(`https://api.github.com/users/${PORTFOLIO.profile.githubUser}/repos?sort=pushed&per_page=100`);
      if (!response.ok) throw new Error(`GitHub API ${response.status}`);
      repos = await response.json();
      writeCache("github-repos-v2", repos);
    } catch (e) {
      repoCache = "error";
      renderBoard();
      renderRepos();
      return;
    }
  }
  repoCache = repos.filter((repo) => !repo.fork);
  projectList = GithubProjects.buildProjectList(PORTFOLIO.projects, repos, PORTFOLIO.ranking);
  renderFilters();
  renderProjects();
  renderBoard();
  renderRepos();
  logRanking();
}

/**
 * README profil diambil dari raw.githubusercontent.com (bukan API), jadi tidak
 * memakai kuota API. Bila gagal atau isinya tidak berisi tech stack, pakai cadangan.
 */
async function loadTechStack() {
  let markdown = readCache("profile-readme-v1");
  if (!markdown) {
    try {
      const response = await fetch(PORTFOLIO.profile.profileReadme, { cache: "no-cache" });
      if (!response.ok) throw new Error(`README ${response.status}`);
      markdown = await response.text();
      writeCache("profile-readme-v1", markdown);
    } catch (e) {
      markdown = "";
    }
  }
  const parsed = TechStack.parseTechStack(markdown);
  if (TechStack.countTech(parsed) > 0) {
    techStack = parsed;
    techSource = "readme";
  } else {
    techSource = "fallback";
  }
  renderXi();
}

/** Buka website dengan ?ranking lalu lihat Console (F12) untuk tabel skor. */
function logRanking() {
  if (!new URLSearchParams(location.search).has("ranking")) return;
  console.table(projectList.map((p) => ({ proyek: p.name, sumber: p.source, kategori: p.category, skor: p.score, alasan: p.reasons.join(" | ") })));
}

/* ========================================================================
 * 10. COMMAND PALETTE
 * ====================================================================== */

let paletteIndex = 0;

function paletteCommands() {
  const goto = (hash) => () => {
    location.hash = hash;
  };
  const formation = TechStack.buildFormation(techStack);
  const players = [
    ...(formation.gk ? [{ ...formation.gk, line: "gk" }] : []),
    ...formation.def.map((p) => ({ ...p, line: "def" })),
    ...formation.mid.map((p) => ({ ...p, line: "mid" })),
    ...formation.fwd.map((p) => ({ ...p, line: "fwd" })),
  ];
  return [
    { group: "palette_goto", label: I18n.t("projects_title"), run: goto("#proyek") },
    { group: "palette_goto", label: I18n.t("nav_xi"), run: goto("#starting-xi") },
    { group: "palette_goto", label: I18n.t("activity_title"), run: goto("#aktivitas") },
    { group: "palette_goto", label: I18n.t("journey_title"), run: goto("#perjalanan") },
    { group: "palette_goto", label: I18n.t("pubs_title"), run: goto("#publikasi") },
    { group: "palette_goto", label: I18n.t("nav_contact"), run: goto("#kontak") },
    ...projectList.map((p) => ({ group: "palette_project", label: p.name, run: () => openProject(p.id) })),
    ...players.map((p) => ({
      group: "palette_tech",
      label: p.name,
      run: () => {
        location.hash = "#starting-xi";
        selectPlayer(p);
      },
    })),
    { group: "palette_action", label: `${I18n.t("read_label")}: ${I18n.t(readMode() === "plain" ? "read_tech" : "read_plain")}`, run: () => setRead(readMode() === "plain" ? "tech" : "plain") },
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
          el("li", { role: "option", "aria-selected": String(index === paletteIndex), onclick: () => runPalette(cmd) }, el("span", { class: "palette-group" }, I18n.t(cmd.group)), cmd.label),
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
  input.addEventListener("input", () => {
    paletteIndex = 0;
    renderPalette();
  });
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
  document.addEventListener("keydown", (event) => {
    const typing = ["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName);
    if ((event.key.toLowerCase() === "k" && (event.ctrlKey || event.metaKey)) || (event.key === "/" && !typing)) {
      event.preventDefault();
      openPalette();
    }
  });
}

function closeOnBackdrop(dialog) {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}

/* ========================================================================
 * 11. NAVIGASI AKTIF DAN MULAI
 * ====================================================================== */

/** Tandai menu sesuai bagian yang sedang dibaca. */
function observeSections() {
  if (!("IntersectionObserver" in window)) return;
  const links = $$(".nav a");
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        links.forEach((a) => a.setAttribute("aria-current", String(a.getAttribute("href") === `#${entry.target.id}`)));
      }
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  links.forEach((a) => {
    const target = document.querySelector(a.getAttribute("href"));
    if (target) io.observe(target);
  });
}

/** Gambar ulang semua bagian. Dipanggil saat awal dan saat bahasa diganti. */
function renderAll() {
  applyStaticText();
  renderHero();
  renderBoard();
  renderFilters();
  renderProjects();
  renderXi();
  renderRepos();
  renderJourney();
  renderPublications();
  renderContact();
}

function start() {
  I18n.init();
  $("#btn-theme").setAttribute("aria-pressed", String(document.documentElement.dataset.theme === "light"));
  renderAll();
  initDemo();
  initPalette();
  observePitch();
  observeSections();
  $("#btn-lang").addEventListener("click", toggleLang);
  $("#btn-theme").addEventListener("click", toggleTheme);
  $("#project-more").addEventListener("click", toggleShowAll);
  $$("[data-read-set]").forEach((btn) => btn.addEventListener("click", () => setRead(btn.dataset.readSet)));
  closeOnBackdrop($("#project-dialog"));
  closeOnBackdrop($("#palette"));
  loadRepos();
  loadTechStack();
}

start();
