# Portofolio & Personal Branding — Khalisha Khairiyah Hanifah (@Spiqziva)

Website portofolio statis berbasis React, Vite, dan Tailwind CSS yang telah dikonfigurasi agar siap dipublikasikan secara gratis menggunakan **GitHub Pages** (baik di alamat root `https://username.github.io/` maupun sub-folder repositori `https://username.github.io/nama-repo/`).

## Cara Publish ke GitHub Pages

1. **Buat Repositori Baru di GitHub**
   - Masuk ke [github.com](https://github.com) lalu klik **New repository** (misalnya beri nama `portofolio-spiqziva`).
   - Pilih visibilitas **Public** agar GitHub Pages gratis aktif.

2. **Unggah / Push Kode ke Cabang `main`**
   Jika menggunakan Git di komputer/terminal:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git branch -M main
   git remote add origin https://github.com/USERNAME/NAMA-REPO.git
   git push -u origin main
   ```
   *(Atau unggah seluruh file & folder proyek—termasuk folder `.github` dan `public`—melalui menu Upload files di GitHub.)*

3. **Aktifkan GitHub Pages**
   - Buka repositori Anda di GitHub -> klik tab **Settings**.
   - Di menu sebelah kiri, pilih **Pages**.
   - Pada bagian **Build and deployment -> Source**, ubah dari *Deploy from a branch* menjadi **GitHub Actions**.

4. **Selesai**
   - Workflow `Deploy to GitHub Pages` akan otomatis berjalan setiap kali ada `push` ke branch `main` (bisa dipantau di tab **Actions**).
   - Setelah berstatus hijau/selesai, tautan website live Anda akan muncul di halaman **Settings -> Pages** dan siap dibagikan.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Untuk membuat build produksi ke folder `dist/`:
```bash
npm run build
```
