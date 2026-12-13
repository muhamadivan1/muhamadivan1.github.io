"""
tools/build_bpmn.py
---------------------------------------------------------------------------
Membuat berkas BPMN 2.0 (.bpmn) untuk dokumentasi proses bisnis website
portofolio. Berkas hasilnya bisa dibuka dan diedit di https://demo.bpmn.io
atau Camunda Modeler.

Kenapa lewat skrip, bukan digambar manual?
  - Proses ditulis sebagai data (lane, elemen, alur) yang mudah dibaca dan diubah.
  - Tata letak (koordinat) dihitung otomatis, jadi diagram selalu rapi.
  - Tidak butuh pustaka tambahan, cukup Python 3.

Cara menjalankan (dari folder utama proyek):
    python tools/build_bpmn.py

Hasil: docs/bpmn/*.bpmn
"""

from pathlib import Path
from xml.sax.saxutils import escape

OUT_DIR = Path(__file__).resolve().parent.parent / "docs" / "bpmn"

# Ukuran dan jarak (piksel) untuk tata letak otomatis.
LANE_H = 220  # tinggi satu lane
COL_W = 185  # jarak antar kolom
X0 = 130  # posisi kolom pertama dari tepi kiri pool
POOL_X, POOL_Y = 40, 40
LANE_LABEL_W = 30  # lebar label lane di sisi kiri

SIZE = {
    "startEvent": (36, 36),
    "endEvent": (36, 36),
    "task": (140, 90),
    "userTask": (140, 90),
    "serviceTask": (140, 90),
    "exclusiveGateway": (50, 50),
}

# ===========================================================================
# DEFINISI PROSES
# Setiap elemen: (id, jenis, label, lane, kolom, geser_vertikal)
# Setiap alur:   (dari, ke, label, cara_belok)
#   cara_belok "h" = mendatar dulu lalu tegak (bawaan)
#   cara_belok "v" = tegak dulu lalu mendatar
# ===========================================================================

PROCESSES = [
    {
        "file": "01-perekrut-menilai-portofolio.bpmn",
        "id": "Proses_Perekrut",
        "name": "Perekrut menilai kandidat lewat website portofolio",
        "lanes": ["Perekrut", "Website portofolio", "GitHub API"],
        "elements": [
            ("s1", "startEvent", "Menemukan link portofolio", 0, 0, 0),
            ("t1", "userTask", "Buka muhamadivan1.github.io", 0, 1, 0),
            ("t2", "serviceTask", "Tampilkan profil, demo, dan proyek kurasi", 1, 2, 0),
            ("g1", "exclusiveGateway", "Cache repo masih baru?", 1, 3, 0),
            ("t3", "serviceTask", "Kirim daftar repository publik", 2, 4, 0),
            ("t4", "serviceTask", "Gabung, beri skor, urutkan proyek", 1, 5, 0),
            ("t5", "userTask", "Coba demo dan baca proyek teratas", 0, 6, 0),
            ("g2", "exclusiveGateway", "Kandidat relevan?", 0, 7, 0),
            ("t6", "userTask", "Hubungi lewat email atau LinkedIn", 0, 8, -45),
            ("e1", "endEvent", "Kandidat dihubungi", 0, 9, -45),
            ("e2", "endEvent", "Tidak dilanjutkan", 0, 8, 55),
        ],
        "flows": [
            ("s1", "t1", "", "h"),
            ("t1", "t2", "", "h"),
            ("t2", "g1", "", "h"),
            ("g1", "t4", "Ya", "h"),
            ("g1", "t3", "Tidak", "v"),
            ("t3", "t4", "", "h"),
            ("t4", "t5", "", "h"),
            ("t5", "g2", "", "h"),
            ("g2", "t6", "Ya", "h"),
            ("t6", "e1", "", "h"),
            ("g2", "e2", "Tidak", "h"),
        ],
    },
    {
        "file": "02-pemilik-menambah-proyek.bpmn",
        "id": "Proses_TambahProyek",
        "name": "Pemilik menambah proyek ke portofolio",
        "lanes": ["Pemilik (Ivan)", "GitHub", "Website portofolio"],
        "elements": [
            ("s1", "startEvent", "Proyek baru siap dipublikasikan", 0, 0, 0),
            ("t1", "userTask", "Push ke repository publik", 0, 1, 0),
            ("t2", "userTask", "Isi deskripsi, Website, dan topik", 0, 2, 0),
            ("g1", "exclusiveGateway", "Proyek andalan?", 0, 3, 0),
            ("t3", "userTask", "Tambah blok di data.js (repoName, boost)", 0, 4, 0),
            ("t4", "userTask", "Jalankan npm test", 0, 5, 0),
            ("t5", "userTask", "Commit dan push repo portofolio", 0, 6, 0),
            ("t6", "serviceTask", "GitHub Pages menerbitkan ulang", 1, 7, 0),
            ("t7", "serviceTask", "Ambil repository saat dikunjungi", 2, 8, 0),
            ("g2", "exclusiveGateway", "Lolos saringan dan skor minimum?", 2, 9, 0),
            ("t8", "serviceTask", "Tampilkan di Proyek sesuai skor", 2, 10, -45),
            ("e1", "endEvent", "Proyek tampil", 2, 11, -45),
            ("e2", "endEvent", "Hanya di Aktivitas GitHub", 2, 10, 55),
        ],
        "flows": [
            ("s1", "t1", "", "h"),
            ("t1", "t2", "", "h"),
            ("t2", "g1", "", "h"),
            ("g1", "t3", "Ya", "h"),
            ("g1", "t7", "Tidak", "v"),
            ("t3", "t4", "", "h"),
            ("t4", "t5", "", "h"),
            ("t5", "t6", "", "h"),
            ("t6", "t7", "", "h"),
            ("t7", "g2", "", "h"),
            ("g2", "t8", "Ya", "h"),
            ("t8", "e1", "", "h"),
            ("g2", "e2", "Tidak", "h"),
        ],
    },
    {
        "file": "03-rilis-pembaruan.bpmn",
        "id": "Proses_Rilis",
        "name": "Rilis pembaruan website (commit sampai tayang)",
        "lanes": ["Pemilik (Ivan)", "GitHub"],
        "elements": [
            ("s1", "startEvent", "Perubahan siap", 0, 0, 0),
            ("t1", "userTask", "Tarik perubahan terbaru (git pull)", 0, 1, 0),
            ("t2", "userTask", "Jalankan npm test", 0, 2, 0),
            ("g1", "exclusiveGateway", "Semua test lulus?", 0, 3, 0),
            ("t3", "userTask", "Perbaiki lalu uji ulang", 0, 4, 55),
            ("t4", "userTask", "Commit bertahap sesuai PANDUAN_GITHUB.md", 0, 5, 0),
            ("t5", "userTask", "git push", 0, 6, 0),
            ("t6", "serviceTask", "Jalankan pages build and deployment", 1, 7, 0),
            ("g2", "exclusiveGateway", "Berhasil?", 1, 8, 0),
            ("t7", "userTask", "Periksa website di tab baru dan ?ranking", 0, 9, 0),
            ("e1", "endEvent", "Website diperbarui", 0, 10, 0),
            ("t8", "userTask", "Baca log di tab Actions", 1, 9, 55),
            ("e2", "endEvent", "Perlu perbaikan", 1, 10, 55),
        ],
        "flows": [
            ("s1", "t1", "", "h"),
            ("t1", "t2", "", "h"),
            ("t2", "g1", "", "h"),
            ("g1", "t4", "Ya", "h"),
            ("g1", "t3", "Tidak", "v"),
            ("t3", "t4", "", "h"),
            ("t4", "t5", "", "h"),
            ("t5", "t6", "", "h"),
            ("t6", "g2", "", "h"),
            ("g2", "t7", "Ya", "h"),
            ("t7", "e1", "", "h"),
            ("g2", "t8", "Tidak", "v"),
            ("t8", "e2", "", "h"),
        ],
    },
    {
        "file": "04-pembaruan-tech-stack.bpmn",
        "id": "Proses_TechStack",
        "name": "Pembaruan tech stack otomatis (Starting XI)",
        "lanes": ["Pemilik (Ivan)", "GitHub Action repo profil", "Website portofolio", "Pengunjung"],
        "elements": [
            ("s1", "startEvent", "Push repo dengan teknologi baru", 0, 0, 0),
            ("t1", "serviceTask", "Workflow harian membaca semua repo publik", 1, 1, 0),
            ("t2", "serviceTask", "Deteksi bahasa, manifest, dan file penanda", 1, 2, 0),
            ("g1", "exclusiveGateway", "Ada teknologi yang berubah?", 1, 3, 0),
            ("t3", "serviceTask", "Tulis ulang bagian TECH-STACK lalu commit README", 1, 4, 0),
            ("e1", "endEvent", "README tidak berubah", 1, 4, 72),
            ("t4", "serviceTask", "Ambil README profil, atau cadangan di data.js bila gagal", 2, 5, 0),
            ("t5", "serviceTask", "Susun formasi 4-3-3 dan cadangan", 2, 6, 0),
            ("t6", "userTask", "Pilih pemain untuk melihat perannya", 3, 7, 0),
            ("e2", "endEvent", "Paham peran tiap teknologi", 3, 8, 0),
        ],
        "flows": [
            ("s1", "t1", "", "h"),
            ("t1", "t2", "", "h"),
            ("t2", "g1", "", "h"),
            ("g1", "t3", "Ya", "h"),
            ("g1", "e1", "Tidak", "v"),
            ("t3", "t4", "", "h"),
            ("t4", "t5", "", "h"),
            ("t5", "t6", "", "h"),
            ("t6", "e2", "", "h"),
        ],
    },
]


# ===========================================================================
# PEMBUAT XML
# ===========================================================================


def layout(proc):
    """Hitung kotak (x, y, lebar, tinggi) setiap elemen dari lane dan kolomnya."""
    boxes = {}
    for el_id, kind, _label, lane, col, dy in proc["elements"]:
        w, h = SIZE[kind]
        cx = POOL_X + LANE_LABEL_W + X0 + col * COL_W
        cy = POOL_Y + lane * LANE_H + LANE_H // 2 + dy
        boxes[el_id] = (cx - w // 2, cy - h // 2, w, h)
    return boxes


def waypoints(src, dst, mode):
    """Titik belok garis alur antara dua kotak."""
    sx, sy, sw, sh = src
    tx, ty, tw, th = dst
    s_cx, s_cy = sx + sw // 2, sy + sh // 2
    t_cx, t_cy = tx + tw // 2, ty + th // 2

    if mode == "v":
        # Tegak dari atas atau bawah sumber, lalu mendatar ke sisi kiri tujuan.
        start_y = sy + sh if t_cy > s_cy else sy
        return [(s_cx, start_y), (s_cx, t_cy), (tx, t_cy)]

    start = (sx + sw, s_cy)
    end = (tx, t_cy)
    if s_cy == t_cy:
        return [start, end]
    mid_x = (start[0] + end[0]) // 2
    return [start, (mid_x, s_cy), (mid_x, t_cy), end]


def label_position(pts, mode):
    """Letak label Ya atau Tidak supaya tidak bertumpuk dengan label lain.

    - Garis lurus: sedikit di kanan atas titik awal.
    - Garis mendatar lalu tegak: di samping ruas tegak, dekat tujuan.
    - Garis tegak dulu: di atas ruas mendatar, tepat setelah belokan.
    """
    if len(pts) == 2:
        return pts[0][0] + 10, pts[0][1] - 20
    if mode == "v":
        (x1, _y1), (_x2, y2) = pts[0], pts[1]
        return x1 + 12, y2 - 18
    (mx, _y1), (_mx, y2) = pts[1], pts[2]
    return mx + 8, y2 - 20


def build_xml(proc):
    boxes = layout(proc)
    lanes = proc["lanes"]
    max_col = max(e[4] for e in proc["elements"])
    pool_w = LANE_LABEL_W + X0 + max_col * COL_W + 140
    pool_h = LANE_H * len(lanes)
    pid = proc["id"]

    incoming = {e[0]: [] for e in proc["elements"]}
    outgoing = {e[0]: [] for e in proc["elements"]}
    for i, (a, b, _l, _m) in enumerate(proc["flows"]):
        fid = f"Flow_{i + 1}"
        outgoing[a].append(fid)
        incoming[b].append(fid)

    sem = []  # bagian semantik (isi proses)
    sem.append(f'  <bpmn:collaboration id="Collab_{pid}">')
    sem.append(f'    <bpmn:participant id="Pool_{pid}" name="{escape(proc["name"])}" processRef="{pid}" />')
    sem.append("  </bpmn:collaboration>")
    sem.append(f'  <bpmn:process id="{pid}" isExecutable="false">')
    sem.append(f'    <bpmn:laneSet id="LaneSet_{pid}">')
    for li, lane in enumerate(lanes):
        sem.append(f'      <bpmn:lane id="Lane_{pid}_{li}" name="{escape(lane)}">')
        for el_id, *_rest in [e for e in proc["elements"] if e[3] == li]:
            sem.append(f"        <bpmn:flowNodeRef>{pid}_{el_id}</bpmn:flowNodeRef>")
        sem.append("      </bpmn:lane>")
    sem.append("    </bpmn:laneSet>")
    for el_id, kind, label, *_rest in proc["elements"]:
        sem.append(f'    <bpmn:{kind} id="{pid}_{el_id}" name="{escape(label)}">')
        for f in incoming[el_id]:
            sem.append(f"      <bpmn:incoming>{pid}_{f}</bpmn:incoming>")
        for f in outgoing[el_id]:
            sem.append(f"      <bpmn:outgoing>{pid}_{f}</bpmn:outgoing>")
        sem.append(f"    </bpmn:{kind}>")
    for i, (a, b, label, _m) in enumerate(proc["flows"]):
        name = f' name="{escape(label)}"' if label else ""
        sem.append(f'    <bpmn:sequenceFlow id="{pid}_Flow_{i + 1}"{name} sourceRef="{pid}_{a}" targetRef="{pid}_{b}" />')
    sem.append("  </bpmn:process>")

    di = []  # bagian gambar (koordinat)
    di.append(f'  <bpmndi:BPMNDiagram id="Diagram_{pid}">')
    di.append(f'    <bpmndi:BPMNPlane id="Plane_{pid}" bpmnElement="Collab_{pid}">')
    di.append(f'      <bpmndi:BPMNShape id="Pool_{pid}_di" bpmnElement="Pool_{pid}" isHorizontal="true">')
    di.append(f'        <dc:Bounds x="{POOL_X}" y="{POOL_Y}" width="{pool_w}" height="{pool_h}" />')
    di.append("      </bpmndi:BPMNShape>")
    for li in range(len(lanes)):
        di.append(f'      <bpmndi:BPMNShape id="Lane_{pid}_{li}_di" bpmnElement="Lane_{pid}_{li}" isHorizontal="true">')
        di.append(f'        <dc:Bounds x="{POOL_X + LANE_LABEL_W}" y="{POOL_Y + li * LANE_H}" width="{pool_w - LANE_LABEL_W}" height="{LANE_H}" />')
        di.append("      </bpmndi:BPMNShape>")
    for el_id, kind, *_rest in proc["elements"]:
        x, y, w, h = boxes[el_id]
        marker = ' isMarkerVisible="true"' if kind == "exclusiveGateway" else ""
        di.append(f'      <bpmndi:BPMNShape id="{pid}_{el_id}_di" bpmnElement="{pid}_{el_id}"{marker}>')
        di.append(f'        <dc:Bounds x="{x}" y="{y}" width="{w}" height="{h}" />')
        if kind in ("startEvent", "endEvent", "exclusiveGateway"):
            # Label peristiwa di bawah simbol. Label gerbang di atas simbol,
            # karena cabang "Tidak" sering keluar lewat bawah gerbang.
            label_y = y - 46 if kind == "exclusiveGateway" else y + h + 6
            di.append("        <bpmndi:BPMNLabel>")
            di.append(f'          <dc:Bounds x="{x + w // 2 - 50}" y="{label_y}" width="100" height="40" />')
            di.append("        </bpmndi:BPMNLabel>")
        di.append("      </bpmndi:BPMNShape>")
    for i, (a, b, label, mode) in enumerate(proc["flows"]):
        pts = waypoints(boxes[a], boxes[b], mode)
        di.append(f'      <bpmndi:BPMNEdge id="{pid}_Flow_{i + 1}_di" bpmnElement="{pid}_Flow_{i + 1}">')
        for px, py in pts:
            di.append(f'        <di:waypoint x="{px}" y="{py}" />')
        if label:
            lx, ly = label_position(pts, mode)
            di.append("        <bpmndi:BPMNLabel>")
            di.append(f'          <dc:Bounds x="{lx}" y="{ly}" width="40" height="14" />')
            di.append("        </bpmndi:BPMNLabel>")
        di.append("      </bpmndi:BPMNEdge>")
    di.append("    </bpmndi:BPMNPlane>")
    di.append("  </bpmndi:BPMNDiagram>")

    head = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL"'
        ' xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI"'
        ' xmlns:dc="http://www.omg.org/spec/DD/20100524/DC"'
        ' xmlns:di="http://www.omg.org/spec/DD/20100524/DI"'
        f' id="Definitions_{pid}" targetNamespace="https://muhamadivan1.github.io/bpmn">\n'
    )
    return head + "\n".join(sem + di) + "\n</bpmn:definitions>\n"


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    for proc in PROCESSES:
        path = OUT_DIR / proc["file"]
        path.write_text(build_xml(proc), encoding="utf-8")
        print(f"dibuat: {path.relative_to(OUT_DIR.parent.parent)}")


if __name__ == "__main__":
    main()
