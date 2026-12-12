export type UserRole = 'student' | 'teacher' | 'admin';
export type EducationLevel = 'SD' | 'SMP' | 'SMA' | 'Umum';
export type DifficultyLevel = 'mudah' | 'sedang' | 'sulit';

export interface FormulaItem {
  label: string;
  expr: string;
}

export interface CalculationResult {
  results: { label: string; value: string }[];
  steps: string[];
  error?: string;
}
