export type Lang = 'az' | 'ru' | 'en';

export type CompanySize = '1-10' | '11-50' | '51-200' | '201-1000' | '1000+';

export type Industry =
  | 'IT'
  | 'Retail'
  | 'Finance'
  | 'Manufacturing'
  | 'Healthcare'
  | 'Education'
  | 'Logistics'
  | 'Other';

export type RoutineLevel = 'low' | 'medium' | 'high' | 'critical';
export type SystemKey = 'CRM' | 'ERP' | 'BI' | 'none' | 'other';
export type AiUsage = 'none' | 'pilots' | 'partial' | 'systemic';
export type TimeLossArea =
  | 'documents'
  | 'support'
  | 'reporting'
  | 'sales'
  | 'hr'
  | 'operations'
  | 'analytics';
export type RoutineHours = '<5' | '5-15' | '15-40' | '40+';
export type Budget = 'none' | '<10k' | '10k-50k' | '50k-200k' | '200k+';
export type TeamReadiness = 'low' | 'medium' | 'high';
export type DataMaturity =
  | 'none'
  | 'unstructured'
  | 'structured'
  | 'data-lake'
  | 'data-driven';
export type Goal = 'savings' | 'revenue' | 'quality' | 'speed' | 'competitive';

export interface AssessmentInput {
  company: string;
  email: string;
  name: string;
  size: CompanySize;
  industry: Industry;
  lang: Lang;
  answers: {
    q1_digitization: 1 | 2 | 3 | 4 | 5;
    q2_routine: RoutineLevel;
    q3_systems: SystemKey[];
    q4_ai: AiUsage;
    q5_time_loss: TimeLossArea[];
    q6_routine_hours: RoutineHours;
    q7_budget: Budget;
    q8_team: TeamReadiness;
    q9_data: DataMaturity;
    q10_goal: Goal;
  };
}

export type MaturityCategory = 'Starter' | 'Explorer' | 'Adopter' | 'Leader';

export interface ProductRecommendation {
  key: string;
  priceMinUsd: number;
  priceMaxUsd: number;
}

export type PurchaseReadiness = 'low' | 'medium' | 'high';
export type NextStep = 'email' | 'demo' | 'price' | 'pilot';

export interface AssessmentResult {
  score: number;
  category: MaturityCategory;
  hoursSavedPerYear: number;
  moneySavedPerYearUsd: number;
  weeksToFirstResults: number;
  recommendations: ProductRecommendation[];
  revenue: {
    minUsd: number;
    realisticUsd: number;
    maxUsd: number;
  };
  purchaseReadiness: PurchaseReadiness;
  nextStep: NextStep;
}
