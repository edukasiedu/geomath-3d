export interface GeometryMaterial {
  id: string;
  category: 'bangun_datar' | 'bangun_ruang';
  name: string;
  color: string;
  shortDesc: string;
  definition: string;
  properties: string[];
  formulas: { label: string; expr: string }[];
  example: { q: string; a: string };
  calcInputs: { key: string; label: string; unit: string; defaultVal: number }[];
}

export const GEOMETRY_MATERIALS: GeometryMaterial[] = [
  {
    id: 'persegi', category: 'bangun_datar', name: 'Persegi', color: '#315BD5',
    shortDesc: 'Empat sisi sama panjang dan empat sudut siku-siku.',
    definition: 'Persegi merupakan bangun datar yang memiliki empat sisi sama panjang dan empat sudut siku-siku (90°).',
    properties: ['4 sisi sama panjang', '4 titik sudut siku-siku', '2 diagonal sama panjang tegak lurus'],
    formulas: [{ label: 'Luas', expr: 'L = s × s' }, { label: 'Keliling', expr: 'K = 4 × s' }],
    example: { q: 'Ubin persegi bersisi 8 cm. Hitung luasnya!', a: 'L = 8 × 8 = 64 cm²' },
    calcInputs: [{ key: 's', label: 'Sisi (s)', unit: 'cm', defaultVal: 6 }]
  },
  {
    id: 'persegi_panjang', category: 'bangun_datar', name: 'Persegi Panjang', color: '#8B83F5',
    shortDesc: 'Sisi berhadapan sama panjang dan sejajar.',
    definition: 'Persegi panjang adalah segiempat dengan dua pasang sisi sejajar sama panjang dan empat sudut siku-siku.',
    properties: ['4 sisi (berhadapan sama panjang)', '4 sudut siku-siku', '2 diagonal sama panjang'],
    formulas: [{ label: 'Luas', expr: 'L = p × l' }, { label: 'Keliling', expr: 'K = 2 × (p + l)' }],
    example: { q: 'Buku panjang 20 cm, lebar 15 cm. Berapa luasnya?', a: 'L = 20 × 15 = 300 cm²' },
    calcInputs: [{ key: 'p', label: 'Panjang (p)', unit: 'cm', defaultVal: 10 }, { key: 'l', label: 'Lebar (l)', unit: 'cm', defaultVal: 6 }]
  },
  {
    id: 'segitiga', category: 'bangun_datar', name: 'Segitiga', color: '#32B8A0',
    shortDesc: 'Tiga sisi dengan jumlah sudut dalam 180 derajat.',
    definition: 'Segitiga adalah bangun datar yang dibatasi tiga sisi dan memiliki tiga titik sudut.',
    properties: ['3 sisi', '3 titik sudut', 'Jumlah sudut dalam 180°'],
    formulas: [{ label: 'Luas', expr: 'L = 1/2 × a × t' }, { label: 'Keliling', expr: 'K = a + b + c' }],
    example: { q: 'Segitiga alas 10 cm, tinggi 8 cm. Hitung luasnya!', a: 'L = 1/2 × 10 × 8 = 40 cm²' },
    calcInputs: [
      { key: 'a', label: 'Alas (a)', unit: 'cm', defaultVal: 8 },
      { key: 't', label: 'Tinggi (t)', unit: 'cm', defaultVal: 6 },
      { key: 'b', label: 'Sisi b', unit: 'cm', defaultVal: 7 },
      { key: 'c', label: 'Sisi c', unit: 'cm', defaultVal: 7 }
    ]
  },
  {
    id: 'lingkaran', category: 'bangun_datar', name: 'Lingkaran', color: '#22A06B',
    shortDesc: 'Bangun melengkung dengan titik pusat dan jari-jari.',
    definition: 'Lingkaran adalah himpunan titik pada bidang datar yang berjarak sama dari titik pusat.',
    properties: ['1 titik pusat', 'Memiliki jari-jari (r) dan diameter (d)'],
    formulas: [{ label: 'Luas', expr: 'L = π × r²' }, { label: 'Keliling', expr: 'K = 2 × π × r' }],
    example: { q: 'Lingkaran r = 7 cm (π = 22/7). Hitung luasnya!', a: 'L = (22/7) × 7² = 154 cm²' },
    calcInputs: [{ key: 'r', label: 'Jari-jari (r)', unit: 'cm', defaultVal: 7 }]
  },
  {
    id: 'kubus', category: 'bangun_ruang', name: 'Kubus', color: '#315BD5',
    shortDesc: '6 sisi persegi kongruen, 12 rusuk, dan 8 titik sudut.',
    definition: 'Kubus adalah bangun ruang tiga dimensi yang dibatasi oleh enam sisi berbentuk persegi sama besar.',
    properties: ['6 sisi berbentuk persegi', '12 rusuk sama panjang', '8 titik sudut'],
    formulas: [{ label: 'Volume', expr: 'V = s³' }, { label: 'Luas Permukaan', expr: 'LP = 6 × s²' }],
    example: { q: 'Kubus rusuk 5 cm. Hitung volume & LP!', a: 'V = 125 cm³, LP = 150 cm²' },
    calcInputs: [{ key: 's', label: 'Rusuk (s)', unit: 'cm', defaultVal: 5 }]
  },
  {
    id: 'balok', category: 'bangun_ruang', name: 'Balok', color: '#8B83F5',
    shortDesc: '3 pasang sisi berhadapan sama bentuk dan ukuran.',
    definition: 'Balok adalah bangun ruang tiga dimensi dengan enam sisi berbentuk persegi panjang/persegi.',
    properties: ['6 sisi', '12 rusuk', '8 titik sudut'],
    formulas: [{ label: 'Volume', expr: 'V = p × l × t' }, { label: 'Luas Permukaan', expr: 'LP = 2 × (pl + pt + lt)' }],
    example: { q: 'Balok p=10, l=5, t=4 cm. Hitung volumenya!', a: 'V = 200 cm³' },
    calcInputs: [
      { key: 'p', label: 'Panjang (p)', unit: 'cm', defaultVal: 8 },
      { key: 'l', label: 'Lebar (l)', unit: 'cm', defaultVal: 5 },
      { key: 't', label: 'Tinggi (t)', unit: 'cm', defaultVal: 4 }
    ]
  },
  {
    id: 'prisma', category: 'bangun_ruang', name: 'Prisma Segitiga', color: '#32B8A0',
    shortDesc: 'Dua alas kongruen sejajar dan sisi tegak persegi panjang.',
    definition: 'Prisma adalah bangun ruang yang dibatasi dua alas kongruen sejajar serta sisi tegak.',
    properties: ['2 alas kongruen sejajar', '3 sisi tegak', '9 rusuk & 6 titik sudut'],
    formulas: [{ label: 'Volume', expr: 'V = Luas Alas × t' }, { label: 'Luas Permukaan', expr: 'LP = 2×La + Ka×t' }],
    example: { q: 'Prisma La=24 cm², Ka=24 cm, t=10 cm. Hitung V!', a: 'V = 240 cm³' },
    calcInputs: [
      { key: 'la', label: 'Luas Alas', unit: 'cm²', defaultVal: 24 },
      { key: 'ka', label: 'Keliling Alas', unit: 'cm', defaultVal: 24 },
      { key: 't', label: 'Tinggi (t)', unit: 'cm', defaultVal: 10 }
    ]
  },
  {
    id: 'limas', category: 'bangun_ruang', name: 'Limas Segiempat', color: '#F2B544',
    shortDesc: 'Satu alas dengan sisi tegak segitiga menuju titik puncak.',
    definition: 'Limas adalah bangun ruang yang memiliki satu alas dan sisi tegak berbentuk segitiga bertemu di titik puncak.',
    properties: ['1 alas segiempat', '4 sisi tegak segitiga', '1 titik puncak'],
    formulas: [{ label: 'Volume', expr: 'V = 1/3 × Luas Alas × t' }, { label: 'Luas Permukaan', expr: 'LP = La + Jumlah Luas Sisi Tegak' }],
    example: { q: 'Limas La=36 cm², t=10 cm. Hitung volumenya!', a: 'V = 120 cm³' },
    calcInputs: [
      { key: 'la', label: 'Luas Alas', unit: 'cm²', defaultVal: 36 },
      { key: 't', label: 'Tinggi (t)', unit: 'cm', defaultVal: 9 },
      { key: 'lst', label: 'Luas Sisi Tegak', unit: 'cm²', defaultVal: 80 }
    ]
  },
  {
    id: 'tabung', category: 'bangun_ruang', name: 'Tabung', color: '#22A06B',
    shortDesc: 'Dua alas lingkaran dan satu selimut lengkung.',
    definition: 'Tabung adalah bangun ruang yang dibentuk dua lingkaran sejajar dan satu selimut lengkung.',
    properties: ['2 alas lingkaran', '1 selimut lengkung', '2 rusuk lengkung'],
    formulas: [{ label: 'Volume', expr: 'V = π × r² × t' }, { label: 'Luas Permukaan', expr: 'LP = 2 × π × r × (r + t)' }],
    example: { q: 'Tabung r=7 cm, t=10 cm. Hitung volumenya!', a: 'V = 1.540 cm³' },
    calcInputs: [{ key: 'r', label: 'Jari-jari (r)', unit: 'cm', defaultVal: 7 }, { key: 't', label: 'Tinggi (t)', unit: 'cm', defaultVal: 10 }]
  },
  {
    id: 'kerucut', category: 'bangun_ruang', name: 'Kerucut', color: '#DC6262',
    shortDesc: 'Satu alas lingkaran, selimut lengkung, dan satu titik puncak.',
    definition: 'Kerucut adalah bangun ruang beralas lingkaran yang meruncing ke satu titik puncak.',
    properties: ['1 alas lingkaran', '1 titik puncak', 'Memiliki garis pelukis (g)'],
    formulas: [{ label: 'Volume', expr: 'V = 1/3 × π × r² × t' }, { label: 'Luas Permukaan', expr: 'LP = π × r × (r + g)' }],
    example: { q: 'Kerucut r=7, t=24, g=25 cm. Hitung LP!', a: 'LP = 704 cm²' },
    calcInputs: [
      { key: 'r', label: 'Jari-jari (r)', unit: 'cm', defaultVal: 6 },
      { key: 't', label: 'Tinggi (t)', unit: 'cm', defaultVal: 8 },
      { key: 'g', label: 'Garis Pelukis (g)', unit: 'cm', defaultVal: 10 }
    ]
  },
  {
    id: 'bola', category: 'bangun_ruang', name: 'Bola', color: '#315BD5',
    shortDesc: 'Satu permukaan lengkung simetris tanpa rusuk atau sudut.',
    definition: 'Bola adalah bangun ruang tiga dimensi yang dibentuk oleh titik-titik berjarak sama dari pusatnya.',
    properties: ['1 permukaan lengkung', 'Tidak memiliki rusuk', 'Tidak memiliki titik sudut'],
    formulas: [{ label: 'Volume', expr: 'V = 4/3 × π × r³' }, { label: 'Luas Permukaan', expr: 'LP = 4 × π × r²' }],
    example: { q: 'Bola r=7 cm (π=22/7). Hitung LP!', a: 'LP = 616 cm²' },
    calcInputs: [{ key: 'r', label: 'Jari-jari (r)', unit: 'cm', defaultVal: 7 }]
  }
];
