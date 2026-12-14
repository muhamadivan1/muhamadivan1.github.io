# Panduan GitHub: Commit, Push, dan Pembaruan Website

Panduan ini berisi semua urutan commit dan push untuk website portofolio di https://muhamadivan1.github.io.

| Bagian | Isi | Kapan dipakai |
|---|---|---|
| [V21](#v21-pembaruan-ke-v210) | Pembaruan ke v2.1.0 (urutan pin, status, kategori, proyek lengkap, DOI dan ISBN) | **Sekarang** |
| [V2](#v2-pembaruan-ke-v200) | Pembaruan ke v2.0.0 (desain ulang, Starting XI, gaya baca) | Sudah dilakukan, disimpan sebagai riwayat |
| [A](#a-pembaruan-ke-v120) | Pembaruan ke v1.2.0 (proyek otomatis dari GitHub dan dokumentasi lengkap) | Sudah dilakukan, disimpan sebagai riwayat |
| [B](#b-memperbarui-website-sehari-hari) | Memperbarui website sehari-hari | Setiap ada perubahan kecil berikutnya |
| [C](#c-membuat-ulang-dari-nol) | Membuat ulang repository dari nol | Hanya jika repository terhapus atau ingin mulai ulang |
| [D](#d-masalah-yang-sering-muncul) | Masalah yang sering muncul | Saat ada pesan galat |

Semua perintah ditulis untuk **Git Bash** di Windows (atau Terminal di macOS dan Linux). Cara membukanya: buka folder proyek di File Explorer, klik kanan di area kosong, pilih **Open Git Bash here**. Di Windows 11, pilihan itu ada di **Show more options**.

Format pesan commit mengikuti [Conventional Commits](https://www.conventionalcommits.org), yaitu `jenis: ringkasan`.

| Jenis | Dipakai untuk |
|---|---|
| `feat` | Fitur atau isi baru |
| `fix` | Perbaikan kesalahan |
| `style` | Perubahan tampilan tanpa mengubah fungsi |
| `test` | Menambah atau mengubah test |
| `docs` | Dokumentasi |
| `chore` | Persiapan dan pengaturan proyek |

---

## V21. Pembaruan ke v2.1.0

### V21.1 Berkas yang berubah

| Status | Berkas |
|---|---|
| Diubah | `assets/js/github-projects.js`, `assets/js/data.js`, `assets/js/i18n.js`, `assets/js/app.js`, `assets/css/style.css`, `index.html` |
| Diubah | `tests/run-tests.mjs`, `tests/fixtures/github-repos.json` |
| Diubah | `README.md`, `CHANGELOG.md`, `package.json`, `PANDUAN_GITHUB.md`, 7 berkas di `docs/` |
| Baru | `docs/screenshots/11-publikasi.png` |
| Diganti | `docs/screenshots/03-proyek-umum.png`, `04-proyek-teknis.png`, `05-detail-proyek.png` |
| Dihapus | 6 tangkapan layar versi 1 yang masih tertinggal di repo (`beranda-gelap.png`, `beranda-terang-en.png`, `command-palette.png`, `detail-proyek.png`, `mobile.png`, `proyek-urut.png`) |

### V21.2 Siapkan folder

1. Buka Git Bash di folder repository `muhamadivan1.github.io`, lalu jalankan `git pull`.
2. Ekstrak `portofolio-v21.zip`. Isinya dua folder: `portofolio-v21` (website) dan `profil-readme-v21` (README profil, lihat V21.5). Salin **isi** folder `portofolio-v21` ke folder repository. Pilih **Replace** untuk semua berkas.
3. Hapus 6 tangkapan layar lama yang disebut di tabel atas dari folder `docs/screenshots` (atau biarkan, perintah di bawah ikut menghapusnya).

### V21.3 Sepuluh commit, siap copas sekaligus

Salin seluruh blok ini ke Git Bash. Tanda `&&` membuat proses langsung berhenti bila ada langkah yang gagal, jadi tidak ada yang ter-push setengah jalan.

```bash
npm test && \
git rm -q --ignore-unmatch docs/screenshots/beranda-gelap.png docs/screenshots/beranda-terang-en.png docs/screenshots/command-palette.png docs/screenshots/detail-proyek.png docs/screenshots/mobile.png docs/screenshots/proyek-urut.png && \
git commit -m "chore: hapus tangkapan layar versi 1 yang sudah tidak dipakai" && \
git add assets/js/github-projects.js && \
git commit -m "feat: urutkan proyek sesuai pin GitHub dan seragamkan status proyek" && \
git add assets/js/data.js && \
git commit -m "feat: lengkapi proyek dari GitHub, kategori baru, daftar pin, serta DOI dan ISBN publikasi" && \
git add assets/js/i18n.js && \
git commit -m "feat: teks dua bahasa untuk kategori, status, dan label Disematkan" && \
git add index.html assets/js/app.js && \
git commit -m "feat: filter status, label Disematkan, info detail proyek, dan DOI di publikasi" && \
git add assets/css/style.css && \
git commit -m "style: tampilan filter status, label pin, status baru, dan baris DOI" && \
git add tests/run-tests.mjs tests/fixtures/github-repos.json && \
git commit -m "test: uji urutan pin, status, nama global, serta format DOI dan ISBN" && \
git add docs/PRD.md docs/ARCHITECTURE.md docs/UML.md docs/DATA_MODEL.md docs/API.md docs/TEST_PLAN.md docs/PANDUAN_MENJALANKAN.md && \
git commit -m "docs: perbarui PRD, arsitektur, UML, model data, API, dan rencana uji untuk v2.1" && \
git add -A docs/screenshots && \
git commit -m "docs: perbarui tangkapan layar proyek dan tambah tangkapan layar publikasi" && \
git add README.md CHANGELOG.md package.json PANDUAN_GITHUB.md && \
git commit -m "docs: perbarui README, changelog, dan panduan GitHub untuk rilis 2.1.0" && \
git status && \
git push && \
git tag -a v2.1.0 -m "Portofolio v2.1.0" && \
git push origin v2.1.0
```

Catatan:

- Bila `npm test` belum bisa dijalankan karena Node.js belum terpasang, hapus baris pertama.
- Bila proses berhenti dengan pesan `nothing to commit`, berarti isi commit itu sudah ada di GitHub. Hapus baris yang sudah lewat, lalu jalankan sisa bloknya.
- Commit pertama (`chore`) akan berhenti bila 6 berkas lama itu sudah tidak ada. Dalam hal itu, mulai dari baris `git add assets/js/github-projects.js`.

### V21.4 Yang perlu dicek setelah tayang

Buka https://muhamadivan1.github.io di tab Incognito, lalu cek:

| Cek | Yang diharapkan |
|---|---|
| Enam kartu pertama | Berlabel **Disematkan** dan urutannya sama dengan bagian Pinned di profil GitHub |
| Filter **Status** | Ada Selesai, Dikembangkan, Prototipe, Proyek belajar. Angka di tombol berubah saat filter lain dipilih |
| Detail proyek | Baris info berisi status, kategori, Disematkan, dan tanggal push |
| Publikasi | Artikel IEEE menampilkan `DOI 10.1109/ICE3IS62977.2024.10775905`, buku menampilkan ISBN |

Bila urutan pin di GitHub berbeda, samakan daftar `pinned` di `assets/js/data.js` (lihat `docs/PANDUAN_MENJALANKAN.md` bagian 7), lalu commit dengan pesan `chore: samakan urutan pin dengan profil GitHub`.

### V21.5 README profil GitHub (repository `muhamadivan1`)

DOI artikel IEEE dan ISBN kedua buku juga perlu ditambahkan ke README profil. Berkas `README.md` yang sudah diperbarui ada di folder `profil-readme-v21` di dalam zip.

Repository profil ikut diubah GitHub Action setiap hari, jadi **selalu `git pull` dulu** sebelum mengganti berkas:

```bash
cd ~/muhamadivan1 && \
git pull && \
cp /lokasi/ekstrak/profil-readme-v21/README.md README.md && \
git add README.md && \
git commit -m "docs: tambah DOI artikel IEEE dan ISBN dua buku di daftar publikasi" && \
git push
```

Ganti `~/muhamadivan1` dengan lokasi folder repository profil di laptop Anda, dan `/lokasi/ekstrak` dengan folder hasil ekstrak zip.

---

## V2. Pembaruan ke v2.0.0

Versi 2 mengganti tampilan dan menambah Starting XI. Tech stack di website dibaca dari README profil GitHub, jadi **lakukan dulu pembaruan repository profil `muhamadivan1`** (zip `github-profile.zip` beserta panduannya) supaya README profil sudah punya penanda `TECH-STACK`. Kalau belum, website tetap jalan memakai cadangan di `data.js`.

### V2.1 Berkas yang berubah

| Status | Berkas |
|---|---|
| Baru | `assets/fonts/` (4 berkas), `assets/js/tech-stack.js`, `tests/fixtures/profile-readme.md`, `docs/bpmn/04-pembaruan-tech-stack.bpmn` dan `.png`, 10 tangkapan layar baru |
| Diubah | `index.html`, `assets/css/style.css`, `assets/js/app.js`, `assets/js/data.js`, `assets/js/i18n.js`, `assets/img/favicon.svg`, `tests/run-tests.mjs`, `tools/build_bpmn.py`, `package.json`, `README.md`, `CHANGELOG.md`, `PANDUAN_GITHUB.md`, 8 berkas di `docs/` |
| Dihapus | 6 tangkapan layar lama di `docs/screenshots/` |

### V2.2 Siapkan folder

1. Buka folder repository `muhamadivan1.github.io` di laptop, lalu tarik perubahan terbaru:

    ```bash
    git pull
    ```

2. Hapus folder `docs/screenshots` yang lama (isinya diganti seluruhnya).
3. Ekstrak `portofolio-v2.zip`, lalu salin **isi** folder hasil ekstrak ke folder repository dan pilih **Replace** untuk semua berkas. Jangan menyalin folder `.git`.
4. Pastikan test lulus:

    ```bash
    npm test
    ```

    Hasil yang benar: `Hasil: 33 lulus, 0 gagal`.

5. Coba di browser: `python -m http.server 8000`, buka http://localhost:8000, lalu cek Starting XI dan tombol Umum atau Teknis.

### V2.3 Sebelas commit bertahap

**Commit 1. Font**

```bash
git add assets/fonts
git commit -m "chore: tambah font Archivo dan Source Sans 3 (SIL OFL)"
```

**Commit 2. Modul Starting XI**

```bash
git add assets/js/tech-stack.js
git commit -m "feat: modul tech-stack untuk membaca README profil dan menyusun Starting XI"
```

**Commit 3. Data**

```bash
git add assets/js/data.js
git commit -m "feat: perbarui profil, proyek, publikasi, dan cadangan tech stack"
```

**Commit 4. Teks dua bahasa**

```bash
git add assets/js/i18n.js
git commit -m "feat: teks antarmuka versi 2 dalam dua bahasa"
```

**Commit 5. Desain ulang halaman**

```bash
git add index.html assets/css/style.css assets/js/app.js assets/img/favicon.svg
git commit -m "feat: desain ulang dengan Starting XI, papan skor GitHub, dan gaya baca"
```

**Commit 6. Test**

```bash
git add tests/run-tests.mjs tests/fixtures/profile-readme.md
git commit -m "test: uji Starting XI dan kelengkapan data versi 2"
```

**Commit 7. BPMN baru**

```bash
git add tools/build_bpmn.py docs/bpmn
git commit -m "docs: tambah BPMN pembaruan tech stack otomatis"
```

**Commit 8. Dokumen**

```bash
git add docs/PRD.md docs/ARCHITECTURE.md docs/UML.md docs/DATA_MODEL.md docs/API.md docs/TEST_PLAN.md docs/BPMN.md docs/PANDUAN_MENJALANKAN.md
git commit -m "docs: perbarui PRD, arsitektur, UML, model data, API, dan rencana uji"
```

**Commit 9. Tangkapan layar** (`-A` ikut mencatat berkas lama yang dihapus)

```bash
git add -A docs/screenshots
git commit -m "docs: ganti tangkapan layar dengan tampilan versi 2"
```

**Commit 10. README dan versi**

```bash
git add README.md CHANGELOG.md package.json
git commit -m "docs: perbarui README dan changelog untuk rilis 2.0.0"
```

**Commit 11. Panduan ini**

```bash
git add PANDUAN_GITHUB.md
git commit -m "docs: tambah panduan GitHub versi 2"
```

### V2.4 Periksa, push, dan tandai versi

```bash
git status        # harus: nothing to commit, working tree clean
git push
git tag -a v2.0.0 -m "Portofolio v2.0.0"
git push origin v2.0.0
```

GitHub Pages memperbarui website dalam satu sampai dua menit. Buka website di **tab Incognito** supaya tidak terhalang cache 30 menit dari kunjungan sebelumnya.

### V2.5 Yang perlu dicek setelah tayang

| Cek | Yang diharapkan |
|---|---|
| Papan skor di hero | Angka repo, bahasa, bintang, dan empat push terakhir |
| Starting XI | Keterangan di bawahnya berbunyi "dibaca otomatis dari README profil". Bila berbunyi "susunan terakhir yang tersimpan", README profil belum punya penanda TECH-STACK |
| Ikon pemain | Logo tampil. IBM Granite memang tampil sebagai inisial karena ikonnya tidak ada di Simple Icons |
| HP | Lapangan berdiri tegak, tidak ada gulir ke samping |

---

## A. Pembaruan ke v1.2.0

Pembaruan ini menggabungkan dua rilis sekaligus:

- **v1.1.0**: bagian Proyek otomatis mengambil repository dari GitHub dan mengurutkannya berdasarkan relevansi dengan profil.
- **v1.2.0**: dokumentasi lengkap (BPMN, model data, API, rencana uji, changelog), dan panduan ini dipindah ke folder utama.

Langkah ini aman dipakai baik Anda sudah pernah push v1.1.0 maupun belum. Commit yang isinya sudah ada di GitHub akan menampilkan `nothing to commit`, dan itu boleh dilewati.

### A1. Daftar berkas yang berubah

| Berkas | Status | Rilis |
|---|---|---|
| `assets/js/github-projects.js` | Baru | v1.1.0 |
| `assets/js/data.js` | Diubah | v1.1.0 |
| `assets/js/app.js`, `assets/js/i18n.js`, `index.html`, `assets/css/style.css` | Diubah | v1.1.0 |
| `tests/run-tests.mjs`, `tests/fixtures/github-repos.json` | Diubah dan baru | v1.1.0 |
| `docs/PRD.md`, `docs/ARCHITECTURE.md`, `docs/UML.md`, `docs/PANDUAN_MENJALANKAN.md` | Diubah | v1.1.0 dan v1.2.0 |
| `docs/BPMN.md`, `docs/bpmn/`, `tools/build_bpmn.py` | Baru | v1.2.0 |
| `docs/DATA_MODEL.md`, `docs/API.md`, `docs/TEST_PLAN.md` | Baru | v1.2.0 |
| `PANDUAN_GITHUB.md`, `CHANGELOG.md` | Baru di folder utama | v1.2.0 |
| `docs/PANDUAN_GIT.md` atau `docs/PANDUAN_GITHUB.md` | Dihapus | v1.2.0 |
| `README.md`, `docs/screenshots/` | Diubah | v1.2.0 |

### A2. Siapkan folder

1. Buka Git Bash di folder portofolio yang dulu dipakai untuk push (yang berisi folder tersembunyi `.git`).

2. Tarik perubahan terbaru dari GitHub, terutama jika pernah mengedit berkas langsung di situs GitHub:

    ```bash
    git pull
    ```

3. Ekstrak `portofolio-v1.2.zip`. Hasilnya folder `portofolio-v1.2`.

4. Salin **isi** folder `portofolio-v1.2` ke folder portofolio Anda. Saat Windows bertanya, pilih **Ganti berkas di tujuan** (Replace the files in the destination).

5. Lihat apa saja yang berubah:

    ```bash
    git status
    ```

6. Jalankan test jika Node.js sudah terpasang. Hasil yang benar adalah `Hasil: 24 lulus, 0 gagal`.

    ```bash
    npm test
    ```

### A3. Sepuluh commit bertahap

Jalankan satu blok, tunggu selesai, lalu lanjut ke blok berikutnya. Cara menempel di Git Bash: klik kanan, pilih **Paste**, lalu tekan Enter.

**Commit 1. Modul pengurutan proyek**

```bash
git add assets/js/github-projects.js
git commit -m "feat: tambah modul pengurutan proyek berdasarkan relevansi profil"
```

**Commit 2. Pengaturan di data portofolio**

```bash
git add assets/js/data.js
git commit -m "feat: tambah pengaturan peringkat dan nama repo di data proyek"
```

**Commit 3. Tampilan proyek otomatis**

```bash
git add assets/js/app.js assets/js/i18n.js index.html assets/css/style.css
git commit -m "feat: tampilkan proyek dari GitHub yang diurutkan berdasarkan relevansi"
```

**Commit 4. Test pengurutan**

```bash
git add tests/
git commit -m "test: tambah test pengurutan proyek dengan data GitHub tiruan"
```

**Commit 5. Dokumen yang diperbarui**

```bash
git add docs/PRD.md docs/ARCHITECTURE.md docs/UML.md docs/PANDUAN_MENJALANKAN.md
git commit -m "docs: perbarui PRD, arsitektur, UML, dan panduan menjalankan"
```

**Commit 6. BPMN**

```bash
git add docs/BPMN.md docs/bpmn/ tools/
git commit -m "docs: tambah diagram BPMN dan skrip pembuatnya"
```

**Commit 7. Model data dan API**

```bash
git add docs/DATA_MODEL.md docs/API.md
git commit -m "docs: tambah model data dan dokumentasi API"
```

**Commit 8. Rencana uji**

```bash
git add docs/TEST_PLAN.md
git commit -m "docs: tambah rencana dan kasus uji"
```

**Commit 9. Panduan GitHub dan changelog**

```bash
git rm -q --ignore-unmatch docs/PANDUAN_GIT.md docs/PANDUAN_GITHUB.md
rm -f docs/PANDUAN_GIT.md docs/PANDUAN_GITHUB.md
git add PANDUAN_GITHUB.md CHANGELOG.md
git commit -m "docs: pindahkan panduan GitHub ke folder utama dan tambah changelog"
```

Dua baris pertama menghapus panduan lama di folder `docs`, karena isinya sudah pindah ke berkas ini.

**Commit 10. README dan tangkapan layar**

```bash
git add README.md docs/screenshots/
git commit -m "docs: perbarui README dan tangkapan layar"
```

**Periksa sebelum push**

```bash
git status
git log --oneline -12
```

`git status` harus menampilkan `nothing to commit, working tree clean`. Jika masih ada berkas tersisa, jalankan `git status`, lalu commit berkas itu dengan pesan yang sesuai.

### A4. Push

```bash
git push
```

Tunggu centang hijau di tab **Actions** repository, biasanya 1 sampai 2 menit.

### A5. Periksa hasilnya

1. Buka https://muhamadivan1.github.io di **tab baru**. Daftar repository disimpan 30 menit per tab, jadi tab lama mungkin masih menampilkan urutan sebelumnya.
2. Jalankan uji manual UM-01 sampai UM-14 di [docs/TEST_PLAN.md](docs/TEST_PLAN.md).
3. Buka `https://muhamadivan1.github.io/?ranking`, tekan `F12`, buka tab **Console**, lalu periksa tabel skor.

### A6. Rapikan repository lain di GitHub (sekali saja)

Pengurutan membaca deskripsi dan topik setiap repository. Repository tanpa deskripsi tidak tampil di bagian Proyek.

Untuk setiap repository: buka halamannya, klik ikon roda gigi di samping **About**, isi kolomnya, lalu klik **Save changes**.

| Repository | Description (saran) | Topics (saran) |
|---|---|---|
| `flowbeat-tesis` | Backend API Laravel untuk integrasi data tensimeter heterogen pada Remote Patient Monitoring (tesis S2) | `laravel`, `rest-api`, `iomt`, `canonical-data-model`, `featured` |
| `kasir-toko-mahyu` | Aplikasi kasir offline-first untuk toko kelontong keluarga | `pwa`, `indexeddb`, `pos`, `portfolio` |
| `rekap-lamaran` | Biarkan | `javascript`, `sheetjs`, `portfolio` |
| `aiops-lab` | Biarkan | `python`, `aiops`, `anomaly-detection`, `portfolio` |
| `huawei-aiops-telemetry-sentinel` | Ganti, lihat catatan di bawah | `python`, `aiops`, `anomaly-detection`, `portfolio` |
| `map-kuliah` | Biarkan | `ai`, `pwa`, `category-web` |

Deskripsi `huawei-aiops-telemetry-sentinel` sekarang memuat kalimat "(menyambung langsung ke tesis S2 Anda!)". Kalimat itu terbaca seperti potongan obrolan dengan AI dan tampil di website publik. Contoh pengganti: "Pipeline Python untuk normalisasi log dan metrik ke skema kanonik, deteksi anomali dengan Isolation Forest dan Z-Score, serta payload webhook untuk peringatan otomatis."

Perubahan deskripsi dan topik di GitHub tidak butuh commit di repository portofolio.

---

## B. Memperbarui website sehari-hari

Ikuti alur ini setiap kali ada perubahan. Alurnya digambarkan juga di [docs/BPMN.md](docs/BPMN.md) bagian 3.

```bash
git pull
npm test
git add <berkas yang diubah>
git commit -m "jenis: ringkasan perubahan"
git push
```

Pisahkan commit per bagian perubahan. Contoh:

| Perubahan | Berkas | Pesan commit |
|---|---|---|
| Menambah proyek kurasi | `assets/js/data.js` | `feat: tambah proyek lifetrack ke daftar kurasi` |
| Menyesuaikan urutan | `assets/js/data.js` | `chore: sesuaikan bobot peringkat proyek` |
| Menambah file CV | `assets/cv/`, `assets/js/data.js` | `feat: tambah tombol unduh CV` |
| Memperbaiki salah ketik | berkas terkait | `fix: perbaiki salah ketik di ringkasan profil` |
| Mengubah warna | `assets/css/style.css` | `style: ubah warna aksen tema terang` |
| Mengubah BPMN | `tools/build_bpmn.py`, `docs/bpmn/` | `docs: perbarui proses rilis di BPMN` |
| Rilis versi baru | `CHANGELOG.md` | `docs: catat perubahan versi 1.3.0` |

Setiap rilis dengan beberapa perubahan sebaiknya dicatat di `CHANGELOG.md`.

Menambah repository baru di GitHub tidak butuh commit di sini. Cukup isi deskripsi dan topiknya (lihat A6), maka repository itu muncul sendiri di bagian Proyek.

---

## C. Membuat ulang dari nol

Pakai bagian ini hanya jika repository `muhamadivan1.github.io` terhapus atau ingin memulai riwayat dari awal.

### C1. Persiapan (sekali per laptop)

1. Pasang Git dari https://git-scm.com/downloads. Di Windows, biarkan semua pilihan bawaan.
2. Atur identitas. Email harus sama dengan email terverifikasi di GitHub (https://github.com/settings/emails), atau commit tidak dihitung di grafik kontribusi.

    ```bash
    git config --global user.name "Muhamad Ivan Fadilah"
    git config --global user.email "email-terdaftar-di-github@contoh.com"
    git config --global init.defaultBranch main
    ```

### C2. Buat repository

1. Buka https://github.com/new.
2. **Repository name**: `muhamadivan1.github.io`.
3. Pilih **Public**.
4. Jangan centang README, jangan pilih .gitignore, jangan pilih license.
5. Klik **Create repository**.

### C3. Siapkan folder

Ekstrak zip proyek, buka Git Bash di folder hasil ekstrak (yang langsung berisi `index.html`), lalu:

```bash
git init
```

### C4. Sembilan commit

```bash
git add .gitignore .nojekyll LICENSE package.json
git commit -m "chore: inisialisasi proyek portofolio"
```

```bash
git add assets/js/data.js
git commit -m "feat: tambah data profil, proyek, pengalaman, dan pengaturan peringkat"
```

```bash
git add assets/js/i18n.js
git commit -m "feat: tambah teks antarmuka bahasa Indonesia dan Inggris"
```

```bash
git add assets/js/adapter-demo.js assets/js/github-projects.js
git commit -m "feat: tambah simulasi adapter dan pengurutan proyek"
```

```bash
git add index.html assets/css/style.css assets/img/favicon.svg
git commit -m "feat: tambah kerangka halaman dan gaya tema gelap terang"
```

```bash
git add assets/js/app.js
git commit -m "feat: render halaman, proyek otomatis dari GitHub, dan command palette"
```

```bash
git add tests/
git commit -m "test: tambah test data, dua bahasa, demo adapter, dan pengurutan"
```

```bash
git add docs/ tools/
git commit -m "docs: tambah PRD, arsitektur, UML, BPMN, model data, API, dan rencana uji"
```

```bash
git add README.md PANDUAN_GITHUB.md CHANGELOG.md
git commit -m "docs: tambah README, panduan GitHub, dan changelog"
```

Periksa dengan `git status` (harus bersih) dan `git log --oneline` (harus 9 commit).

### C5. Push dan aktifkan Pages

```bash
git branch -M main
git remote add origin https://github.com/muhamadivan1/muhamadivan1.github.io.git
git push -u origin main
```

Saat push pertama muncul jendela login, pilih **Sign in with your browser**.

Lalu buka **Settings > Pages**, pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, klik **Save**. Tunggu centang hijau di tab **Actions**.

---

## D. Masalah yang sering muncul

| Pesan atau gejala | Penyebab | Solusi |
|---|---|---|
| `nothing to commit, working tree clean` saat commit 1 sampai 4 di bagian A | Isi v1.1.0 sudah pernah di-push | Normal, lanjut ke commit berikutnya |
| `Your local changes would be overwritten by merge` saat `git pull` | Berkas zip sudah disalin sebelum `git pull` | Jalankan `git stash`, lalu `git pull`, lalu `git stash pop` |
| `remote origin already exists` | Remote sudah pernah ditambahkan | `git remote set-url origin https://github.com/muhamadivan1/muhamadivan1.github.io.git` |
| `failed to push some refs` atau `fetch first` | Ada commit di GitHub yang belum ada di laptop | `git pull --rebase`, lalu `git push` |
| `Author identity unknown` | Identitas Git belum diatur | Ulangi C1 nomor 2 |
| `npm` tidak dikenali | Node.js belum terpasang | Pasang versi LTS dari https://nodejs.org, atau lewati test |
| Commit tidak muncul di grafik kontribusi | Email commit berbeda dengan email di GitHub | Samakan email, commit berikutnya akan terhitung |
| Website masih menampilkan urutan lama | Cache 30 menit per tab | Buka di tab baru |
| Website 404 | Pages belum selesai atau `index.html` ada di subfolder | Tunggu sampai 10 menit, pastikan `index.html` ada langsung di halaman repository |
| Repository baru tidak muncul di bagian Proyek | Belum punya deskripsi, skornya di bawah minimum, atau bertopik `hide-portfolio` | Isi deskripsi dan topik (A6), lalu periksa `?ranking` |
