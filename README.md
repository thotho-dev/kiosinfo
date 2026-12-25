# Portal Berita Kios Info (Next.js)

Contoh portal berita Kios Info berbasis Next.js App Router, dirancang hemat
resource untuk shared hosting kecil (disk 1 GB, RAM 512 MB, tanpa database).

## Menjalankan lokal

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build produksi (semua halaman statis/SSG)
npm start       # jalankan hasil build
```

## Deploy ke Hostinger

1. Push folder ini ke repository Git (branch `main`).
2. Di hPanel, buat/atur Web App dengan preset **Next.js**, Node.js **22.x**.
3. Build command: `npm run build`, start command: `npm start`.
4. Deploy. Semua halaman artikel & kategori ter-generate statis saat build,
   jadi runtime sangat ringan.

Catatan hemat spek:
- Artikel disimpan di `lib/articles.js` (tanpa database). Tambah artikel =
  tambah objek di file itu, lalu deploy ulang.
- Visual artikel memakai gradasi CSS, bukan file gambar, untuk menghemat
  disk dan bandwidth. Ganti dengan URL gambar eksternal bila perlu.
- `images.unoptimized: true` di `next.config.mjs` agar server tidak
  membebani CPU untuk optimasi gambar.
- Ganti `BASE` di `app/sitemap.js` dengan domain final.
