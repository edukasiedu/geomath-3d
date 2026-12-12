export default function HasilBelajarPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-5">
      <h1 className="text-2xl font-extrabold">Hasil Belajar</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-xs text-slate-500 font-semibold">Nilai Terakhir</p>
          <p className="text-3xl font-extrabold text-[#315BD5] mt-1">85</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-xs text-slate-500 font-semibold">Nilai Tertinggi</p>
          <p className="text-3xl font-extrabold text-[#22A06B] mt-1">90</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-xs text-slate-500 font-semibold">Status Koneksi</p>
          <p className="text-sm font-bold text-[#32B8A0] mt-2">Siap disinkronkan dengan Supabase</p>
        </div>
      </div>
    </div>
  );
}
