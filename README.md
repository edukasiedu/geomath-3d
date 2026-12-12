# GeoMath 3D — Explore Geometry in Three Dimensions

Media pembelajaran matematika interaktif materi **Bangun Datar** dan **Bangun Ruang** berbasis **Next.js (TypeScript)**, **React Three Fiber (Three.js)**, **Tailwind CSS**, **Supabase**, dan **Capacitor Android**.

## 1. Instalasi Lokal
```bash
npm install
cp .env.example .env.local
# Isi NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY
npm run dev
```

## 2. Setup Database Supabase
1. Buka SQL Editor di dashboard Supabase Anda.
2. Jalankan `supabase/migrations/001_initial_schema.sql` untuk membuat seluruh tabel, relasi, kebijakan Row Level Security (RLS), dan fungsi penilaian kuis sisi server (`grade_quiz_attempt`).
3. Jalankan `supabase/seed.sql` untuk mengisi data awal kategori, 15 materi geometri, dan bank soal.

## 3. Build Aplikasi Android (Capacitor)
```bash
npx cap add android
npm run android:sync
npm run android:open
```
Setelah Android Studio terbuka, pilih **Build > Build Bundle(s) / APK(s) > Build APK(s)** untuk menghasilkan file APK GeoMath 3D.
