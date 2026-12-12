export type UserRole = 'student' | 'teacher' | 'admin';
export type EducationLevel = 'SD' | 'SMP' | 'SMA' | 'Umum';
export type DifficultyLevel = 'mudah' | 'sedang' | 'sulit';

export interface Profile {
  id: string;
  full_name: string;
  email: string;
  role: UserRole;
  education_level: EducationLevel;
  created_at: string;
}

export interface FormulaItem {
  label: string;
  expr: string;
}

export interface MaterialRecord {
  id: string;
  category_id: string;
  title: string;
  slug: string;
  description: string;
  properties: string[];
  formulas: FormulaItem[];
  examples: { q: string; a: string };
  difficulty: DifficultyLevel;
}

export interface CalculationResult {
  results: { label: string; value: string }[];
  steps: string[];
  error?: string;
}
