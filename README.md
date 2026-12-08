# Portofolio macOS (Next.js + Tailwind + Framer Motion)

## Jalankan lokal
```
npm install
npm run dev     # http://localhost:3000
```

## Ganti aset
Semua gambar ada di `public/assets/`.
- Mockup proyek: simpan sebagai `fly-attack-mockups.png` dan `gojek-watch-mockups.png` di folder itu. Placeholder otomatis hilang.
- Foto profil (`A_Photo.png`), apel (`A_Apple.png`), dll. dari Assets.zip, ganti isi file dengan nama yang sama.
- Teks proyek ada di `app/page.tsx`; posisi folder desktop di `components/Hero.tsx`.

## Deploy ke Vercel
1. Upload folder ini ke repositori GitHub (jangan sertakan `node_modules` dan `.next`).
2. Di vercel.com pilih Add New > Project, import repositori, klik Deploy (Next.js terdeteksi otomatis).
