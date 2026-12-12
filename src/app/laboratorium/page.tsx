'use client';

import { useState } from 'react';
import GeometryCanvas3D from '@/components/geometry/GeometryCanvas3D';

const SHAPES = [
  { id: 'kubus', name: 'Kubus' },
  { id: 'balok', name: 'Balok' },
  { id: 'prisma', name: 'Prisma Segitiga' },
  { id: 'limas', name: 'Limas Segiempat' },
  { id: 'tabung', name: 'Tabung' },
  { id: 'kerucut', name: 'Kerucut' },
  { id: 'bola', name: 'Bola' },
];

export default function LaboratoriumPage() {
  const [shapeId, setShapeId] = useState('kubus');
  const [color, setColor] = useState('#315BD5');
  const [wireframe, setWireframe] = useState(false);

  return (
    <main className="max-w-5xl mx-auto px-4 py-8 space-y-5">
      <h1 className="text-2xl font-extrabold">Laboratorium 3D</h1>
      <div className="flex flex-wrap gap-3 items-center">
        <select value={shapeId} onChange={(e) => setShapeId(e.target.value)} className="px-3 py-2 rounded-xl border bg-white font-bold text-sm">
          {SHAPES.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
        {['#315BD5', '#8B83F5', '#32B8A0', '#F2B544', '#DC6262'].map((c) => (
          <button key={c} onClick={() => setColor(c)} className="w-7 h-7 rounded-full border-2 border-white shadow" style={{ background: c }} />
        ))}
        <label className="flex items-center gap-2 text-sm font-semibold">
          <input type="checkbox" checked={wireframe} onChange={(e) => setWireframe(e.target.checked)} />
          Wireframe
        </label>
      </div>
      <GeometryCanvas3D shapeId={shapeId} color={color} wireframe={wireframe} />
    </main>
  );
}
