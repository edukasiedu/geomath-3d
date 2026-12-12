export default function GuruPage() {
  const students = [
    { name: 'Aulia Rahman', level: 'SMP', avg: 92, focus: 'Kerucut' },
    { name: 'Bima Pratama', level: 'SMP', avg: 78, focus: 'Limas Segiempat' },
    { name: 'Citra Dewi', level: 'SD', avg: 85, focus: 'Trapesium' },
  ];
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-5">
      <h1 className="text-2xl font-extrabold">Dashboard Guru</h1>
      <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b text-slate-400 text-xs uppercase">
              <th className="py-2 pr-4">Nama Siswa</th>
              <th className="py-2 pr-4">Jenjang</th>
              <th className="py-2 pr-4">Rata-rata</th>
              <th className="py-2">Perlu Ditingkatkan</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {students.map((s) => (
              <tr key={s.name}>
                <td className="py-3 pr-4 font-bold">{s.name}</td>
                <td className="py-3 pr-4 text-slate-500">{s.level}</td>
                <td className="py-3 pr-4 font-extrabold text-[#22A06B]">{s.avg}</td>
                <td className="py-3 text-xs font-semibold text-[#DC6262]">{s.focus}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
