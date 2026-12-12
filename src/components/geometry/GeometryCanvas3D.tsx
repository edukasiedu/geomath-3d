'use client';

import dynamic from 'next/dynamic';
import type { ComponentProps } from 'react';
import type GeometryCanvas3DInnerType from './GeometryCanvas3DInner';

const GeometryCanvas3DInner = dynamic(() => import('./GeometryCanvas3DInner'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-80 sm:h-96 rounded-2xl bg-[#F5F7FC] border border-slate-200 flex items-center justify-center text-sm font-semibold text-slate-400">
      Memuat visualisasi 3D...
    </div>
  ),
});

export default function GeometryCanvas3D(props: ComponentProps<typeof GeometryCanvas3DInnerType>) {
  return <GeometryCanvas3DInner {...props} />;
}
