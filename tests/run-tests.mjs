/**
 * tests/run-tests.mjs
 * ---------------------------------------------------------------------------
 * Test otomatis tanpa pustaka tambahan. Jalankan dengan:  npm test
 *
 * Yang diperiksa:
 *   A. Kelengkapan isi data.js (supaya tidak ada bagian kosong di website)
 *   B. Kelengkapan teks dua bahasa di i18n.js
 *   C. Logika demo adapter (pemetaan, validasi, deduplikasi)
 *   D. Pengurutan proyek dari GitHub (memakai data tiruan di tests/fixtures)
 *   E. Starting XI: membaca tech stack dari README profil dan menyusun formasi
 *   F. Versi 2.1: urutan pin, status, kategori, dan identitas publikasi (DOI/ISBN)
 */

import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const PORTFOLIO = require("../assets/js/data.js");
const { UI_TEXT } = require("../assets/js/i18n.js");
const Demo = require("../assets/js/adapter-demo.js");
const Gh = require("../assets/js/github-projects.js");
const TechStack = require("../assets/js/tech-stack.js");
const fs = require("node:fs");
const PROFILE_README = fs.readFileSync(new URL("./fixtures/profile-readme.md", import.meta.url), "utf8");
const REPOS = require("./fixtures/github-repos.json");

let passed = 0;
let failed = 0;

/** Jalankan satu test dan catat hasilnya. */
async function test(name, fn) {
  try {
    await fn();
    passed += 1;
    console.log(`  lulus  ${name}`);
  } catch (error) {
    failed += 1;
    console.log(`  GAGAL  ${name}\n         ${error.message}`);
  }
}

/** Pastikan sebuah nilai berbentuk { id, en } dan keduanya terisi. */
function assertBilingual(value, where) {
  assert.ok(value && typeof value === "object", `${where} harus berbentuk { id, en }`);
  for (const lang of ["id", "en"]) {
    const text = value[lang];
    const filled = Array.isArray(text) ? text.length > 0 && text.every((t) => t.trim()) : typeof text === "string" && text.trim();
    assert.ok(filled, `${where}.${lang} masih kosong`);
  }
}

console.log("\nA. Data portofolio");

await test("profil punya nama, email, dan link yang benar", () => {
  const p = PORTFOLIO.profile;
  assert.ok(p.name.trim());
  assert.match(p.email, /^[^@\s]+@[^@\s]+\.[^@\s]+$/);
  assert.match(p.github, /^https:\/\/github\.com\//);
  assert.match(p.linkedin, /^https:\/\/www\.linkedin\.com\//);
  assertBilingual(p.headline, "profile.headline");
  assertBilingual(p.summary, "profile.summary");
});

await test("setiap proyek lengkap dan id-nya unik", () => {
  const ids = new Set();
  for (const project of PORTFOLIO.projects) {
    assert.ok(!ids.has(project.id), `id proyek ganda: ${project.id}`);
    ids.add(project.id);
    assert.ok(["backend", "energy", "ai", "data", "app"].includes(project.category), `${project.id}: kategori tidak dikenal`);
    assert.ok(Number.isInteger(project.boost) && project.boost >= 0 && project.boost <= 40, `${project.id}: boost harus 0 sampai 40`);
    assert.equal(typeof project.repoName, "string", `${project.id}: repoName harus ada (boleh "")`);
    assert.ok(Gh.STATUSES.includes(project.status), `${project.id}: status tidak dikenal`);
    assert.ok(project.stack.length > 0, `${project.id}: stack kosong`);
    for (const field of ["tagline", "problem", "solution", "role", "highlights"]) {
      assertBilingual(project[field], `${project.id}.${field}`);
    }
    // Versi 2: setiap proyek kurasi wajib punya penjelasan untuk pembaca awam.
    assertBilingual(project.plain, `${project.id}.plain`);
    for (const link of [project.repo, project.demo]) {
      assert.ok(link === "" || /^https:\/\//.test(link), `${project.id}: link harus kosong atau diawali https://`);
    }
  }
});

await test("sorotan proyek sama banyak di kedua bahasa", () => {
  for (const project of PORTFOLIO.projects) {
    assert.equal(project.highlights.id.length, project.highlights.en.length, project.id);
  }
});

await test("pengalaman, keahlian, dan pendidikan terisi", () => {
  assert.ok(PORTFOLIO.experience.length > 0);
  for (const job of PORTFOLIO.experience) {
    assertBilingual(job.role, `experience(${job.org}).role`);
    assertBilingual(job.points, `experience(${job.org}).points`);
  }
  for (const group of PORTFOLIO.skills) {
    assertBilingual(group.group, "skills.group");
    assert.ok(group.items.length > 0);
  }
  for (const edu of PORTFOLIO.education) assertBilingual(edu.title, "education.title");
  assert.ok(PORTFOLIO.certifications.every((c) => c.title && c.org && c.year));
});

console.log("\nB. Teks dua bahasa");

await test("kunci teks antarmuka sama di bahasa Indonesia dan Inggris", () => {
  assert.deepEqual(Object.keys(UI_TEXT.id).sort(), Object.keys(UI_TEXT.en).sort());
});

await test("setiap filter dan status punya teks", () => {
  for (const key of ["filter_all", "filter_backend", "filter_web", "filter_data", "status_done", "status_active", "status_prototype"]) {
    assert.ok(UI_TEXT.id[key] && UI_TEXT.en[key], key);
  }
});

console.log("\nC. Demo adapter");

const NOW = new Date("2026-06-01T00:00:00");
const { records, latest } = Demo.SAMPLE_PAYLOADS;

await test("dua struktur payload menghasilkan skema kanonik yang sama", async () => {
  const a = await Demo.ingest(records.payload, NOW);
  const b = await Demo.ingest(latest.payload, NOW);
  assert.equal(a.status, 201);
  assert.equal(b.status, 201);
  assert.equal(a.body.adapter, "RecordsArrayAdapter");
  assert.equal(b.body.adapter, "LatestRecordAdapter");
  assert.deepEqual(Object.keys(a.body.data[0]).sort(), Object.keys(b.body.data[0]).sort());
});

await test("format waktu berbeda disamakan", async () => {
  const a = await Demo.ingest(records.payload, NOW);
  const b = await Demo.ingest(latest.payload, NOW);
  assert.equal(a.body.data[0].measured_at, "2026-05-14T07:32:10");
  assert.equal(b.body.data[0].measured_at, "2026-05-14T07:40:02");
});

await test("nilai anomali ditolak dengan status 422", async () => {
  const payload = { device: "X", latest_record: { sys: 400, dia: 80, bpm: 70, datetime: "2026-05-14 07:00:00" } };
  const result = await Demo.ingest(payload, NOW);
  assert.equal(result.status, 422);
  assert.equal(result.body.rejected, 1);
  assert.match(result.body.anomalies[0].reasons.join(" "), /systolic/);
});

await test("sistolik harus lebih besar dari diastolik", () => {
  const reasons = Demo.DataQualityService.check({ systolic: 80, diastolic: 90, pulse: 70, measured_at: "2026-05-14T07:00:00" }, NOW);
  assert.equal(reasons.length, 1);
});

await test("waktu di masa depan ditolak", () => {
  const reasons = Demo.DataQualityService.check({ systolic: 120, diastolic: 80, pulse: 70, measured_at: "2030-01-01T00:00:00" }, NOW);
  assert.match(reasons.join(" "), /masa depan/);
});

await test("rekaman ganda hanya disimpan sekali", async () => {
  const one = records.payload.records[0];
  const result = await Demo.ingest({ device: "HEM-7155T", records: [one, one, one] }, NOW);
  assert.equal(result.body.stored, 1);
});

await test("payload yang tidak dikenali menghasilkan 422", async () => {
  const result = await Demo.ingest({ foo: "bar" }, NOW);
  assert.equal(result.status, 422);
});


console.log("\nD. Pengurutan proyek dari GitHub");

const TODAY = new Date("2026-11-22T05:00:00Z");
const ranked = Gh.buildProjectList(PORTFOLIO.projects, REPOS, PORTFOLIO.ranking, TODAY);
const names = ranked.map((p) => p.name);

await test("tanpa data GitHub, semua proyek kurasi tetap tampil", () => {
  const offline = Gh.buildProjectList(PORTFOLIO.projects, null, PORTFOLIO.ranking, TODAY);
  assert.equal(offline.length, PORTFOLIO.projects.length);
});

await test("di luar proyek yang di-pin, skor diurutkan dari terbesar ke terkecil", () => {
  const rest = ranked.filter((p) => !p.pinned);
  for (let i = 1; i < rest.length; i += 1) assert.ok(rest[i - 1].score >= rest[i].score, `${rest[i - 1].name} < ${rest[i].name}`);
});

await test("proyek tesis berada di urutan pertama", () => {
  assert.equal(ranked[0].id, "flowbeat");
});

await test("repo baru di GitHub otomatis masuk daftar proyek", () => {
  assert.ok(names.includes("contoh-api-baru"));
  assert.ok(names.includes("contoh-listrik"));
});

await test("repo kurasi tidak muncul dua kali dan link diambil dari GitHub", () => {
  assert.equal(names.filter((n) => /rekap/i.test(n)).length, 1);
  const rekap = ranked.find((p) => p.id === "rekap-lamaran");
  assert.equal(rekap.repo, "https://github.com/muhamadivan1/rekap-lamaran");
  assert.equal(rekap.demo, "https://muhamadivan1.github.io/rekap-lamaran/");
});

await test("fork, arsip, tanpa deskripsi, dikecualikan, dan topik hide-portfolio tidak tampil", () => {
  for (const hidden of ["contoh-fork", "contoh-arsip", "devlearn", "muhamadivan1.github.io", "contoh-disembunyikan"]) {
    assert.ok(!names.includes(hidden), `${hidden} seharusnya tersembunyi`);
  }
});

await test("repo otomatis di bawah skor minimum tersaring", () => {
  assert.ok(!names.includes("laracamp"));
});

await test("topik featured menaikkan repo ke atas", () => {
  const boosted = REPOS.map((r) => (r.name === "contoh-listrik" ? { ...r, topics: ["featured"] } : r));
  const list = Gh.buildProjectList(PORTFOLIO.projects, boosted, PORTFOLIO.ranking, TODAY);
  const before = names.indexOf("contoh-listrik");
  const after = list.findIndex((p) => p.name === "contoh-listrik");
  assert.ok(after < before, `posisi ${before} -> ${after}`);
});

await test("kategori repo otomatis terbaca, dan topik category-xxx bisa memaksa", () => {
  assert.equal(ranked.find((p) => p.name === "contoh-api-baru").category, "backend");
  assert.equal(ranked.find((p) => p.name === "contoh-listrik").category, "energy");
  const forced = Gh.categorize({ name: "x", topics: ["category-data"] }, PORTFOLIO.ranking);
  assert.equal(forced, "data");
});

await test("setiap skor punya alasan yang bisa dibaca", () => {
  for (const p of ranked) assert.ok(p.reasons.length > 0, p.name);
});

await test("aktivitas terbaru diurutkan berdasarkan waktu push, tanpa fork", () => {
  const latest = Gh.latestRepos(REPOS, 6).map((r) => r.name);
  assert.equal(latest[0], "muhamadivan1"); // push terakhir di data tiruan
  assert.ok(!latest.includes("contoh-fork"));
  assert.equal(latest.length, 6);
});

await test("publikasi dan profil versi 2 lengkap", () => {
  assert.ok(PORTFOLIO.publications.length >= 5);
  for (const pub of PORTFOLIO.publications) {
    assert.ok(pub.title && pub.venue && pub.year, pub.title);
    assert.ok(["book", "article"].includes(pub.type), pub.title);
    assert.ok(pub.url === "" || /^https:\/\//.test(pub.url), pub.title);
  }
  for (const field of ["role", "plain", "offPitch"]) assertBilingual(PORTFOLIO.profile[field], `profile.${field}`);
  assert.match(PORTFOLIO.profile.profileReadme, /^https:\/\/raw\.githubusercontent\.com\//);
});

console.log("\nE. Starting XI dari README profil");

const stack = TechStack.parseTechStack(PROFILE_README);
const formation = TechStack.buildFormation(stack);

await test("README profil terbaca per kategori dengan warna dan logo", () => {
  const names = stack.categories.map((c) => c.name);
  assert.ok(names.includes("Languages") && names.includes("AI tools"), names.join(", "));
  const python = stack.categories[0].items.find((i) => i.name === "Python");
  assert.deepEqual(python, { name: "Python", color: "3776AB", logo: "python", logoColor: "white" });
});

await test("formasi 4-3-3 terisi lengkap tanpa pemain ganda", () => {
  assert.equal(formation.gk.name, "Git");
  assert.equal(formation.def.length, 4);
  assert.equal(formation.mid.length, 3);
  assert.equal(formation.fwd.length, 3);
  const onPitch = [formation.gk, ...formation.def, ...formation.mid, ...formation.fwd].map((p) => p.name);
  assert.equal(new Set(onPitch).size, 11);
  const onBench = formation.bench.flatMap((g) => g.items.map((i) => i.name));
  assert.ok(onPitch.every((n) => !onBench.includes(n)), "pemain inti tidak boleh ada di cadangan");
  assert.equal(onPitch.length + onBench.length, TechStack.countTech(stack));
});

await test("lini belakang berisi database dan test, lini tengah berisi bahasa pemrograman", () => {
  assert.ok(formation.def.every((p) => ["database", "testing", "devops"].includes(p.role)));
  assert.ok(formation.mid.every((p) => p.role === "language"));
  assert.ok(!formation.fwd.some((p) => ["HTML5", "CSS3"].includes(p.name)), "markup tidak dimainkan di depan");
});

await test("teknologi baru (misalnya Rust) otomatis masuk dan diberi tanda baru", () => {
  const withRust = PROFILE_README.replace(
    "**Languages**<br>",
    "**Languages**<br>\n![Rust](https://img.shields.io/badge/Rust-000000?style=flat-square&logo=rust&logoColor=white)",
  ).replace("<!-- TECH-STACK:END -->", "🆕 **Recently picked up:** Rust\n<!-- TECH-STACK:END -->");
  const parsed = TechStack.parseTechStack(withRust);
  assert.deepEqual(parsed.recent, ["Rust"]);
  const f = TechStack.buildFormation(parsed);
  const rust = [...f.mid, ...f.bench.flatMap((g) => g.items)].find((p) => p.name === "Rust");
  assert.ok(rust && rust.isNew, "Rust harus muncul dengan isNew = true");
});

await test("README tanpa penanda tetap terbaca dari judul Tech stack", () => {
  const legacy = "## Tech stack\n\n**Backend**<br>\n![FastAPI](https://img.shields.io/badge/FastAPI-009688?logo=fastapi)\n\n---\n\n## Lainnya";
  const parsed = TechStack.parseTechStack(legacy);
  assert.equal(TechStack.countTech(parsed), 1);
});

await test("README kosong atau gagal diambil tidak membuat error", () => {
  assert.equal(TechStack.countTech(TechStack.parseTechStack("")), 0);
  const f = TechStack.buildFormation({ categories: [] });
  assert.equal(f.gk, null);
  assert.equal(f.def.length + f.mid.length + f.fwd.length, 0);
});

await test("cadangan tech stack di data.js bisa dipakai saat offline", () => {
  const f = TechStack.buildFormation(PORTFOLIO.techStackFallback);
  assert.ok(f.gk && f.fwd.length === 3);
});

await test("inisial dipakai bila ikon gagal dimuat", () => {
  assert.equal(TechStack.initials("FastAPI"), "FA");
  assert.equal(TechStack.initials("scikit-learn"), "SL");
  assert.equal(TechStack.initials("GitHub Actions"), "GA");
});

console.log("\nF. Versi 2.1: pin, status, kategori, dan publikasi");

await test("proyek yang di-pin tampil paling atas sesuai urutan pin", () => {
  const pins = PORTFOLIO.ranking.pinned.map((n) => n.toLowerCase());
  const top = ranked.slice(0, pins.length).map((p) => (p.repoName || p.id).toLowerCase());
  assert.deepEqual(top, pins);
  ranked.slice(0, pins.length).forEach((p, i) => {
    assert.equal(p.pinned, true);
    assert.equal(p.pinIndex, i);
  });
  assert.ok(ranked.slice(pins.length).every((p) => !p.pinned), "proyek lain tidak boleh berlabel pin");
});

await test("urutan pin tetap sama walau GitHub tidak bisa dihubungi", () => {
  const offline = Gh.buildProjectList(PORTFOLIO.projects, null, PORTFOLIO.ranking, TODAY);
  const pins = PORTFOLIO.ranking.pinned.map((n) => n.toLowerCase());
  assert.deepEqual(offline.slice(0, pins.length).map((p) => (p.repoName || p.id).toLowerCase()), pins);
});

await test("setiap nama di daftar pin benar-benar ada di proyek kurasi", () => {
  for (const pin of PORTFOLIO.ranking.pinned) {
    const found = PORTFOLIO.projects.some((p) => [p.repoName, p.id].some((k) => k && k.toLowerCase() === pin.toLowerCase()));
    assert.ok(found, `${pin} tidak ditemukan di projects`);
  }
});

await test("pin cocok tanpa membedakan huruf besar dan kecil, dan bisa memakai id proyek", () => {
  assert.equal(Gh.pinIndexOf({ repoName: "desa-digital-api" }, ["Desa-Digital-API"]), 0);
  assert.equal(Gh.pinIndexOf({ id: "lifetrack", repoName: "" }, ["x", "lifetrack"]), 1);
  assert.equal(Gh.pinIndexOf({ id: "lain", repoName: "lain" }, ["x"]), -1);
});

await test("repo yang di-pin tetap tampil walau belum punya deskripsi di GitHub", () => {
  const config = { ...PORTFOLIO.ranking, pinned: ["contoh-tanpa-deskripsi"] };
  const extra = [...REPOS, { ...REPOS[0], name: "contoh-tanpa-deskripsi", description: "", topics: [] }];
  const list = Gh.buildProjectList([], extra, config, TODAY);
  assert.equal(list[0].name, "contoh-tanpa-deskripsi");
});

await test("status diambil dari data.js, arsip GitHub, atau topik status-xxx", () => {
  assert.equal(Gh.statusOf({ status: "done" }), "done");
  assert.equal(Gh.statusOf({ status: "", archived: true }), "archived");
  assert.equal(Gh.statusOf({ topics: ["status-learning"] }), "learning");
  assert.equal(Gh.statusOf({ topics: ["status-ngawur"] }), "", "status tidak dikenal harus kosong");
  assert.equal(ranked.find((p) => p.name === "contoh-api-baru").status, "active");
});

await test("setiap kategori dan status punya teks di kedua bahasa", () => {
  const categories = new Set(ranked.map((p) => p.category));
  for (const lang of ["id", "en"]) {
    for (const c of categories) assert.ok(UI_TEXT[lang][`filter_${c}`], `${lang}.filter_${c} kosong`);
    for (const st of Gh.STATUSES) assert.ok(UI_TEXT[lang][`status_${st}`], `${lang}.status_${st} kosong`);
  }
});

await test("penghitung per kategori dan status sama dengan jumlah proyek", () => {
  const byCategory = Gh.countBy(ranked, "category");
  const byStatus = Gh.countBy(ranked, "status");
  const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);
  assert.equal(sum(byCategory), ranked.length);
  assert.equal(sum(byStatus), ranked.length);
});

await test("nama fungsi dan konstanta global tidak bentrok antar file JavaScript", () => {
  // Semua file di assets/js dimuat sebagai <script> biasa, jadi berbagi satu ruang
  // nama global. Bila dua file punya "function statusOf", yang dimuat terakhir
  // diam-diam menimpa yang pertama. Test ini mencegah kesalahan seperti itu.
  const files = ["data.js", "i18n.js", "adapter-demo.js", "github-projects.js", "tech-stack.js", "app.js"];
  const seen = new Map();
  for (const file of files) {
    const code = fs.readFileSync(new URL(`../assets/js/${file}`, import.meta.url), "utf8");
    const names = [...code.matchAll(/^(?:async\s+)?function\s+([A-Za-z_$][\w$]*)|^(?:const|let|var|class)\s+([A-Za-z_$][\w$]*)/gm)].map((m) => m[1] || m[2]);
    for (const name of names) {
      assert.ok(!seen.has(name) || seen.get(name) === file, `"${name}" ada di ${seen.get(name)} dan ${file}`);
      seen.set(name, file);
    }
  }
});

await test("publikasi punya DOI atau ISBN dengan format yang benar", () => {
  for (const pub of PORTFOLIO.publications) {
    assert.ok(pub.doi || pub.isbn, `${pub.title}: belum punya DOI atau ISBN`);
    if (pub.doi) assert.match(pub.doi, /^10\.\d{4,9}\/\S+$/, `${pub.title}: DOI tidak valid`);
    if (pub.doi) assert.ok(!pub.doi.startsWith("http"), `${pub.title}: tulis DOI tanpa https://doi.org/`);
    if (pub.isbn) assert.match(pub.isbn, /^97[89]-\d{1,5}-\d{1,7}-\d{1,7}-\d$/, `${pub.title}: ISBN tidak valid`);
  }
  const ieee = PORTFOLIO.publications.find((p) => /ICE3IS/.test(p.venue));
  assert.equal(ieee.doi, "10.1109/ICE3IS62977.2024.10775905");
});

await test("digit periksa ISBN-13 benar (mencegah salah ketik)", () => {
  for (const pub of PORTFOLIO.publications.filter((p) => p.isbn)) {
    const digits = pub.isbn.replace(/-/g, "").split("").map(Number);
    const total = digits.slice(0, 12).reduce((sum, d, i) => sum + d * (i % 2 === 0 ? 1 : 3), 0);
    assert.equal((10 - (total % 10)) % 10, digits[12], `${pub.title}: digit terakhir ISBN salah`);
  }
});

console.log(`\nHasil: ${passed} lulus, ${failed} gagal\n`);
process.exit(failed === 0 ? 0 : 1);
