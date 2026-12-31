import { timingSafeEqual } from 'node:crypto';

const clean = value => typeof value === 'string' ? value.trim() : '';
const email = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/u;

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
  const apiKey = clean(env.BREVO_API_KEY);
  const sender = clean(env.BREVO_SENDER_EMAIL);
  const receiver = clean(env.BREVO_TO_EMAIL);
  return { apiKey, sender, receiver, ready: Boolean(apiKey && email.test(sender) && email.test(receiver)) };
}

export async function sendTestEmail(config, fetcher = fetch) {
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
  return { accepted: response.status === 201, status: response.status };
}
