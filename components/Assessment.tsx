'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { QuestionCard } from './QuestionCard';
import { ProgressBar } from './ProgressBar';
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
} from '@/lib/types';

type Dict = any;

type Step = 'intake' | 'q1' | 'q2' | 'q3' | 'q4' | 'q5' | 'q6' | 'q7' | 'q8' | 'q9' | 'q10';
const STEPS: Step[] = ['intake', 'q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8', 'q9', 'q10'];

interface Intake {
  company: string;
  email: string;
  name: string;
  size: CompanySize | '';
  industry: Industry | '';
}

const SIZE_KEYS: CompanySize[] = ['1-10', '11-50', '51-200', '201-1000', '1000+'];
const INDUSTRY_KEYS: Industry[] = ['IT', 'Retail', 'Finance', 'Manufacturing', 'Healthcare', 'Education', 'Logistics', 'Other'];
const ROUTINE_KEYS: RoutineLevel[] = ['low', 'medium', 'high', 'critical'];
const SYSTEM_KEYS: SystemKey[] = ['CRM', 'ERP', 'BI', 'none', 'other'];
const AI_KEYS: AiUsage[] = ['none', 'pilots', 'partial', 'systemic'];
const TIME_LOSS_KEYS: TimeLossArea[] = ['documents', 'support', 'reporting', 'sales', 'hr', 'operations', 'analytics'];
const HOURS_KEYS: RoutineHours[] = ['<5', '5-15', '15-40', '40+'];
const BUDGET_KEYS: Budget[] = ['none', '<10k', '10k-50k', '50k-200k', '200k+'];
const TEAM_KEYS: TeamReadiness[] = ['low', 'medium', 'high'];
const DATA_KEYS: DataMaturity[] = ['none', 'unstructured', 'structured', 'data-lake', 'data-driven'];
const GOAL_KEYS: Goal[] = ['savings', 'revenue', 'quality', 'speed', 'competitive'];

function isValidEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

export function Assessment({ lang, t }: { lang: Lang; t: Dict }) {
  const router = useRouter();
  const [stepIdx, setStepIdx] = useState(0);
  const step = STEPS[stepIdx];

  const [intake, setIntake] = useState<Intake>({ company: '', email: '', name: '', size: '', industry: '' });
  const [intakeErrors, setIntakeErrors] = useState<Partial<Record<keyof Intake, string>>>({});

  const [q1, setQ1] = useState<1 | 2 | 3 | 4 | 5 | null>(null);
  const [q2, setQ2] = useState<RoutineLevel | null>(null);
  const [q3, setQ3] = useState<SystemKey[]>([]);
  const [q4, setQ4] = useState<AiUsage | null>(null);
  const [q5, setQ5] = useState<TimeLossArea[]>([]);
  const [q6, setQ6] = useState<RoutineHours | null>(null);
  const [q7, setQ7] = useState<Budget | null>(null);
  const [q8, setQ8] = useState<TeamReadiness | null>(null);
  const [q9, setQ9] = useState<DataMaturity | null>(null);
  const [q10, setQ10] = useState<Goal | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const progress = useMemo(() => (stepIdx / (STEPS.length - 1)) * 100, [stepIdx]);

  function next() {
    setStepIdx((i) => Math.min(i + 1, STEPS.length - 1));
  }
  function back() {
    setStepIdx((i) => Math.max(i - 1, 0));
  }

  function validateIntake(): boolean {
    const errs: Partial<Record<keyof Intake, string>> = {};
    if (!intake.company.trim()) errs.company = t.intake.errors.required;
    if (!intake.email.trim()) errs.email = t.intake.errors.required;
    else if (!isValidEmail(intake.email)) errs.email = t.intake.errors.email;
    if (!intake.name.trim()) errs.name = t.intake.errors.required;
    if (!intake.size) errs.size = t.intake.errors.required;
    if (!intake.industry) errs.industry = t.intake.errors.required;
    setIntakeErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function toggle<T>(arr: T[], v: T): T[] {
    return arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v];
  }

  async function submit() {
    if (
      q1 === null ||
      !q2 ||
      q3.length === 0 ||
      !q4 ||
      !q6 ||
      !q7 ||
      !q8 ||
      !q9 ||
      !q10 ||
      !intake.size ||
      !intake.industry
    ) {
      setError(t.errors.submit);
      return;
    }
    setSubmitting(true);
    setError(null);
    const payload: AssessmentInput = {
      company: intake.company.trim(),
      email: intake.email.trim(),
      name: intake.name.trim(),
      size: intake.size,
      industry: intake.industry,
      lang,
      answers: {
        q1_digitization: q1,
        q2_routine: q2,
        q3_systems: q3,
        q4_ai: q4,
        q5_time_loss: q5,
        q6_routine_hours: q6,
        q7_budget: q7,
        q8_team: q8,
        q9_data: q9,
        q10_goal: q10,
      },
    };
    try {
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('submit failed');
      const data = await res.json();
      sessionStorage.setItem('aiReadinessResult', JSON.stringify(data));
      router.push(`/${lang}/result`);
    } catch (e) {
      setError(t.errors.submit);
      setSubmitting(false);
    }
  }

  function OptionButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
    return (
      <button type="button" onClick={onClick} className={'option ' + (active ? 'option-selected' : '')}>
        <span className="flex-1">{children}</span>
      </button>
    );
  }

  const canContinueQ1 = q1 !== null;
  const canContinueQ2 = q2 !== null;
  const canContinueQ3 = q3.length > 0;
  const canContinueQ4 = q4 !== null;
  const canContinueQ5 = true;
  const canContinueQ6 = q6 !== null;
  const canContinueQ7 = q7 !== null;
  const canContinueQ8 = q8 !== null;
  const canContinueQ9 = q9 !== null;
  const canContinueQ10 = q10 !== null;

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-24">
      <ProgressBar value={progress} />
      <div className="w-full max-w-prose mx-auto">
        {step === 'intake' && (
          <QuestionCard stepKey="intake" title={t.intake.heading}>
            <div className="space-y-4">
              <div>
                <input
                  className="field"
                  placeholder={t.intake.company}
                  value={intake.company}
                  onChange={(e) => setIntake({ ...intake, company: e.target.value })}
                />
                {intakeErrors.company && <p className="text-sm text-red-600 mt-1 ml-2">{intakeErrors.company}</p>}
              </div>
              <div>
                <input
                  type="email"
                  className="field"
                  placeholder={t.intake.email}
                  value={intake.email}
                  onChange={(e) => setIntake({ ...intake, email: e.target.value })}
                />
                {intakeErrors.email && <p className="text-sm text-red-600 mt-1 ml-2">{intakeErrors.email}</p>}
              </div>
              <div>
                <input
                  className="field"
                  placeholder={t.intake.name}
                  value={intake.name}
                  onChange={(e) => setIntake({ ...intake, name: e.target.value })}
                />
                {intakeErrors.name && <p className="text-sm text-red-600 mt-1 ml-2">{intakeErrors.name}</p>}
              </div>
              <div>
                <select
                  className="field appearance-none"
                  value={intake.size}
                  onChange={(e) => setIntake({ ...intake, size: e.target.value as CompanySize })}
                >
                  <option value="" disabled>{t.intake.size}</option>
                  {SIZE_KEYS.map((s) => (
                    <option key={s} value={s}>{t.intake.sizes[s]}</option>
                  ))}
                </select>
                {intakeErrors.size && <p className="text-sm text-red-600 mt-1 ml-2">{intakeErrors.size}</p>}
              </div>
              <div>
                <select
                  className="field appearance-none"
                  value={intake.industry}
                  onChange={(e) => setIntake({ ...intake, industry: e.target.value as Industry })}
                >
                  <option value="" disabled>{t.intake.industry}</option>
                  {INDUSTRY_KEYS.map((i) => (
                    <option key={i} value={i}>{t.intake.industries[i]}</option>
                  ))}
                </select>
                {intakeErrors.industry && <p className="text-sm text-red-600 mt-1 ml-2">{intakeErrors.industry}</p>}
              </div>
            </div>
            <Nav onNext={() => validateIntake() && next()} nextLabel={t.intake.continue} />
          </QuestionCard>
        )}

        {step === 'q1' && (
          <QuestionCard stepKey="q1" title={t.questions.q1_digitization.title} hint={t.questions.q1_digitization.hint}>
            <div className="flex flex-wrap gap-3">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setQ1(n as 1 | 2 | 3 | 4 | 5)}
                  className={
                    'w-16 h-16 rounded-2xl text-2xl font-light transition ' +
                    (q1 === n ? 'bg-ink text-white' : 'bg-mist hover:bg-[#ECECEF]')
                  }
                >
                  {n}
                </button>
              ))}
            </div>
            <Nav onBack={back} onNext={next} disabled={!canContinueQ1} t={t} />
          </QuestionCard>
        )}

        {step === 'q2' && (
          <QuestionCard stepKey="q2" title={t.questions.q2_routine.title}>
            <div className="space-y-3">
              {ROUTINE_KEYS.map((k) => (
                <OptionButton key={k} active={q2 === k} onClick={() => setQ2(k)}>
                  {t.questions.q2_routine.options[k]}
                </OptionButton>
              ))}
            </div>
            <Nav onBack={back} onNext={next} disabled={!canContinueQ2} t={t} />
          </QuestionCard>
        )}

        {step === 'q3' && (
          <QuestionCard stepKey="q3" title={t.questions.q3_systems.title} hint={t.questions.q3_systems.hint}>
            <div className="space-y-3">
              {SYSTEM_KEYS.map((k) => (
                <OptionButton
                  key={k}
                  active={q3.includes(k)}
                  onClick={() => {
                    if (k === 'none') setQ3(q3.includes('none') ? [] : ['none']);
                    else setQ3(toggle(q3.filter((x) => x !== 'none'), k));
                  }}
                >
                  {t.questions.q3_systems.options[k]}
                </OptionButton>
              ))}
            </div>
            <Nav onBack={back} onNext={next} disabled={!canContinueQ3} t={t} />
          </QuestionCard>
        )}

        {step === 'q4' && (
          <QuestionCard stepKey="q4" title={t.questions.q4_ai.title}>
            <div className="space-y-3">
              {AI_KEYS.map((k) => (
                <OptionButton key={k} active={q4 === k} onClick={() => setQ4(k)}>
                  {t.questions.q4_ai.options[k]}
                </OptionButton>
              ))}
            </div>
            <Nav onBack={back} onNext={next} disabled={!canContinueQ4} t={t} />
          </QuestionCard>
        )}

        {step === 'q5' && (
          <QuestionCard stepKey="q5" title={t.questions.q5_time_loss.title} hint={t.questions.q5_time_loss.hint}>
            <div className="space-y-3">
              {TIME_LOSS_KEYS.map((k) => (
                <OptionButton key={k} active={q5.includes(k)} onClick={() => setQ5(toggle(q5, k))}>
                  {t.questions.q5_time_loss.options[k]}
                </OptionButton>
              ))}
            </div>
            <Nav onBack={back} onNext={next} disabled={!canContinueQ5} t={t} />
          </QuestionCard>
        )}

        {step === 'q6' && (
          <QuestionCard stepKey="q6" title={t.questions.q6_routine_hours.title}>
            <div className="space-y-3">
              {HOURS_KEYS.map((k) => (
                <OptionButton key={k} active={q6 === k} onClick={() => setQ6(k)}>
                  {t.questions.q6_routine_hours.options[k]}
                </OptionButton>
              ))}
            </div>
            <Nav onBack={back} onNext={next} disabled={!canContinueQ6} t={t} />
          </QuestionCard>
        )}

        {step === 'q7' && (
          <QuestionCard stepKey="q7" title={t.questions.q7_budget.title}>
            <div className="space-y-3">
              {BUDGET_KEYS.map((k) => (
                <OptionButton key={k} active={q7 === k} onClick={() => setQ7(k)}>
                  {t.questions.q7_budget.options[k]}
                </OptionButton>
              ))}
            </div>
            <Nav onBack={back} onNext={next} disabled={!canContinueQ7} t={t} />
          </QuestionCard>
        )}

        {step === 'q8' && (
          <QuestionCard stepKey="q8" title={t.questions.q8_team.title}>
            <div className="space-y-3">
              {TEAM_KEYS.map((k) => (
                <OptionButton key={k} active={q8 === k} onClick={() => setQ8(k)}>
                  {t.questions.q8_team.options[k]}
                </OptionButton>
              ))}
            </div>
            <Nav onBack={back} onNext={next} disabled={!canContinueQ8} t={t} />
          </QuestionCard>
        )}

        {step === 'q9' && (
          <QuestionCard stepKey="q9" title={t.questions.q9_data.title}>
            <div className="space-y-3">
              {DATA_KEYS.map((k) => (
                <OptionButton key={k} active={q9 === k} onClick={() => setQ9(k)}>
                  {t.questions.q9_data.options[k]}
                </OptionButton>
              ))}
            </div>
            <Nav onBack={back} onNext={next} disabled={!canContinueQ9} t={t} />
          </QuestionCard>
        )}

        {step === 'q10' && (
          <QuestionCard stepKey="q10" title={t.questions.q10_goal.title}>
            <div className="space-y-3">
              {GOAL_KEYS.map((k) => (
                <OptionButton key={k} active={q10 === k} onClick={() => setQ10(k)}>
                  {t.questions.q10_goal.options[k]}
                </OptionButton>
              ))}
            </div>
            <Nav
              onBack={back}
              onNext={submit}
              disabled={!canContinueQ10 || submitting}
              t={t}
              nextLabel={submitting ? '…' : t.intake.continue}
            />
            {error && <p className="text-sm text-red-600 mt-4">{error}</p>}
          </QuestionCard>
        )}
      </div>
    </main>
  );
}

function Nav({
  onBack,
  onNext,
  nextLabel,
  disabled,
  t,
}: {
  onBack?: () => void;
  onNext: () => void;
  nextLabel?: string;
  disabled?: boolean;
  t?: Dict;
}) {
  return (
    <div className="mt-12 flex items-center justify-between gap-4">
      {onBack ? (
        <button type="button" onClick={onBack} className="btn-ghost">
          {t?.intake?.back ?? 'Back'}
        </button>
      ) : (
        <span />
      )}
      <button
        type="button"
        onClick={onNext}
        disabled={disabled}
        className={'btn-primary px-8 ' + (disabled ? 'opacity-40 cursor-not-allowed' : '')}
      >
        {nextLabel ?? t?.intake?.continue ?? 'Continue'}
      </button>
    </div>
  );
}
