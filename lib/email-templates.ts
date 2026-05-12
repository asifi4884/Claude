import { format, getDict } from './i18n';
import { buildInsights } from './insights';
import type { AssessmentInput, AssessmentResult, Lang } from './types';

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function fmt(n: number, lang: Lang): string {
  try {
    return new Intl.NumberFormat(lang === 'az' ? 'az-AZ' : lang === 'ru' ? 'ru-RU' : 'en-US').format(
      Math.round(n),
    );
  } catch {
    return String(n);
  }
}

const BASE_STYLE = `
  body { margin:0; padding:0; background:#F5F5F7; font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', Helvetica, Arial, sans-serif; color:#1D1D1F; }
  .wrap { max-width:640px; margin:0 auto; padding:48px 24px; }
  .card { background:#FFFFFF; border-radius:24px; padding:40px; box-shadow: 0 30px 60px rgba(0,0,0,0.06); }
  h1 { font-size:40px; line-height:1.1; letter-spacing:-0.02em; font-weight:300; margin:0 0 8px; }
  h2 { font-size:22px; font-weight:500; letter-spacing:-0.01em; margin:32px 0 12px; }
  p { font-size:16px; line-height:1.6; color:#1D1D1F; margin:0 0 12px; }
  .muted { color:#6E6E73; }
  .pill { display:inline-block; padding:6px 16px; border-radius:980px; background:linear-gradient(135deg, #0071E3, #5E5CE6); color:#fff; font-size:12px; letter-spacing:0.15em; text-transform:uppercase; }
  .score { font-size:96px; font-weight:200; letter-spacing:-0.04em; line-height:1; }
  .metric { background:#F5F5F7; border-radius:16px; padding:20px; text-align:center; }
  .metric-value { font-size:28px; font-weight:300; }
  .metric-label { font-size:12px; color:#6E6E73; text-transform:uppercase; letter-spacing:0.1em; margin-top:6px; }
  ul { padding-left:20px; margin:8px 0 0; }
  li { font-size:15px; line-height:1.6; margin:6px 0; }
  .roadmap-row td { padding:10px 0; border-bottom:1px solid #EFEFF1; vertical-align:top; font-size:15px; }
  .roadmap-row td:first-child { width:120px; color:#6E6E73; }
  .footer { color:#86868B; font-size:12px; margin-top:32px; text-align:center; }
  .cta { display:inline-block; padding:14px 28px; border-radius:980px; background:#0071E3; color:#fff; text-decoration:none; font-weight:500; }
  table { border-collapse: collapse; width: 100%; }
`;

export function renderUserEmail(input: AssessmentInput, result: AssessmentResult): { subject: string; html: string } {
  const t = getDict(input.lang);
  const insights = buildInsights(input, result.category);
  const subject = t.email.user.subject;

  const strengthsList = insights.strengths.map((s) => `<li>${escapeHtml(s)}</li>`).join('');
  const growthList = insights.growth.map((s) => `<li>${escapeHtml(s)}</li>`).join('');
  const quickWinsList = insights.quickWins.map((s) => `<li>${escapeHtml(s)}</li>`).join('');
  const roadmapRows = insights.roadmap
    .map(
      (r) =>
        `<tr class="roadmap-row"><td>${escapeHtml(r.label)}</td><td>${r.items.map(escapeHtml).join('<br>')}</td></tr>`,
    )
    .join('');

  const html = `<!doctype html>
<html lang="${input.lang}"><head><meta charset="utf-8"><title>${escapeHtml(subject)}</title>
<style>${BASE_STYLE}</style></head>
<body>
  <div class="wrap">
    <div class="card">
      <span class="pill">${escapeHtml(t.result.category[result.category])}</span>
      <h1 style="margin-top:24px;">${escapeHtml(format(t.email.user.greeting, { name: input.name }))}</h1>
      <p class="muted">${escapeHtml(format(t.email.user.intro, { company: input.company }))}</p>

      <div style="margin:32px 0; text-align:center;">
        <div class="score">${result.score}</div>
        <div class="metric-label">${escapeHtml(t.result.scoreLabel)}</div>
      </div>

      <table role="presentation" cellpadding="0" cellspacing="0">
        <tr>
          <td style="padding-right:8px; width:33%"><div class="metric"><div class="metric-value">${fmt(result.hoursSavedPerYear, input.lang)}</div><div class="metric-label">${escapeHtml(t.result.metrics.hours)}</div></div></td>
          <td style="padding:0 4px; width:33%"><div class="metric"><div class="metric-value">$${fmt(result.moneySavedPerYearUsd, input.lang)}</div><div class="metric-label">${escapeHtml(t.result.metrics.money)}</div></div></td>
          <td style="padding-left:8px; width:33%"><div class="metric"><div class="metric-value">${result.weeksToFirstResults}</div><div class="metric-label">${escapeHtml(t.result.metrics.weeks)}</div></div></td>
        </tr>
      </table>

      ${strengthsList ? `<h2>${escapeHtml(t.email.user.strengthsHeading)}</h2><ul>${strengthsList}</ul>` : ''}
      ${growthList ? `<h2>${escapeHtml(t.email.user.growthHeading)}</h2><ul>${growthList}</ul>` : ''}
      ${quickWinsList ? `<h2>${escapeHtml(t.email.user.quickWinsHeading)}</h2><ul>${quickWinsList}</ul>` : ''}

      <h2>${escapeHtml(t.email.user.roadmapHeading)}</h2>
      <table role="presentation" cellpadding="0" cellspacing="0">${roadmapRows}</table>

      <h2>${escapeHtml(t.email.user.forecastHeading)}</h2>
      <p>${escapeHtml(format(t.email.user.forecastHours, { hours: fmt(result.hoursSavedPerYear, input.lang) }))}</p>
      <p>${escapeHtml(format(t.email.user.forecastMoney, { money: fmt(result.moneySavedPerYearUsd, input.lang) }))}</p>

      <h2>${escapeHtml(t.email.user.ctaHeading)}</h2>
      <p>${escapeHtml(t.email.user.ctaBody)}</p>
      <p style="margin-top:24px;"><a class="cta" href="mailto:info@asifibrahimov.com">info@asifibrahimov.com</a></p>

      <p class="footer">${escapeHtml(t.email.user.signature)}</p>
    </div>
  </div>
</body></html>`;

  return { subject, html };
}

export function renderOwnerEmail(input: AssessmentInput, result: AssessmentResult): { subject: string; html: string } {
  const t = getDict(input.lang);
  const products = result.recommendations
    .map(
      (p) =>
        `<tr><td style="padding:8px 0;">${escapeHtml((t.products as Record<string, string>)[p.key] ?? p.key)}</td><td style="padding:8px 0; text-align:right; color:#6E6E73;">$${fmt(p.priceMinUsd, input.lang)} – $${fmt(p.priceMaxUsd, input.lang)}</td></tr>`,
    )
    .join('');

  const subject = format(t.email.owner.subject, {
    company: input.company,
    category: t.result.category[result.category],
    score: result.score,
  });

  const a = input.answers;
  function ans(key: string, value: string | number): string {
    return `<tr><td style="padding:6px 0; color:#6E6E73; width:55%;">${escapeHtml(key)}</td><td style="padding:6px 0; text-align:right;">${escapeHtml(String(value))}</td></tr>`;
  }
  const sysLabel = (k: string) => (t.questions.q3_systems.options as Record<string, string>)[k] ?? k;
  const lossLabel = (k: string) => (t.questions.q5_time_loss.options as Record<string, string>)[k] ?? k;

  const answersRows = [
    ans(t.intake.size, t.intake.sizes[input.size]),
    ans(t.intake.industry, t.intake.industries[input.industry]),
    ans(t.questions.q1_digitization.title, String(a.q1_digitization)),
    ans(t.questions.q2_routine.title, t.questions.q2_routine.options[a.q2_routine]),
    ans(t.questions.q3_systems.title, a.q3_systems.map(sysLabel).join(', ')),
    ans(t.questions.q4_ai.title, t.questions.q4_ai.options[a.q4_ai]),
    ans(t.questions.q5_time_loss.title, a.q5_time_loss.map(lossLabel).join(', ') || '—'),
    ans(t.questions.q6_routine_hours.title, t.questions.q6_routine_hours.options[a.q6_routine_hours]),
    ans(t.questions.q7_budget.title, t.questions.q7_budget.options[a.q7_budget]),
    ans(t.questions.q8_team.title, t.questions.q8_team.options[a.q8_team]),
    ans(t.questions.q9_data.title, t.questions.q9_data.options[a.q9_data]),
    ans(t.questions.q10_goal.title, t.questions.q10_goal.options[a.q10_goal]),
  ].join('');

  const html = `<!doctype html>
<html lang="${input.lang}"><head><meta charset="utf-8"><title>${escapeHtml(subject)}</title>
<style>${BASE_STYLE}</style></head>
<body>
  <div class="wrap">
    <div class="card">
      <span class="pill">${escapeHtml(t.result.category[result.category])} · ${result.score}/100</span>
      <h1 style="margin-top:24px;">${escapeHtml(input.company)}</h1>
      <p class="muted">${escapeHtml(input.name)} · <a href="mailto:${escapeHtml(input.email)}">${escapeHtml(input.email)}</a></p>
      <p class="muted">${escapeHtml(t.intake.sizes[input.size])} · ${escapeHtml(t.intake.industries[input.industry])}</p>

      <h2>${escapeHtml(t.email.owner.productsHeading)}</h2>
      <table role="presentation" cellpadding="0" cellspacing="0">${products || `<tr><td class="muted">—</td></tr>`}</table>

      <h2>${escapeHtml(t.email.owner.revenueHeading)}</h2>
      <table role="presentation" cellpadding="0" cellspacing="0">
        <tr>
          <td style="padding-right:8px;"><div class="metric"><div class="metric-value">$${fmt(result.revenue.minUsd, input.lang)}</div><div class="metric-label">${escapeHtml(t.email.owner.revenueMin)}</div></div></td>
          <td style="padding:0 4px;"><div class="metric"><div class="metric-value">$${fmt(result.revenue.realisticUsd, input.lang)}</div><div class="metric-label">${escapeHtml(t.email.owner.revenueRealistic)}</div></div></td>
          <td style="padding-left:8px;"><div class="metric"><div class="metric-value">$${fmt(result.revenue.maxUsd, input.lang)}</div><div class="metric-label">${escapeHtml(t.email.owner.revenueMax)}</div></div></td>
        </tr>
      </table>

      <h2>${escapeHtml(t.email.owner.readinessHeading)}</h2>
      <p><strong>${escapeHtml(t.email.owner.readiness[result.purchaseReadiness])}</strong></p>

      <h2>${escapeHtml(t.email.owner.nextStepHeading)}</h2>
      <p><strong>${escapeHtml(t.email.owner.nextStep[result.nextStep])}</strong></p>

      <h2>${escapeHtml(t.email.owner.answersHeading)}</h2>
      <table role="presentation" cellpadding="0" cellspacing="0">${answersRows}</table>
    </div>
  </div>
</body></html>`;

  return { subject, html };
}
