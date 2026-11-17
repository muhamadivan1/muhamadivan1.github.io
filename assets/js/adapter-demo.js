/**
 * adapter-demo.js
 * ---------------------------------------------------------------------------
 * Simulasi kecil dari inti tesis Flowbeat, ditulis ulang dalam JavaScript
 * supaya pengunjung bisa mencobanya langsung di halaman depan.
 *
 * Alurnya sama dengan backend aslinya (Laravel 11):
 *
 *   payload masuk
 *      -> AdapterRegistry.resolve()   memilih adapter dari ISI payload
 *      -> adapter.toCanonical()       memetakan ke Canonical Data Model
 *      -> DataQualityService.check()  menolak nilai anomali
 *      -> hash SHA-256                mencegah data ganda
 *
 * CATATAN: angka di payload contoh adalah data ilustrasi, bukan data pasien.
 * File ini berisi logika murni (tanpa DOM) agar bisa diuji lewat Node.js.
 */

/* --------------------------------------------------------------------------
 * Payload contoh. Dua sumber memakai nama field yang sama (sys, dia, bpm),
 * tetapi STRUKTUR dan FORMAT WAKTU-nya berbeda. Itulah heterogenitasnya.
 * Pasangan antara bentuk payload dan seri perangkat di sini hanya ilustrasi.
 * TODO: sesuaikan dengan payload asli di naskah tesis jika ingin persis sama.
 * ------------------------------------------------------------------------ */
const SAMPLE_PAYLOADS = {
  // Sumber A: banyak rekaman di dalam array "records", waktu berformat biasa.
  records: {
    label: "records[ ]",
    payload: {
      device: "HEM-7155T",
      records: [
        { sys: 124, dia: 81, bpm: 72, mov: 0, ihb: 0, datetime: "2026-05-14 07:32:10" },
        { sys: 131, dia: 85, bpm: 76, mov: 1, ihb: 0, datetime: "2026-05-14 19:05:44" },
      ],
    },
  },
  // Sumber B: satu rekaman di objek "latest_record", waktu ISO dengan mikrodetik.
  latest: {
    label: "latest_record { }",
    payload: {
      device: "HEM-7142T",
      latest_record: { sys: 118, dia: 77, bpm: 69, mov: 0, ihb: 0, datetime: "2026-05-14T07:40:02.154820" },
    },
  },
};

/* --------------------------------------------------------------------------
 * ADAPTER
 * Setiap adapter tahu cara membaca SATU bentuk payload dan mengubahnya ke
 * bentuk kanonik. Menambah perangkat baru berarti menambah satu kelas adapter,
 * tanpa mengubah kode inti.
 * ------------------------------------------------------------------------ */

/** Kelas dasar: berisi pemetaan field yang sama untuk semua adapter Omron. */
class BaseAdapter {
  /** Ubah satu rekaman mentah menjadi rekaman kanonik. */
  mapRecord(raw, deviceModel) {
    return {
      device_model: String(deviceModel || "unknown"),
      systolic: Number(raw.sys),
      diastolic: Number(raw.dia),
      pulse: Number(raw.bpm),
      body_movement: Boolean(raw.mov),
      irregular_heartbeat: Boolean(raw.ihb),
      measured_at: this.normalizeTime(raw.datetime),
      quality_flag: "Verified", // perangkat berstandar klinis
    };
  }

  /**
   * Samakan format waktu. "2026-05-14 07:32:10" dan "2026-05-14T07:40:02.154820"
   * sama-sama menjadi "2026-05-14T07:32:10" (tanpa pecahan detik).
   */
  normalizeTime(value) {
    const text = String(value || "").trim().replace(" ", "T");
    const match = text.match(/^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2}:\d{2})/);
    return match ? `${match[1]}T${match[2]}` : null;
  }
}

/** Adapter untuk payload berbentuk { records: [ ... ] }. */
class RecordsArrayAdapter extends BaseAdapter {
  supports(payload) {
    return Array.isArray(payload?.records);
  }
  toCanonical(payload) {
    return payload.records.map((raw) => this.mapRecord(raw, payload.device));
  }
}

/** Adapter untuk payload berbentuk { latest_record: { ... } }. */
class LatestRecordAdapter extends BaseAdapter {
  supports(payload) {
    return payload?.latest_record !== null && typeof payload?.latest_record === "object";
  }
  toCanonical(payload) {
    return [this.mapRecord(payload.latest_record, payload.device)];
  }
}

/**
 * REGISTRY
 * Menyimpan daftar adapter dan memilih yang cocok berdasarkan isi payload
 * (content-based routing). Controller tidak perlu tahu perangkat mana yang mengirim.
 */
class AdapterRegistry {
  constructor(adapters) {
    this.adapters = adapters;
  }
  resolve(payload) {
    return this.adapters.find((adapter) => adapter.supports(payload)) || null;
  }
}

/* --------------------------------------------------------------------------
 * KUALITAS DATA
 * Rentang nilai mengikuti aturan validasi di backend Flowbeat.
 * ------------------------------------------------------------------------ */
const DataQualityService = {
  rules: { systolic: [40, 300], diastolic: [20, 250], pulse: [20, 250] },

  /** Kembalikan daftar alasan penolakan. Array kosong berarti data lolos. */
  check(record, now = new Date()) {
    const reasons = [];
    for (const [field, [min, max]] of Object.entries(this.rules)) {
      const value = record[field];
      if (!Number.isFinite(value) || value < min || value > max) {
        reasons.push(`${field} di luar rentang ${min}-${max}`);
      }
    }
    if (Number.isFinite(record.systolic) && Number.isFinite(record.diastolic) && record.systolic <= record.diastolic) {
      reasons.push("systolic harus lebih besar dari diastolic");
    }
    if (!record.measured_at) {
      reasons.push("format waktu tidak dikenali");
    } else if (new Date(record.measured_at) > now) {
      reasons.push("waktu pengukuran berada di masa depan");
    }
    return reasons;
  },
};

/* --------------------------------------------------------------------------
 * HASH UNTUK DEDUPLIKASI
 * Rekaman yang sama selalu menghasilkan hash yang sama, sehingga sinkronisasi
 * ulang tidak membuat data ganda.
 * ------------------------------------------------------------------------ */
async function recordHash(record) {
  const source = [record.device_model, record.measured_at, record.systolic, record.diastolic, record.pulse].join("|");
  const subtle = globalThis.crypto?.subtle;
  if (!subtle) return null; // browser lama atau konteks tidak aman
  const bytes = await subtle.digest("SHA-256", new TextEncoder().encode(source));
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0")).join("");
}

/* --------------------------------------------------------------------------
 * INGEST
 * Meniru respons endpoint POST /api/v1/ingest.
 * ------------------------------------------------------------------------ */
const registry = new AdapterRegistry([new RecordsArrayAdapter(), new LatestRecordAdapter()]);

async function ingest(payload, now = new Date()) {
  const started = performance.now();
  const adapter = registry.resolve(payload);

  // Tidak ada adapter yang mengenali bentuk payload.
  if (!adapter) {
    return { status: 422, body: { message: "Struktur payload tidak dikenali oleh adapter mana pun." } };
  }

  const stored = [];
  const rejected = [];
  const seen = new Set(); // hash yang sudah disimpan pada permintaan ini

  for (const record of adapter.toCanonical(payload)) {
    const reasons = DataQualityService.check(record, now);
    if (reasons.length > 0) {
      rejected.push({ record, reasons });
      continue;
    }
    const hash = await recordHash(record);
    if (hash && seen.has(hash)) continue; // duplikat, lewati
    if (hash) seen.add(hash);
    stored.push({ ...record, record_hash: hash ? hash.slice(0, 16) : null });
  }

  // Semua rekaman ditolak -> 422. Selain itu -> 201.
  const status = stored.length === 0 && rejected.length > 0 ? 422 : 201;
  return {
    status,
    body: {
      adapter: adapter.constructor.name,
      stored: stored.length,
      rejected: rejected.length,
      processing_ms: Math.round((performance.now() - started) * 10) / 10,
      data: stored,
      anomalies: rejected,
    },
  };
}

const AdapterDemo = { SAMPLE_PAYLOADS, AdapterRegistry, RecordsArrayAdapter, LatestRecordAdapter, DataQualityService, recordHash, ingest };

if (typeof module !== "undefined" && module.exports) {
  module.exports = AdapterDemo;
}
