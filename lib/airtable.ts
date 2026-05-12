import Airtable from 'airtable';
import type { AssessmentInput, AssessmentResult } from './types';

export async function saveLead(input: AssessmentInput, result: AssessmentResult): Promise<void> {
  const apiKey = process.env.AIRTABLE_API_KEY;
  const baseId = process.env.AIRTABLE_BASE_ID;
  const tableName = process.env.AIRTABLE_TABLE_NAME || 'Leads';
  if (!apiKey || !baseId) return; // soft-fail: lead is still emailed

  const base = new Airtable({ apiKey }).base(baseId);
  await base(tableName).create([
    {
      fields: {
        Company: input.company,
        Email: input.email,
        Name: input.name,
        Size: input.size,
        Industry: input.industry,
        Lang: input.lang,
        Score: result.score,
        Category: result.category,
        HoursSavedPerYear: result.hoursSavedPerYear,
        MoneySavedUsd: result.moneySavedPerYearUsd,
        WeeksToResults: result.weeksToFirstResults,
        PurchaseReadiness: result.purchaseReadiness,
        NextStep: result.nextStep,
        RevenueMin: result.revenue.minUsd,
        RevenueRealistic: result.revenue.realisticUsd,
        RevenueMax: result.revenue.maxUsd,
        Recommendations: result.recommendations.map((r) => r.key).join(', '),
        Answers: JSON.stringify(input.answers),
        SubmittedAt: new Date().toISOString(),
      },
    },
  ]);
}
