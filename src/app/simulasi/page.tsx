'use client';

import { useState } from 'react';
import GeometryCanvas3D from '@/components/geometry/GeometryCanvas3D';
import { calculateGeometry } from '@/lib/formulas/geometry';

export default function SimulasiPage() {
  const [p, setP] = useState(8);
  const [l, setL] = useState(5);
  const [t, setT] = useState(4);
  const calc = calculateGeometry('balok', { p, l, t });

  return (
    <main className="max-w-5xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white p-6 rounded-2xl border space-y-4">
        <h1 className="text-xl font-extrabold">Simulasi Kalkulator Balok</h1>
        <div className="grid grid-cols-3 gap-3 text-sm">
          <label>Panjang (cm)<input type="number" value={p} onChange={(e) => setP(Number(e.target.value))} className="w-full mt-1 p-2 border rounded-lg" /></label>
          <label>Lebar (cm)<input type="number" value={l} onChange={(e) => setL(Number(e.target.value))} className="w-full mt-1 p-2 border rounded-lg" /></label>
          <label>Tinggi (cm)<input type="number" value={t} onChange={(e) => setT(Number(e.target.value))} className="w-full mt-1 p-2 border rounded-lg" /></label>
        </div>
        {calc.error ? (
          <p className="text-sm text-[#DC6262] font-bold">{calc.error}</p>
        ) : (
          <div className="space-y-2 bg-[#F5F7FC] p-4 rounded-xl text-sm">
            {calc.results.map((r) => <p key={r.label} className="font-bold">{r.label}: {r.value}</p>)}
            <hr />
            {calc.steps.map((s) => <p key={s} className="text-xs text-slate-600">{s}</p>)}
          </div>
        )}
      </div>
      <GeometryCanvas3D shapeId="balok" color="#8B83F5" dimensions={{ p, l, t }} />
    </main>
  );
}
