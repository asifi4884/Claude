import type {
  AiUsage,
  AssessmentInput,
  AssessmentResult,
  Budget,
  CompanySize,
  DataMaturity,
  Industry,
  MaturityCategory,
  NextStep,
  ProductRecommendation,
  PurchaseReadiness,
  RoutineHours,
  RoutineLevel,
  SystemKey,
  TeamReadiness,
  TimeLossArea,
} from './types';

const Q1_MAX = 14;
const Q2_MAX = 8;
const Q3_MAX = 12;
const Q4_MAX = 18;
const Q6_MAX = 6;
const Q7_MAX = 14;
const Q8_MAX = 10;
const Q9_MAX = 18;
// Total: 14 + 8 + 12 + 18 + 6 + 14 + 10 + 18 = 100

const ROUTINE_POINTS: Record<RoutineLevel, number> = {
  low: 8,
  medium: 6,
  high: 3,
  critical: 0,
};

const AI_POINTS: Record<AiUsage, number> = {
  none: 0,
  pilots: 6,
  partial: 12,
  systemic: 18,
};

const ROUTINE_HOURS_POINTS: Record<RoutineHours, number> = {
  '<5': 6,
  '5-15': 4,
  '15-40': 2,
  '40+': 0,
};

const BUDGET_POINTS: Record<Budget, number> = {
  none: 0,
  '<10k': 4,
  '10k-50k': 8,
  '50k-200k': 12,
  '200k+': 14,
};

const TEAM_POINTS: Record<TeamReadiness, number> = {
  low: 2,
  medium: 6,
  high: 10,
};

const DATA_POINTS: Record<DataMaturity, number> = {
  none: 0,
  unstructured: 4,
  structured: 9,
  'data-lake': 14,
  'data-driven': 18,
};

const SYSTEM_POINTS: Record<SystemKey, number> = {
  CRM: 4,
  ERP: 4,
  BI: 4,
  other: 2,
  none: 0,
};

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function scoreSystems(systems: SystemKey[]): number {
  if (systems.includes('none')) return 0;
  const unique = Array.from(new Set(systems));
  const raw = unique.reduce((sum, s) => sum + SYSTEM_POINTS[s], 0);
  return clamp(raw, 0, Q3_MAX);
}

export function computeScore(input: AssessmentInput): number {
  const a = input.answers;
  const q1 = ((a.q1_digitization - 1) / 4) * Q1_MAX;
  const q2 = ROUTINE_POINTS[a.q2_routine];
  const q3 = scoreSystems(a.q3_systems);
  const q4 = AI_POINTS[a.q4_ai];
  const q6 = ROUTINE_HOURS_POINTS[a.q6_routine_hours];
  const q7 = BUDGET_POINTS[a.q7_budget];
  const q8 = TEAM_POINTS[a.q8_team];
  const q9 = DATA_POINTS[a.q9_data];
  const total = q1 + q2 + q3 + q4 + q6 + q7 + q8 + q9;
  return Math.round(clamp(total, 0, 100));
}

export function categorize(score: number): MaturityCategory {
  if (score <= 25) return 'Starter';
  if (score <= 50) return 'Explorer';
  if (score <= 75) return 'Adopter';
  return 'Leader';
}

const SIZE_EMPLOYEES: Record<CompanySize, number> = {
  '1-10': 6,
  '11-50': 30,
  '51-200': 125,
  '201-1000': 600,
  '1000+': 2000,
};

const ROUTINE_HOURS_MID: Record<RoutineHours, number> = {
  '<5': 3,
  '5-15': 10,
  '15-40': 27,
  '40+': 50,
};

const HOURLY_RATE_USD: Record<Industry, number> = {
  IT: 40,
  Retail: 15,
  Finance: 35,
  Manufacturing: 20,
  Healthcare: 30,
  Education: 20,
  Logistics: 18,
  Other: 20,
};

const AUTOMATION_COEFF: Record<MaturityCategory, number> = {
  Starter: 0.3,
  Explorer: 0.5,
  Adopter: 0.7,
  Leader: 0.4,
};

const WEEKS_TO_RESULTS: Record<MaturityCategory, number> = {
  Starter: 12,
  Explorer: 6,
  Adopter: 4,
  Leader: 2,
};

export function computeEconomy(
  input: AssessmentInput,
  category: MaturityCategory,
): { hoursSavedPerYear: number; moneySavedPerYearUsd: number; weeksToFirstResults: number } {
  const employees = SIZE_EMPLOYEES[input.size];
  const hoursPerWeek = ROUTINE_HOURS_MID[input.answers.q6_routine_hours];
  const coeff = AUTOMATION_COEFF[category];
  const hoursSavedPerYear = Math.round(hoursPerWeek * employees * 52 * coeff);
  const moneySavedPerYearUsd = Math.round(hoursSavedPerYear * HOURLY_RATE_USD[input.industry]);
  return {
    hoursSavedPerYear,
    moneySavedPerYearUsd,
    weeksToFirstResults: WEEKS_TO_RESULTS[category],
  };
}

const PRODUCT_PRICES: Record<string, [number, number]> = {
  'ai-chatbot-support': [3000, 15000],
  'ai-document-agent': [5000, 25000],
  'ai-reporting-agent': [5000, 20000],
  'ai-sales-assistant': [5000, 15000],
  'ai-hr-automation': [4000, 12000],
  'rpa-process-automation': [10000, 40000],
  'predictive-analytics': [15000, 50000],
  'crm-erp-implementation': [10000, 30000],
  'data-platform-setup': [12000, 45000],
  'ai-strategy-consulting': [4000, 12000],
};

const TIME_LOSS_TO_PRODUCT: Record<TimeLossArea, string> = {
  documents: 'ai-document-agent',
  support: 'ai-chatbot-support',
  reporting: 'ai-reporting-agent',
  sales: 'ai-sales-assistant',
  hr: 'ai-hr-automation',
  operations: 'rpa-process-automation',
  analytics: 'predictive-analytics',
};

export function recommendProducts(input: AssessmentInput): ProductRecommendation[] {
  const keys = new Set<string>();
  for (const area of input.answers.q5_time_loss) {
    keys.add(TIME_LOSS_TO_PRODUCT[area]);
  }
  const systems = input.answers.q3_systems;
  const lacksCore = systems.includes('none') || (!systems.includes('CRM') && !systems.includes('ERP'));
  if (lacksCore) keys.add('crm-erp-implementation');
  if (
    input.answers.q9_data === 'none' ||
    input.answers.q9_data === 'unstructured'
  ) {
    keys.add('data-platform-setup');
  }
  if (input.answers.q4_ai === 'none' && input.answers.q8_team !== 'low') {
    keys.add('ai-strategy-consulting');
  }
  return Array.from(keys).map((key) => ({
    key,
    priceMinUsd: PRODUCT_PRICES[key][0],
    priceMaxUsd: PRODUCT_PRICES[key][1],
  }));
}

export function estimateRevenue(
  recommendations: ProductRecommendation[],
  readiness: PurchaseReadiness,
): { minUsd: number; realisticUsd: number; maxUsd: number } {
  if (recommendations.length === 0) {
    return { minUsd: 0, realisticUsd: 0, maxUsd: 0 };
  }
  const sumMin = recommendations.reduce((s, r) => s + r.priceMinUsd, 0);
  const sumMax = recommendations.reduce((s, r) => s + r.priceMaxUsd, 0);
  const sumMid = (sumMin + sumMax) / 2;
  const closeRate = readiness === 'high' ? 0.7 : readiness === 'medium' ? 0.4 : 0.15;
  return {
    minUsd: Math.round(sumMin * Math.min(closeRate, 0.5)),
    realisticUsd: Math.round(sumMid * closeRate),
    maxUsd: Math.round(sumMax),
  };
}

export function purchaseReadiness(input: AssessmentInput): PurchaseReadiness {
  const budget = input.answers.q7_budget;
  const team = input.answers.q8_team;
  const highBudget = budget === '50k-200k' || budget === '200k+';
  const someBudget = budget === '10k-50k' || highBudget;
  if (highBudget && team === 'high') return 'high';
  if (budget === 'none' || team === 'low') return 'low';
  if (someBudget && team !== 'low') return 'medium';
  return 'low';
}

export function recommendNextStep(
  readiness: PurchaseReadiness,
  category: MaturityCategory,
): NextStep {
  if (readiness === 'high') return 'pilot';
  if (readiness === 'medium') return 'demo';
  if (category === 'Starter') return 'email';
  return 'price';
}

export function assess(input: AssessmentInput): AssessmentResult {
  const score = computeScore(input);
  const category = categorize(score);
  const economy = computeEconomy(input, category);
  const recommendations = recommendProducts(input);
  const readiness = purchaseReadiness(input);
  const revenue = estimateRevenue(recommendations, readiness);
  const nextStep = recommendNextStep(readiness, category);
  return {
    score,
    category,
    ...economy,
    recommendations,
    revenue,
    purchaseReadiness: readiness,
    nextStep,
  };
}
