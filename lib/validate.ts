import type {
  AssessmentInput,
  CompanySize,
  Industry,
  Lang,
  RoutineLevel,
  SystemKey,
  AiUsage,
  TimeLossArea,
  RoutineHours,
  Budget,
  TeamReadiness,
  DataMaturity,
  Goal,
} from './types';

const SIZES: CompanySize[] = ['1-10', '11-50', '51-200', '201-1000', '1000+'];
const INDUSTRIES: Industry[] = ['IT', 'Retail', 'Finance', 'Manufacturing', 'Healthcare', 'Education', 'Logistics', 'Other'];
const LANGS: Lang[] = ['az', 'ru', 'en'];
const ROUTINE: RoutineLevel[] = ['low', 'medium', 'high', 'critical'];
const SYSTEMS: SystemKey[] = ['CRM', 'ERP', 'BI', 'none', 'other'];
const AI: AiUsage[] = ['none', 'pilots', 'partial', 'systemic'];
const TIME_LOSS: TimeLossArea[] = ['documents', 'support', 'reporting', 'sales', 'hr', 'operations', 'analytics'];
const HOURS: RoutineHours[] = ['<5', '5-15', '15-40', '40+'];
const BUDGETS: Budget[] = ['none', '<10k', '10k-50k', '50k-200k', '200k+'];
const TEAMS: TeamReadiness[] = ['low', 'medium', 'high'];
const DATA: DataMaturity[] = ['none', 'unstructured', 'structured', 'data-lake', 'data-driven'];
const GOALS: Goal[] = ['savings', 'revenue', 'quality', 'speed', 'competitive'];

function isOneOf<T extends string>(allowed: readonly T[], v: unknown): v is T {
  return typeof v === 'string' && (allowed as readonly string[]).includes(v);
}

function isArrayOf<T extends string>(allowed: readonly T[], v: unknown): v is T[] {
  return Array.isArray(v) && v.every((x) => isOneOf(allowed, x));
}

function isEmail(v: unknown): v is string {
  return typeof v === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

function trimStr(v: unknown, max = 200): string | null {
  if (typeof v !== 'string') return null;
  const t = v.trim();
  if (!t || t.length > max) return null;
  return t;
}

export function parseAssessmentInput(raw: unknown): AssessmentInput | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const company = trimStr(r.company, 200);
  const email = isEmail(r.email) ? r.email.trim() : null;
  const name = trimStr(r.name, 200);
  if (!company || !email || !name) return null;
  if (!isOneOf(SIZES, r.size)) return null;
  if (!isOneOf(INDUSTRIES, r.industry)) return null;
  if (!isOneOf(LANGS, r.lang)) return null;
  const a = r.answers as Record<string, unknown> | undefined;
  if (!a || typeof a !== 'object') return null;

  const q1 = a.q1_digitization;
  if (typeof q1 !== 'number' || ![1, 2, 3, 4, 5].includes(q1)) return null;
  if (!isOneOf(ROUTINE, a.q2_routine)) return null;
  if (!isArrayOf(SYSTEMS, a.q3_systems) || a.q3_systems.length === 0) return null;
  if (!isOneOf(AI, a.q4_ai)) return null;
  if (!isArrayOf(TIME_LOSS, a.q5_time_loss)) return null;
  if (!isOneOf(HOURS, a.q6_routine_hours)) return null;
  if (!isOneOf(BUDGETS, a.q7_budget)) return null;
  if (!isOneOf(TEAMS, a.q8_team)) return null;
  if (!isOneOf(DATA, a.q9_data)) return null;
  if (!isOneOf(GOALS, a.q10_goal)) return null;

  return {
    company,
    email,
    name,
    size: r.size,
    industry: r.industry,
    lang: r.lang,
    answers: {
      q1_digitization: q1 as 1 | 2 | 3 | 4 | 5,
      q2_routine: a.q2_routine,
      q3_systems: a.q3_systems,
      q4_ai: a.q4_ai,
      q5_time_loss: a.q5_time_loss,
      q6_routine_hours: a.q6_routine_hours,
      q7_budget: a.q7_budget,
      q8_team: a.q8_team,
      q9_data: a.q9_data,
      q10_goal: a.q10_goal,
    },
  };
}
