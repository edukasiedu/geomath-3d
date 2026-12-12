import Link from 'next/link';
import GeometryCanvas3D from '@/components/geometry/GeometryCanvas3D';

export default function HomePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      <section className="rounded-3xl bg-gradient-to-br from-[#315BD5] to-[#8B83F5] text-white p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-2 gap-6 items-center shadow-xl">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-white/80 mb-2">
            Explore Geometry in Three Dimensions
          </p>
          <h1 className="text-2xl sm:text-4xl font-extrabold mb-3">Selamat Datang di GeoMath 3D!</h1>
          <p className="text-sm sm:text-base text-white/90 mb-6">
            Pelajari Bangun Datar dan Bangun Ruang dengan visualisasi 3D interaktif, simulasi kalkulator otomatis, latihan soal, dan kuis interaktif.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/laboratorium" className="px-5 py-2.5 rounded-xl bg-[#32B8A0] font-bold text-sm text-white shadow">
              Buka Lab 3D
            </Link>
            <Link href="/materi" className="px-5 py-2.5 rounded-xl bg-white/15 font-bold text-sm text-white">
              Mulai Belajar Materi
            </Link>
          </div>
        </div>
        <GeometryCanvas3D shapeId="kubus" color="#32B8A0" />
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link href="/simulasi" className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition">
          <h2 className="font-extrabold text-base text-[#315BD5]">Simulasi Kalkulator 3D</h2>
          <p className="text-xs text-slate-500 mt-1">Hitung luas, keliling, volume, dan luas permukaan lengkap dengan langkah penyelesaian.</p>
        </Link>
        <Link href="/latihan" className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition">
          <h2 className="font-extrabold text-base text-[#32B8A0]">Latihan Soal Bertahap</h2>
          <p className="text-xs text-slate-500 mt-1">Pilih level Mudah, Sedang, atau Sulit lengkap dengan pembahasan.</p>
        </Link>
        <Link href="/kuis" className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition">
          <h2 className="font-extrabold text-base text-[#8B83F5]">Kuis Interaktif</h2>
          <p className="text-xs text-slate-500 mt-1">Uji pemahaman dengan penilaian otomatis skala 0–100.</p>
        </Link>
      </section>
    </div>
  );
}
