'use client';

import { useState } from 'react';

const QUIZ = [
  { id: 1, q: 'Jumlah rusuk pada kubus adalah...', opts: ['6', '8', '12', '16'], ans: '12' },
  { id: 2, q: 'Luas segitiga alas 10 cm dan tinggi 8 cm adalah...', opts: ['18 cm²', '40 cm²', '80 cm²', '160 cm²'], ans: '40 cm²' },
  { id: 3, q: 'Bangun ruang yang tidak memiliki titik sudut adalah...', opts: ['Kubus', 'Limas', 'Bola', 'Prisma'], ans: 'Bola' },
];

export default function KuisPage() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const correct = QUIZ.filter((q) => answers[q.id] === q.ans).length;
  const score = Math.round((correct / QUIZ.length) * 100);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-5">
      <h1 className="text-2xl font-extrabold">Kuis Interaktif</h1>
      {submitted ? (
        <div className="bg-white rounded-2xl p-8 text-center border border-slate-100 shadow-sm space-y-3">
          <p className="text-xs font-bold uppercase text-slate-400">Nilai Akhir</p>
          <p className="text-5xl font-extrabold text-[#315BD5]">{score}</p>
          <p className="text-sm text-slate-600">Benar {correct} dari {QUIZ.length} soal</p>
          <button onClick={() => { setAnswers({}); setSubmitted(false); }} className="px-5 py-2.5 rounded-xl bg-[#315BD5] text-white text-xs font-bold">
            Ulangi Kuis
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {QUIZ.map((q, i) => (
            <div key={q.id} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm space-y-3">
              <p className="font-bold text-sm">{i + 1}. {q.q}</p>
              <div className="grid grid-cols-2 gap-2">
                {q.opts.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setAnswers({ ...answers, [q.id]: opt })}
                    className={`p-2.5 rounded-xl border-2 text-xs font-bold ${answers[q.id] === opt ? 'border-[#315BD5] bg-blue-50 text-[#315BD5]' : 'border-slate-200 bg-[#F5F7FC]'}`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <button onClick={() => setSubmitted(true)} className="w-full py-3 rounded-xl bg-[#22A06B] text-white font-bold text-sm">
            Kirim & Lihat Nilai
          </button>
        </div>
      )}
    </div>
  );
}
