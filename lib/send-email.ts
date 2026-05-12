import sgMail from '@sendgrid/mail';

const OWNER_EMAIL = 'info@asifibrahimov.com';

let configured = false;
function ensureConfigured() {
  const apiKey = process.env.SENDGRID_API_KEY;
  if (!apiKey) throw new Error('SENDGRID_API_KEY is not set');
  if (!configured) {
    sgMail.setApiKey(apiKey);
    configured = true;
  }
}

function fromAddress() {
  return process.env.SENDGRID_FROM || 'AI Readiness <noreply@asifibrahimov.com>';
}

export async function sendUserEmail(to: string, subject: string, html: string) {
  ensureConfigured();
  await sgMail.send({
    to,
    from: fromAddress(),
    replyTo: OWNER_EMAIL,
    subject,
    html,
  });
}

export async function sendOwnerEmail(subject: string, html: string, leadEmail: string) {
  ensureConfigured();
  await sgMail.send({
    to: OWNER_EMAIL,
    from: fromAddress(),
    replyTo: leadEmail,
    subject,
    html,
  });
}
