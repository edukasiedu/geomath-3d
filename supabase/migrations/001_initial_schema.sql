-- ============================================================================
-- GEOMATH 3D - SKEMA DATABASE POSTGRESQL (SUPABASE) & ROW LEVEL SECURITY
-- Mengacu pada Bab 18 & Bab 21 Dokumen Spesifikasi GeoMath 3D
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Tabel Profiles (terhubung dengan auth.users Supabase)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  role TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'teacher', 'admin')),
  education_level TEXT NOT NULL DEFAULT 'SMP' CHECK (education_level IN ('SD', 'SMP', 'SMA', 'Umum')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Tabel Categories
CREATE TABLE IF NOT EXISTS public.categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  description TEXT
);

-- 3. Tabel Materials
CREATE TABLE IF NOT EXISTS public.materials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id UUID NOT NULL REFERENCES public.categories(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL,
  properties JSONB NOT NULL DEFAULT '[]'::jsonb,
  formulas JSONB NOT NULL DEFAULT '[]'::jsonb,
  examples JSONB NOT NULL DEFAULT '{}'::jsonb,
  difficulty TEXT NOT NULL DEFAULT 'mudah' CHECK (difficulty IN ('mudah', 'sedang', 'sulit')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Tabel Questions
CREATE TABLE IF NOT EXISTS public.questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  material_id UUID NOT NULL REFERENCES public.materials(id) ON DELETE CASCADE,
  question_text TEXT NOT NULL,
  question_type TEXT NOT NULL CHECK (question_type IN ('pg', 'bs', 'isian', 'cerita')),
  options JSONB DEFAULT '[]'::jsonb,
  correct_answer JSONB NOT NULL,
  explanation TEXT NOT NULL,
  difficulty TEXT NOT NULL CHECK (difficulty IN ('mudah', 'sedang', 'sulit')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Tabel Quiz Attempts
CREATE TABLE IF NOT EXISTS public.quiz_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  score NUMERIC(5,2) NOT NULL DEFAULT 0,
  total_questions INTEGER NOT NULL,
  correct_count INTEGER NOT NULL DEFAULT 0,
  difficulty TEXT NOT NULL CHECK (difficulty IN ('mudah', 'sedang', 'sulit')),
  started_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  completed_at TIMESTAMP WITH TIME ZONE
);

-- 6. Tabel Quiz Answers
CREATE TABLE IF NOT EXISTS public.quiz_answers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  attempt_id UUID NOT NULL REFERENCES public.quiz_attempts(id) ON DELETE CASCADE,
  question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
  answer JSONB NOT NULL,
  is_correct BOOLEAN NOT NULL DEFAULT FALSE,
  points NUMERIC(6,2) NOT NULL DEFAULT 0
);

-- 7. Tabel Learning Progress
CREATE TABLE IF NOT EXISTS public.learning_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  material_id UUID NOT NULL REFERENCES public.materials(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'in_progress' CHECK (status IN ('not_started', 'in_progress', 'completed')),
  progress NUMERIC(5,2) NOT NULL DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, material_id)
);

-- 8. Tabel Achievements
CREATE TABLE IF NOT EXISTS public.achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  achievement_type TEXT NOT NULL,
  achieved_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================================
-- VIEW AMAN UNTUK SISWA (Menyembunyikan correct_answer sebelum penilaian)
-- ============================================================================
CREATE OR REPLACE VIEW public.student_questions_view AS
SELECT
  id,
  material_id,
  question_text,
  question_type,
  options,
  difficulty
FROM public.questions;

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.materials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_answers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learning_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;

-- Profiles: user hanya dapat baca/ubah profil sendiri; guru/admin dapat baca semua
CREATE POLICY "profiles_select_own_or_teacher" ON public.profiles
  FOR SELECT USING (
    auth.uid() = id OR
    EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role IN ('teacher', 'admin'))
  );

CREATE POLICY "profiles_update_own" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- Categories & Materials: dapat dibaca publik terautentikasi; dikelola guru/admin
CREATE POLICY "categories_read_all" ON public.categories FOR SELECT USING (true);
CREATE POLICY "materials_read_all" ON public.materials FOR SELECT USING (true);
CREATE POLICY "materials_manage_teacher" ON public.materials
  FOR ALL USING (
    EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role IN ('teacher', 'admin'))
  );

-- Questions: hanya guru/admin yang dapat SELECT tabel questions secara langsung (beserta correct_answer)
CREATE POLICY "questions_teacher_only" ON public.questions
  FOR ALL USING (
    EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role IN ('teacher', 'admin'))
  );

-- Quiz Attempts & Answers: siswa hanya akses miliknya; guru dapat memantau
CREATE POLICY "attempts_own_or_teacher" ON public.quiz_attempts
  FOR SELECT USING (
    auth.uid() = user_id OR
    EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role IN ('teacher', 'admin'))
  );
CREATE POLICY "attempts_insert_own" ON public.quiz_attempts
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "answers_own_or_teacher" ON public.quiz_answers
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.quiz_attempts a WHERE a.id = attempt_id AND a.user_id = auth.uid()) OR
    EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role IN ('teacher', 'admin'))
  );

-- Learning Progress & Achievements
CREATE POLICY "progress_own_all" ON public.learning_progress
  FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "achievements_own_read" ON public.achievements
  FOR SELECT USING (auth.uid() = user_id);

-- ============================================================================
-- RPC PENILAIAN KUIS AMAN DI SISI SERVER (SECURITY DEFINER)
-- ============================================================================
CREATE OR REPLACE FUNCTION public.grade_quiz_attempt(
  p_difficulty TEXT,
  p_answers JSONB -- format: [{"question_id": "uuid", "answer": "64"}]
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_user_id UUID := auth.uid();
  v_attempt_id UUID;
  v_total INTEGER := jsonb_array_length(p_answers);
  v_correct INTEGER := 0;
  v_item JSONB;
  v_q RECORD;
  v_is_ok BOOLEAN;
  v_pts NUMERIC;
  v_score NUMERIC;
  v_feedback JSONB := '[]'::jsonb;
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Unauthorized';
  END IF;

  INSERT INTO public.quiz_attempts (user_id, total_questions, difficulty, started_at)
  VALUES (v_user_id, v_total, p_difficulty, NOW())
  RETURNING id INTO v_attempt_id;

  v_pts := CASE p_difficulty WHEN 'sulit' THEN 20 WHEN 'sedang' THEN 15 ELSE 10 END;

  FOR v_item IN SELECT * FROM jsonb_array_elements(p_answers)
  LOOP
    SELECT id, correct_answer, explanation INTO v_q
    FROM public.questions
    WHERE id = (v_item->>'question_id')::UUID;

    v_is_ok := LOWER(TRIM(v_item->>'answer')) = LOWER(TRIM(v_q.correct_answer #>> '{}'));
    IF v_is_ok THEN
      v_correct := v_correct + 1;
    END IF;

    INSERT INTO public.quiz_answers (attempt_id, question_id, answer, is_correct, points)
    VALUES (v_attempt_id, v_q.id, v_item->'answer', v_is_ok, CASE WHEN v_is_ok THEN v_pts ELSE 0 END);

    v_feedback := v_feedback || jsonb_build_object(
      'question_id', v_q.id,
      'is_correct', v_is_ok,
      'correct_answer', v_q.correct_answer #>> '{}',
      'explanation', v_q.explanation
    );
  END LOOP;

  v_score := ROUND((v_correct::NUMERIC / GREATEST(v_total, 1)) * 100, 2);

  UPDATE public.quiz_attempts
  SET score = v_score, correct_count = v_correct, completed_at = NOW()
  WHERE id = v_attempt_id;

  RETURN jsonb_build_object(
    'attempt_id', v_attempt_id,
    'score', v_score,
    'correct_count', v_correct,
    'total_questions', v_total,
    'feedback', v_feedback
  );
END;
$$;
