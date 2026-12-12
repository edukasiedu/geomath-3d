import Link from 'next/link';
import GeometryCanvas3D from '@/components/geometry/GeometryCanvas3D';

export default function HomePage() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      <section className="rounded-3xl bg-gradient-to-br from-[#315BD5] to-[#8B83F5] text-white p-8 grid grid-cols-1 lg:grid-cols-2 gap-6 items-center shadow-xl">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-white/80 mb-2">Explore Geometry in Three Dimensions</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">Selamat Datang di GeoMath 3D!</h1>
          <p className="text-sm sm:text-base text-white/90 mb-6">
            Pelajari Bangun Datar dan Bangun Ruang dengan visualisasi 3D interaktif, simulasi kalkulator otomatis, dan kuis terintegrasi Supabase.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/laboratorium" className="px-5 py-2.5 rounded-xl bg-[#32B8A0] font-bold text-sm text-white">Buka Lab 3D</Link>
            <Link href="/simulasi" className="px-5 py-2.5 rounded-xl bg-white/15 font-bold text-sm text-white">Simulasi Hitung</Link>
          </div>
        </div>
        <GeometryCanvas3D shapeId="kubus" color="#32B8A0" />
      </section>
    </main>
  );
}
