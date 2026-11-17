# Panduan Git: dari Folder di Laptop sampai Tayang Online

Panduan ini membawa proyek dari folder di laptop sampai tayang di GitHub Pages, lengkap dengan urutan commit dan pesan commit yang disarankan.

Semua perintah ditulis untuk **Git Bash** (Windows) atau Terminal (macOS dan Linux). Di VS Code, buka terminal lewat menu **Terminal > New Terminal**.

## 0. Persiapan (sekali saja)

1. Pasang Git dari https://git-scm.com/downloads. Di Windows, biarkan semua pilihan bawaan.
2. Periksa instalasi:

   ```bash
   git --version
   ```

3. Atur identitas. **Email harus sama dengan email yang terdaftar dan terverifikasi di akun GitHub** (lihat di GitHub > Settings > Emails). Jika berbeda, commit tidak dihitung di grafik kontribusi.

   ```bash
   git config --global user.name "Muhamad Ivan Fadilah"
   git config --global user.email "email-yang-terdaftar-di-github@contoh.com"
   git config --global init.defaultBranch main
   ```

## 1. Buat repository di GitHub

1. Buka https://github.com/new.
2. Isi **Repository name**. Ada dua pilihan:

   | Nama repository | Alamat website |
   |---|---|
   | `muhamadivan1.github.io` (disarankan) | https://muhamadivan1.github.io |
   | `portofolio` | https://muhamadivan1.github.io/portofolio |

3. Pilih **Public**.
4. **Jangan** centang "Add a README file", ".gitignore", atau "license". Ketiganya sudah ada di folder proyek.
5. Klik **Create repository**.

## 2. Siapkan folder proyek

Ekstrak file zip, lalu buka terminal di dalam folder hasil ekstrak.

```bash
cd jalur/ke/folder/portofolio
git init
```

Jika folder sudah berisi folder `.git` dari proses sebelumnya dan ingin memulai riwayat dari awal, hapus dulu folder `.git` itu.

## 3. Commit bertahap

Commit dipecah per bagian supaya riwayatnya mudah dibaca. Format pesan mengikuti [Conventional Commits](https://www.conventionalcommits.org): `jenis: ringkasan`.

Jalankan satu blok, lalu lanjut ke blok berikutnya.

**Commit 1. Kerangka proyek**

```bash
git add .gitignore .nojekyll LICENSE package.json
git commit -m "chore: inisialisasi proyek portofolio"
```

**Commit 2. Data portofolio**

```bash
git add assets/js/data.js
git commit -m "feat: tambah data profil, proyek, dan pengalaman"
```

**Commit 3. Dua bahasa**

```bash
git add assets/js/i18n.js
git commit -m "feat: tambah teks antarmuka bahasa Indonesia dan Inggris"
```

**Commit 4. Logika demo adapter**

```bash
git add assets/js/adapter-demo.js
git commit -m "feat: tambah simulasi adapter dan canonical data model"
```

**Commit 5. Halaman dan tampilan**

```bash
git add index.html assets/css/style.css assets/img/favicon.svg
git commit -m "feat: tambah kerangka halaman dan gaya tema gelap terang"
```

**Commit 6. Interaksi**

```bash
git add assets/js/app.js
git commit -m "feat: render halaman, filter proyek, dialog, dan command palette"
```

**Commit 7. Test**

```bash
git add tests/
git commit -m "test: tambah test data, teks dua bahasa, dan demo adapter"
```

**Commit 8. Dokumentasi**

```bash
git add docs/ README.md
git commit -m "docs: tambah README, PRD, arsitektur, UML, dan panduan"
```

Periksa hasilnya:

```bash
git status          # harus menampilkan "nothing to commit, working tree clean"
git log --oneline   # harus menampilkan 8 commit
```

## 4. Push ke GitHub

Ganti alamat di bawah sesuai nama repository yang dibuat di langkah 1.

```bash
git branch -M main
git remote add origin https://github.com/muhamadivan1/muhamadivan1.github.io.git
git push -u origin main
```

Saat pertama kali push, jendela login GitHub akan muncul. Pilih **Sign in with your browser**.

## 5. Aktifkan GitHub Pages

1. Buka repository di GitHub, lalu masuk ke **Settings > Pages**.
2. Pada **Source**, pilih **Deploy from a branch**.
3. Pada **Branch**, pilih `main` dan folder `/ (root)`, lalu klik **Save**.
4. Tunggu satu sampai dua menit, lalu muat ulang halaman itu. Alamat website akan tampil di bagian atas.

Jika nama repository adalah `muhamadivan1.github.io`, Pages biasanya langsung aktif tanpa langkah ini.

## 6. Setelah tayang

1. Buka alamat website dan periksa semua bagian.
2. Di halaman repository, klik ikon roda gigi pada bagian **About**, lalu isi **Website** dengan alamat website.
3. Tambahkan alamat website ke profil LinkedIn dan CV.

## 7. Memperbarui website

Setiap kali ada perubahan:

```bash
npm test
git add .
git commit -m "feat: tambah proyek baru di daftar"
git push
```

Contoh pesan commit lain:

| Perubahan | Pesan commit |
|---|---|
| Menambah link repository proyek | `feat: tambah link repository lifetrack` |
| Memperbaiki salah ketik | `fix: perbaiki salah ketik di ringkasan profil` |
| Mengubah warna | `style: ubah warna aksen tema terang` |
| Memperbarui dokumen | `docs: perbarui panduan menjalankan` |

## 8. Masalah yang sering muncul

| Pesan | Penyebab | Solusi |
|---|---|---|
| `remote origin already exists` | Remote sudah pernah ditambahkan | `git remote set-url origin ALAMAT_BARU` |
| `failed to push some refs` | Repository di GitHub sudah berisi file (misalnya README) | `git pull origin main --rebase`, lalu `git push` |
| `Author identity unknown` | Identitas belum diatur | Ulangi langkah 0 nomor 3 |
| Commit tidak muncul di grafik kontribusi | Email commit berbeda dengan email di GitHub | Samakan email, lalu commit berikutnya akan terhitung |
| Website menampilkan 404 | Pages belum aktif atau belum selesai dipublikasikan | Periksa langkah 5, tunggu dua menit |
