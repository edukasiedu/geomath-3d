-- Seed Data Awal GeoMath 3D
INSERT INTO public.categories (id, name, description) VALUES
  ('11111111-1111-1111-1111-111111111101', 'Bangun Datar', 'Bentuk geometri dua dimensi yang mempunyai panjang dan lebar.'),
  ('11111111-1111-1111-1111-111111111102', 'Bangun Ruang', 'Bentuk geometri tiga dimensi yang memiliki panjang, lebar, tinggi, serta volume.')
ON CONFLICT (name) DO NOTHING;

INSERT INTO public.materials (id, category_id, title, slug, description, properties, formulas, examples, difficulty) VALUES
  (
    '22222222-2222-2222-2222-222222222201',
    '11111111-1111-1111-1111-111111111101',
    'Persegi',
    'persegi',
    'Persegi merupakan bangun datar yang memiliki empat sisi sama panjang dan empat sudut siku-siku.',
    '["Memiliki 4 sisi sama panjang", "Memiliki 4 titik sudut", "Memiliki 4 sudut siku-siku", "Diagonal berpotongan tegak lurus"]'::jsonb,
    '[{"label": "Luas", "expr": "L = s × s"}, {"label": "Keliling", "expr": "K = 4 × s"}]'::jsonb,
    '{"q": "Sisi persegi 8 cm, hitung luasnya!", "a": "L = 8 × 8 = 64 cm²"}'::jsonb,
    'mudah'
  ),
  (
    '22222222-2222-2222-2222-222222222202',
    '11111111-1111-1111-1111-111111111102',
    'Kubus',
    'kubus',
    'Kubus adalah bangun ruang tiga dimensi yang dibatasi oleh enam sisi berbentuk persegi kongruen.',
    '["Memiliki 6 sisi berbentuk persegi", "Memiliki 12 rusuk sama panjang", "Memiliki 8 titik sudut"]'::jsonb,
    '[{"label": "Volume", "expr": "V = s³"}, {"label": "Luas Permukaan", "expr": "LP = 6 × s²"}]'::jsonb,
    '{"q": "Rusuk kubus 5 cm, hitung volume dan luas permukaannya!", "a": "V = 125 cm³, LP = 150 cm²"}'::jsonb,
    'mudah'
  ),
  (
    '22222222-2222-2222-2222-222222222203',
    '11111111-1111-1111-1111-111111111102',
    'Balok',
    'balok',
    'Balok adalah bangun ruang dengan enam sisi yang sisi berhadapannya sama bentuk dan ukuran.',
    '["Memiliki 6 sisi", "Memiliki 12 rusuk", "Memiliki 8 titik sudut"]'::jsonb,
    '[{"label": "Volume", "expr": "V = p × l × t"}, {"label": "Luas Permukaan", "expr": "LP = 2 × (pl + pt + lt)"}]'::jsonb,
    '{"q": "Balok p=10, l=5, t=4 cm. Hitung volumenya!", "a": "V = 200 cm³"}'::jsonb,
    'sedang'
  )
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.questions (material_id, question_text, question_type, options, correct_answer, explanation, difficulty) VALUES
  (
    '22222222-2222-2222-2222-222222222201',
    'Bangun datar yang memiliki empat sisi sama panjang dan empat sudut siku-siku adalah?',
    'pg',
    '["Persegi", "Segitiga", "Lingkaran", "Trapesium"]'::jsonb,
    '"Persegi"'::jsonb,
    'Persegi memiliki 4 sisi sama panjang dan 4 sudut siku-siku 90 derajat.',
    'mudah'
  ),
  (
    '22222222-2222-2222-2222-222222222202',
    'Sebuah kubus memiliki panjang rusuk 4 cm. Berapakah volumenya?',
    'pg',
    '["16 cm³", "32 cm³", "64 cm³", "96 cm³"]'::jsonb,
    '"64 cm³"'::jsonb,
    'Volume kubus = s³ = 4 × 4 × 4 = 64 cm³.',
    'sedang'
  ),
  (
    '22222222-2222-2222-2222-222222222203',
    'Sebuah balok mempunyai volume 240 cm³. Panjangnya 10 cm dan lebarnya 6 cm. Berapakah tingginya?',
    'isian',
    '[]'::jsonb,
    '"4"'::jsonb,
    't = V / (p × l) = 240 / (10 × 6) = 4 cm.',
    'sulit'
  );
