import { timingSafeEqual } from 'node:crypto';

import { getBrevoConfig, sendSmtpEmail, smtpDiagnostic } from './brevo-transport.mjs';

export function authorizeTest(configured, supplied, now = Date.now()) {
  const match = /^(\d{13})\.([a-f0-9]{64})$/.exec(configured || '');
  if (!match || typeof supplied !== 'string' || !/^Bearer \d{13}\.[a-f0-9]{64}$/.test(supplied)) return false;
  const expires = Number(match[1]);
  if (!Number.isSafeInteger(expires) || expires <= now || expires - now > 24 * 60 * 60 * 1000) return false;
  const expected = 'Bearer ' + configured;
  if (supplied.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(expected), Buffer.from(supplied));
}

export function getTestConfig(env = process.env) {
  return getBrevoConfig(env);
}

export function providerDiagnostic(status, payload, config = {}) {
  const raw = typeof payload?.message === 'string' ? payload.message : '';
  const lower = raw.toLowerCase();
  let category = 'provider_rejection';
  if (/unrecogni[sz]ed ip|unauthori[sz]ed ip|ip address|ip.*(?:blocked|whitelist|not authori[sz]ed)/.test(lower)) category = 'ip_not_authorized';
  else if (/api key.*(?:invalid|not found|missing|revoked|expired)|key not found|invalid (?:api )?key|not valid.*key|missing api key/.test(lower)) category = 'api_key_invalid';
  else if (/permission|access denied for resource|insufficient.*scope/.test(lower)) category = 'permission_denied';
  else if (/sender|sending domain/.test(lower)) category = 'sender_issue';
  else if (status === 401) category = 'authentication_or_ip';
  else if (status === 403) category = 'forbidden';
  // Only for the already-authorized diagnostic endpoint. Redact configured secrets,
  // email addresses and typical API/SMTP credentials before returning any excerpt.
  let message = raw;
  for (const secret of [config.apiKey, config.sender, config.receiver]) {
    if (typeof secret === 'string' && secret) message = message.split(secret).join('[redacted]');
  }
  message = message.replace(/xkeysib-[A-Za-z0-9._-]+/gi, '[redacted]')
    .replace(/xsmtpsib-[A-Za-z0-9._-]+/gi, '[redacted]')
    .replace(/[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+/g, '[email]')
    .replace(/[\x00-\x1f\x7f]/g, ' ')
    .slice(0, 320);
  const code = typeof payload?.code === 'string' && /^[a-zA-Z0-9_-]{1,60}$/.test(payload.code) ? payload.code : '';
  return { category, code, message };
}

export async function sendTestEmail(config, fetcher = fetch, smtpSender = sendSmtpEmail) {
  if (config.transport === 'smtp') {
    try {
      const result = await smtpSender(config, {
        subject: '[TESZT] Webdesigner Studio – Brevo SMTP ellenőrzés',
        textContent: 'Ez egy automatikus SMTP-tesztüzenet, nem valódi ügyfélmegkeresés, nem tartalmaz ügyféladatokat.\nIdőpont (UTC): ' + new Date().toISOString(),
      });
      return result.accepted ? { accepted: true, transport: 'smtp' } : { accepted: false, diagnostic: { category: 'smtp_rejection', code: 'NOT_ACCEPTED' } };
    } catch (error) {
      return { accepted: false, diagnostic: smtpDiagnostic(error) };
    }
  }
  const response = await fetcher('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': config.apiKey, 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      sender: { name: 'Webdesigner Studio', email: config.sender },
      to: [{ email: config.receiver }],
      subject: '[TESZT] Webdesigner Studio – Brevo ellenőrzés',
      textContent: 'Ez egy automatikus, előre meghatározott tesztüzenet a webdesignerstudio.hu ajánlatkérő e-mail-küldésének ellenőrzéséhez.\n\nNem valódi ügyfélmegkeresés, nem tartalmaz ügyféladatokat.\n\nIdőpont (UTC): ' + new Date().toISOString(),
    }),
    signal: AbortSignal.timeout(10000),
    cache: 'no-store',
  });
  if (response.status === 201) return { accepted: true, status: 201 };
  let payload = {};
  try { payload = await response.json(); } catch {}
  return { accepted: false, status: response.status, diagnostic: providerDiagnostic(response.status, payload, config) };
}
