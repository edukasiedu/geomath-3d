import type { CalculationResult } from '@/types/database';

const round2 = (n: number) => Number(n.toFixed(2));

export function calculateGeometry(shapeId: string, vals: Record<string, number>): CalculationResult {
  for (const [k, v] of Object.entries(vals)) {
    if (typeof v !== 'number' || Number.isNaN(v) || v <= 0) {
      return { results: [], steps: [], error: `Nilai "${k}" harus berupa angka positif lebih dari 0.` };
    }
  }

  const PI = Math.PI;
  switch (shapeId) {
    case 'persegi': {
      const s = vals.s;
      const L = round2(s * s);
      const K = round2(4 * s);
      return {
        results: [{ label: 'Luas', value: `${L} cm²` }, { label: 'Keliling', value: `${K} cm` }],
        steps: [`L = s × s = ${s} × ${s} = ${L} cm²`, `K = 4 × s = 4 × ${s} = ${K} cm`],
      };
    }
    case 'persegi_panjang': {
      const { p, l } = vals;
      const L = round2(p * l);
      const K = round2(2 * (p + l));
      return {
        results: [{ label: 'Luas', value: `${L} cm²` }, { label: 'Keliling', value: `${K} cm` }],
        steps: [`L = p × l = ${p} × ${l} = ${L} cm²`, `K = 2 × (${p} + ${l}) = ${K} cm`],
      };
    }
    case 'segitiga': {
      const { a, t, b, c } = vals;
      if (a + b <= c || a + c <= b || b + c <= a) {
        return { results: [], steps: [], error: 'Ketidaksamaan segitiga tidak terpenuhi.' };
      }
      const L = round2(0.5 * a * t);
      const K = round2(a + b + c);
      return {
        results: [{ label: 'Luas', value: `${L} cm²` }, { label: 'Keliling', value: `${K} cm` }],
        steps: [`L = 1/2 × ${a} × ${t} = ${L} cm²`, `K = ${a} + ${b} + ${c} = ${K} cm`],
      };
    }
    case 'lingkaran': {
      const { r } = vals;
      const L = round2(PI * r * r);
      const K = round2(2 * PI * r);
      return {
        results: [{ label: 'Luas', value: `${L} cm²` }, { label: 'Keliling', value: `${K} cm` }],
        steps: [`L = π × ${r}² = ${L} cm²`, `K = 2 × π × ${r} = ${K} cm`],
      };
    }
    case 'kubus': {
      const { s } = vals;
      const V = round2(s ** 3);
      const LP = round2(6 * s * s);
      return {
        results: [{ label: 'Volume', value: `${V} cm³` }, { label: 'Luas Permukaan', value: `${LP} cm²` }],
        steps: [`V = s³ = ${s}³ = ${V} cm³`, `LP = 6 × ${s}² = ${LP} cm²`],
      };
    }
    case 'balok': {
      const { p, l, t } = vals;
      const V = round2(p * l * t);
      const LP = round2(2 * (p * l + p * t + l * t));
      return {
        results: [{ label: 'Volume', value: `${V} cm³` }, { label: 'Luas Permukaan', value: `${LP} cm²` }],
        steps: [`V = ${p} × ${l} × ${t} = ${V} cm³`, `LP = 2 × (${p*l} + ${p*t} + ${l*t}) = ${LP} cm²`],
      };
    }
    case 'prisma': {
      const { la, ka, t } = vals;
      const V = round2(la * t);
      const LP = round2(2 * la + ka * t);
      return {
        results: [{ label: 'Volume', value: `${V} cm³` }, { label: 'Luas Permukaan', value: `${LP} cm²` }],
        steps: [`V = ${la} × ${t} = ${V} cm³`, `LP = 2(${la}) + (${ka} × ${t}) = ${LP} cm²`],
      };
    }
    case 'limas': {
      const { la, t, lst } = vals;
      const V = round2((1 / 3) * la * t);
      const LP = round2(la + lst);
      return {
        results: [{ label: 'Volume', value: `${V} cm³` }, { label: 'Luas Permukaan', value: `${LP} cm²` }],
        steps: [`V = 1/3 × ${la} × ${t} = ${V} cm³`, `LP = ${la} + ${lst} = ${LP} cm²`],
      };
    }
    case 'tabung': {
      const { r, t } = vals;
      const V = round2(PI * r * r * t);
      const LP = round2(2 * PI * r * (r + t));
      return {
        results: [{ label: 'Volume', value: `${V} cm³` }, { label: 'Luas Permukaan', value: `${LP} cm²` }],
        steps: [`V = π × ${r}² × ${t} = ${V} cm³`, `LP = 2 × π × ${r} × (${r} + ${t}) = ${LP} cm²`],
      };
    }
    case 'kerucut': {
      const { r, t, g } = vals;
      if (g <= r || g <= t) {
        return { results: [], steps: [], error: 'Garis pelukis (g) harus lebih besar dari r dan t.' };
      }
      const V = round2((1 / 3) * PI * r * r * t);
      const LP = round2(PI * r * (r + g));
      return {
        results: [{ label: 'Volume', value: `${V} cm³` }, { label: 'Luas Permukaan', value: `${LP} cm²` }],
        steps: [`V = 1/3 × π × ${r}² × ${t} = ${V} cm³`, `LP = π × ${r} × (${r} + ${g}) = ${LP} cm²`],
      };
    }
    case 'bola': {
      const { r } = vals;
      const V = round2((4 / 3) * PI * r ** 3);
      const LP = round2(4 * PI * r * r);
      return {
        results: [{ label: 'Volume', value: `${V} cm³` }, { label: 'Luas Permukaan', value: `${LP} cm²` }],
        steps: [`V = 4/3 × π × ${r}³ = ${V} cm³`, `LP = 4 × π × ${r}² = ${LP} cm²`],
      };
    }
    default:
      return { results: [], steps: [], error: 'Bangun belum terdaftar.' };
  }
}
