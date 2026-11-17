/**
 * tests/run-tests.mjs
 * ---------------------------------------------------------------------------
 * Test otomatis tanpa pustaka tambahan. Jalankan dengan:  npm test
 *
 * Yang diperiksa:
 *   A. Kelengkapan isi data.js (supaya tidak ada bagian kosong di website)
 *   B. Kelengkapan teks dua bahasa di i18n.js
 *   C. Logika demo adapter (pemetaan, validasi, deduplikasi)
 */

import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const PORTFOLIO = require("../assets/js/data.js");
const { UI_TEXT } = require("../assets/js/i18n.js");
const Demo = require("../assets/js/adapter-demo.js");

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
    assert.ok(["backend", "web", "data"].includes(project.category), `${project.id}: kategori tidak dikenal`);
    assert.ok(["done", "active", "prototype"].includes(project.status), `${project.id}: status tidak dikenal`);
    assert.ok(project.stack.length > 0, `${project.id}: stack kosong`);
    for (const field of ["tagline", "problem", "solution", "role", "highlights"]) {
      assertBilingual(project[field], `${project.id}.${field}`);
    }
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

console.log(`\nHasil: ${passed} lulus, ${failed} gagal\n`);
process.exit(failed === 0 ? 0 : 1);
