'use client';

import { useState } from 'react';
import GeometryCanvas3D from '@/components/geometry/GeometryCanvas3D';
import { GEOMETRY_MATERIALS } from '@/data/materials/geometryMaterials';
import { calculateGeometry } from '@/lib/formulas/geometry';

export default function SimulasiPage() {
  const [shapeId, setShapeId] = useState('balok');
  const mat = GEOMETRY_MATERIALS.find((m) => m.id === shapeId) || GEOMETRY_MATERIALS[5];
  const [vals, setVals] = useState<Record<string, number>>({ p: 8, l: 5, t: 4 });

  const handleSelectShape = (newId: string) => {
    setShapeId(newId);
    const m = GEOMETRY_MATERIALS.find((x) => x.id === newId);
    if (m) {
      const defaults: Record<string, number> = {};
      m.calcInputs.forEach((inp) => { defaults[inp.key] = inp.defaultVal; });
      setVals(defaults);
    }
  };

  const calc = calculateGeometry(shapeId, vals);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
        <h1 className="text-xl font-extrabold">Simulasi Perhitungan Otomatis</h1>
        <select
          value={shapeId}
          onChange={(e) => handleSelectShape(e.target.value)}
          className="w-full p-2.5 rounded-xl border border-slate-200 bg-[#F5F7FC] font-bold text-sm"
        >
          {GEOMETRY_MATERIALS.map((m) => (
            <option key={m.id} value={m.id}>{m.name}</option>
          ))}
        </select>

        <div className="grid grid-cols-2 gap-3 text-sm">
          {mat.calcInputs.map((inp) => (
            <label key={inp.key} className="block">
              <span className="text-xs font-bold text-slate-600">{inp.label} ({inp.unit})</span>
              <input
                type="number"
                step="any"
                value={vals[inp.key] ?? inp.defaultVal}
                onChange={(e) => setVals({ ...vals, [inp.key]: Number(e.target.value) })}
                className="w-full mt-1 p-2 border rounded-xl bg-white font-semibold"
              />
            </label>
          ))}
        </div>

        {calc.error ? (
          <p className="text-xs text-[#DC6262] font-bold bg-red-50 p-3 rounded-xl">{calc.error}</p>
        ) : (
          <div className="space-y-2 bg-[#F5F7FC] p-4 rounded-xl text-sm">
            {calc.results.map((r) => (
              <p key={r.label} className="font-extrabold text-[#315BD5]">{r.label}: {r.value}</p>
            ))}
            <hr className="border-slate-200" />
            {calc.steps.map((s) => (
              <p key={s} className="text-xs text-slate-700">{s}</p>
            ))}
          </div>
        )}
      </div>

      <GeometryCanvas3D shapeId={shapeId} color={mat.color} dimensions={vals} />
    </div>
  );
}
