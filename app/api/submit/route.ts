import { NextResponse } from 'next/server';
import { assess } from '@/lib/scoring';
import { parseAssessmentInput } from '@/lib/validate';
import { renderOwnerEmail, renderUserEmail } from '@/lib/email-templates';
import { sendOwnerEmail, sendUserEmail } from '@/lib/send-email';
import { saveLead } from '@/lib/airtable';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'invalid_json' }, { status: 400 });
  }

  const input = parseAssessmentInput(body);
  if (!input) {
    return NextResponse.json({ error: 'invalid_input' }, { status: 400 });
  }

  const result = assess(input);
  const userMail = renderUserEmail(input, result);
  const ownerMail = renderOwnerEmail(input, result);

  const tasks: Promise<unknown>[] = [
    sendUserEmail(input.email, userMail.subject, userMail.html).catch((e) => {
      console.error('user email failed:', e);
    }),
    sendOwnerEmail(ownerMail.subject, ownerMail.html, input.email).catch((e) => {
      console.error('owner email failed:', e);
    }),
    saveLead(input, result).catch((e) => {
      console.error('airtable save failed:', e);
    }),
  ];
  await Promise.allSettled(tasks);

  return NextResponse.json({
    score: result.score,
    category: result.category,
    hoursSavedPerYear: result.hoursSavedPerYear,
    moneySavedPerYearUsd: result.moneySavedPerYearUsd,
    weeksToFirstResults: result.weeksToFirstResults,
  });
}
