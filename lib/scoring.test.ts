import { test } from 'node:test';
import assert from 'node:assert/strict';
import { assess, categorize, computeScore } from './scoring';
import type { AssessmentInput } from './types';

function input(overrides: Partial<AssessmentInput['answers']> = {}, base: Partial<AssessmentInput> = {}): AssessmentInput {
  return {
    company: 'Acme',
    email: 'user@acme.com',
    name: 'John',
    size: '51-200',
    industry: 'IT',
    lang: 'en',
    ...base,
    answers: {
      q1_digitization: 1,
      q2_routine: 'critical',
      q3_systems: ['none'],
      q4_ai: 'none',
      q5_time_loss: [],
      q6_routine_hours: '40+',
      q7_budget: 'none',
      q8_team: 'low',
      q9_data: 'none',
      q10_goal: 'savings',
      ...overrides,
    },
  };
}

test('minimum input scores 0 and is Starter', () => {
  const score = computeScore(input());
  assert.equal(score, 0);
  assert.equal(categorize(score), 'Starter');
});

test('maximum input scores 100 and is Leader', () => {
  const score = computeScore(
    input({
      q1_digitization: 5,
      q2_routine: 'low',
      q3_systems: ['CRM', 'ERP', 'BI'],
      q4_ai: 'systemic',
      q6_routine_hours: '<5',
      q7_budget: '200k+',
      q8_team: 'high',
      q9_data: 'data-driven',
    }),
  );
  assert.equal(score, 100);
  assert.equal(categorize(score), 'Leader');
});

test('category boundaries are inclusive on upper bound', () => {
  assert.equal(categorize(25), 'Starter');
  assert.equal(categorize(26), 'Explorer');
  assert.equal(categorize(50), 'Explorer');
  assert.equal(categorize(51), 'Adopter');
  assert.equal(categorize(75), 'Adopter');
  assert.equal(categorize(76), 'Leader');
});

test('systems with "none" are clamped to 0 even with other entries', () => {
  const a = input({ q3_systems: ['none', 'CRM', 'ERP'] });
  const b = input({ q3_systems: ['none'] });
  assert.equal(computeScore(a), computeScore(b));
});

test('systems list is deduplicated and capped at 12', () => {
  // CRM(4) + ERP(4) + BI(4) + other(2) = 14 → capped to 12
  const score = computeScore(
    input({ q3_systems: ['CRM', 'CRM', 'ERP', 'BI', 'other'] }),
  );
  const expected = computeScore(input({ q3_systems: ['CRM', 'ERP', 'BI'] }));
  // both should cap at 12 from the systems dimension
  assert.equal(score, expected);
});

test('full assess() returns economy and recommendations for a mid-sized lead', () => {
  const result = assess(
    input(
      {
        q1_digitization: 3,
        q2_routine: 'high',
        q3_systems: ['CRM'],
        q4_ai: 'pilots',
        q5_time_loss: ['support', 'reporting'],
        q6_routine_hours: '15-40',
        q7_budget: '50k-200k',
        q8_team: 'high',
        q9_data: 'structured',
        q10_goal: 'savings',
      },
      { size: '51-200', industry: 'Retail' },
    ),
  );
  assert.ok(result.score > 25 && result.score <= 100);
  assert.ok(['Explorer', 'Adopter', 'Leader'].includes(result.category));
  assert.ok(result.hoursSavedPerYear > 0);
  assert.ok(result.moneySavedPerYearUsd > 0);
  assert.ok(result.weeksToFirstResults > 0);
  // chosen products
  const keys = result.recommendations.map((r) => r.key);
  assert.ok(keys.includes('ai-chatbot-support'));
  assert.ok(keys.includes('ai-reporting-agent'));
  // high readiness → pilot
  assert.equal(result.purchaseReadiness, 'high');
  assert.equal(result.nextStep, 'pilot');
  assert.ok(result.revenue.maxUsd >= result.revenue.realisticUsd);
  assert.ok(result.revenue.realisticUsd >= result.revenue.minUsd);
});

test('low budget + low team → low readiness, email next step for Starter', () => {
  const result = assess(input());
  assert.equal(result.category, 'Starter');
  assert.equal(result.purchaseReadiness, 'low');
  assert.equal(result.nextStep, 'email');
});

test('Leader uses 0.4 coefficient (less savings room than Adopter)', () => {
  const baseAnswers = {
    q6_routine_hours: '15-40' as const,
  };
  const leader = assess(
    input(
      {
        q1_digitization: 5,
        q2_routine: 'low',
        q3_systems: ['CRM', 'ERP', 'BI'],
        q4_ai: 'systemic',
        q7_budget: '200k+',
        q8_team: 'high',
        q9_data: 'data-driven',
        ...baseAnswers,
      },
      { size: '51-200', industry: 'IT' },
    ),
  );
  const adopter = assess(
    input(
      {
        q1_digitization: 4,
        q2_routine: 'medium',
        q3_systems: ['CRM', 'BI'],
        q4_ai: 'partial',
        q7_budget: '50k-200k',
        q8_team: 'high',
        q9_data: 'structured',
        ...baseAnswers,
      },
      { size: '51-200', industry: 'IT' },
    ),
  );
  assert.equal(leader.category, 'Leader');
  assert.equal(adopter.category, 'Adopter');
  assert.ok(adopter.hoursSavedPerYear > leader.hoursSavedPerYear);
});
