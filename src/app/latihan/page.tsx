'use client';

import { useState } from 'react';

const QUESTIONS = [
  { id: 1, diff: 'mudah', q: 'Bangun datar yang memiliki 4 sisi sama panjang dan 4 sudut siku-siku adalah?', opts: ['Persegi', 'Segitiga', 'Lingkaran', 'Trapesium'], ans: 'Persegi', exp: 'Persegi memiliki 4 sisi sama panjang dan 4 sudut 90°.' },
  { id: 2, diff: 'sedang', q: 'Sebuah kubus memiliki panjang rusuk 4 cm. Berapakah volumenya?', opts: ['16 cm³', '32 cm³', '64 cm³', '96 cm³'], ans: '64 cm³', exp: 'V = s³ = 4 × 4 × 4 = 64 cm³.' },
  { id: 3, diff: 'sulit', q: 'Balok bervolume 240 cm³ dengan panjang 10 cm dan lebar 6 cm. Berapa tingginya?', opts: ['3 cm', '4 cm', '5 cm', '6 cm'], ans: '4 cm', exp: 't = 240 / (10 × 6) = 4 cm.' },
];

export default function LatihanPage() {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState('');
  const [checked, setChecked] = useState(false);

  const q = QUESTIONS[idx % QUESTIONS.length];
  const isCorrect = selected === q.ans;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-4">
      <h1 className="text-2xl font-extrabold">Latihan Soal</h1>
      <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm space-y-4">
        <span className="px-2.5 py-1 rounded-full bg-indigo-50 text-[#8B83F5] text-xs font-bold capitalize">
          Tingkat: {q.diff}
        </span>
        <h2 className="text-base font-bold">{q.q}</h2>
        <div className="space-y-2">
          {q.opts.map((opt) => (
            <button
              key={opt}
              disabled={checked}
              onClick={() => setSelected(opt)}
              className={`w-full text-left px-4 py-3 rounded-xl border-2 text-sm font-semibold ${
                checked && opt === q.ans
                  ? 'border-[#22A06B] bg-emerald-50 text-[#22A06B]'
                  : selected === opt
                  ? 'border-[#315BD5] bg-blue-50 text-[#315BD5]'
                  : 'border-slate-200 bg-[#F5F7FC]'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
        {!checked ? (
          <button onClick={() => selected && setChecked(true)} className="px-5 py-2.5 rounded-xl bg-[#315BD5] text-white text-sm font-bold">
            Periksa Jawaban
          </button>
        ) : (
          <div className="space-y-3">
            <p className={`text-sm font-bold ${isCorrect ? 'text-[#22A06B]' : 'text-[#DC6262]'}`}>
              {isCorrect ? 'Benar!' : `Kurang tepat. Jawaban benar: ${q.ans}`} — {q.exp}
            </p>
            <button
              onClick={() => { setIdx(idx + 1); setSelected(''); setChecked(false); }}
              className="px-5 py-2.5 rounded-xl bg-[#32B8A0] text-white text-sm font-bold"
            >
              Soal Berikutnya →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
