'use client';

import { useState } from 'react';
import Link from 'next/link';
import { GEOMETRY_MATERIALS } from '@/data/materials/geometryMaterials';

export default function MateriPage() {
  const [filter, setFilter] = useState<'semua' | 'bangun_datar' | 'bangun_ruang'>('semua');
  const list = GEOMETRY_MATERIALS.filter((m) => filter === 'semua' || m.category === filter);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold">Materi Pembelajaran</h1>
          <p className="text-sm text-slate-500">Pelajari pengertian, sifat, rumus, dan contoh soal.</p>
        </div>
        <div className="inline-flex bg-white p-1 rounded-xl border border-slate-200">
          {[
            { id: 'semua', label: 'Semua' },
            { id: 'bangun_datar', label: 'Bangun Datar' },
            { id: 'bangun_ruang', label: 'Bangun Ruang' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id as 'semua' | 'bangun_datar' | 'bangun_ruang')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold ${filter === f.id ? 'bg-[#315BD5] text-white' : 'text-slate-600'}`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {list.map((m) => (
          <div key={m.id} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex flex-col justify-between space-y-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#32B8A0]">
                {m.category === 'bangun_datar' ? 'Bangun Datar' : 'Bangun Ruang'}
              </span>
              <h2 className="text-lg font-extrabold mt-0.5">{m.name}</h2>
              <p className="text-xs text-slate-500 mt-1">{m.definition}</p>
              <div className="mt-3 p-3 rounded-xl bg-[#F5F7FC] space-y-1">
                {m.formulas.map((f) => (
                  <p key={f.label} className="text-xs font-bold text-[#315BD5]">{f.label}: {f.expr}</p>
                ))}
              </div>
              <p className="text-xs text-slate-600 mt-2"><strong>Contoh:</strong> {m.example.q} → {m.example.a}</p>
            </div>
            <div className="flex gap-2 pt-2 border-t border-slate-100">
              <Link href="/laboratorium" className="flex-1 text-center py-2 rounded-xl bg-[#315BD5] text-white text-xs font-bold">
                Lihat 3D
              </Link>
              <Link href="/simulasi" className="flex-1 text-center py-2 rounded-xl bg-[#32B8A0] text-white text-xs font-bold">
                Simulasi
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
