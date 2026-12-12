import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'GeoMath 3D — Explore Geometry in Three Dimensions',
  description: 'Media pembelajaran matematika interaktif Bangun Datar dan Bangun Ruang berbasis 3D.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="bg-[#F5F7FC] text-[#202B45] antialiased min-h-screen">{children}</body>
    </html>
  );
}
