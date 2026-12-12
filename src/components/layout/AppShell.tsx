'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home, BookOpen, Box, Calculator, CheckSquare,
  Trophy, BarChart2, User, GraduationCap
} from 'lucide-react';

const NAV_ITEMS = [
  { href: '/', label: 'Beranda', icon: Home },
  { href: '/materi', label: 'Materi', icon: BookOpen },
  { href: '/laboratorium', label: 'Lab 3D', icon: Box },
  { href: '/simulasi', label: 'Simulasi', icon: Calculator },
  { href: '/latihan', label: 'Latihan', icon: CheckSquare },
  { href: '/kuis', label: 'Kuis', icon: Trophy },
  { href: '/hasil-belajar', label: 'Hasil Belajar', icon: BarChart2 },
  { href: '/guru', label: 'Dashboard Guru', icon: GraduationCap },
  { href: '/profil', label: 'Profil', icon: User },
];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || '/';

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#F5F7FC] text-[#202B45]">
      {/* Sidebar Desktop */}
      <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 bg-white border-r border-slate-200 z-30">
        <div className="p-5 flex items-center gap-3 border-b border-slate-100">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#315BD5] to-[#8B83F5] flex items-center justify-center text-white shadow">
            <Box className="w-5 h-5" />
          </div>
          <div>
            <p className="font-extrabold text-base leading-none">GeoMath 3D</p>
            <p className="text-[11px] text-slate-500 mt-1">Explore Geometry in 3D</p>
          </div>
        </div>
        <nav className="flex-1 p-3.5 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition ${
                  active
                    ? 'bg-gradient-to-r from-[#315BD5] to-[#8B83F5] text-white shadow-md'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-[#202B45]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Mobile Header */}
      <header className="md:hidden sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#315BD5] to-[#8B83F5] flex items-center justify-center text-white">
            <Box className="w-4 h-4" />
          </div>
          <span className="font-extrabold text-base">GeoMath 3D</span>
        </div>
        <Link href="/guru" className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#F5F7FC] text-[#315BD5] border border-slate-200">
          Mode Guru
        </Link>
      </header>

      {/* Main Content */}
      <main className="flex-1 md:pl-64 pb-24 md:pb-10 min-w-0">
        {children}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-slate-200 px-2 py-1.5 flex items-center justify-around">
        {NAV_ITEMS.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center py-1 px-2 rounded-lg text-[10px] font-semibold ${
                active ? 'text-[#315BD5]' : 'text-slate-500'
              }`}
            >
              <Icon className="w-5 h-5 mb-0.5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
