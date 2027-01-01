import { projectTypes } from './project-types.mjs';
import { getPrivacyConfig, PRIVACY_PATH, PRIVACY_URL } from './privacy.mjs';
import { getContactMode } from './contact-mode.mjs';
import { getBrevoConfig, sendSmtpEmail } from './brevo-transport.mjs';

const emailPattern = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/u;
const clean = value => typeof value === 'string' ? value.trim() : '';

export function getContactConfig(env = process.env) {
  const config = getBrevoConfig(env);
  const privacy = getPrivacyConfig(env);
  return { ...config, privacyUrl: PRIVACY_URL, privacyLink: PRIVACY_PATH,
    ready: Boolean(config.ready && privacy.ready && getContactMode(env) === 'brevo') };
}

export function validateContact(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return { error: 'Érvénytelen adatok.' };
  if (clean(raw.companyWebsite)) return { error: 'Az űrlap nem küldhető el.' };
  const name = clean(raw.name);
  const email = clean(raw.email);
  const phone = clean(raw.phone);
  const project = clean(raw.project);
  const message = clean(raw.message);
  if (name.length < 2 || name.length > 100 || /[\r\n]/.test(name)) return { error: 'Kérjük, adja meg a nevét (2–100 karakter).' };
  if (email.length > 254 || !emailPattern.test(email)) return { error: 'Kérjük, adjon meg érvényes e-mail-címet.' };
  if (phone.length > 40 || (phone && !/^[+\d ()/.-]+$/.test(phone))) return { error: 'Kérjük, ellenőrizze a telefonszámot.' };
  if (!projectTypes.includes(project)) return { error: 'Kérjük, válassza ki a projekt típusát.' };
  if (message.length < 10 || message.length > 2000) return { error: 'A projektleírás 10–2000 karakter lehet.' };
  if (raw.consent !== true) return { error: 'Az adatkezelési nyilatkozat elfogadása szükséges.' };
  return { value: { name, email, phone, project, message } };
}

// The real transactional email API. Storage, if enabled, is handled separately by the intake route.
export async function sendContact(data, config, fetcher = fetch, smtpSender = sendSmtpEmail) {
  const time = new Date().toISOString();
  const textContent = [
    'Új ajánlatkérés érkezett a www.webdesignerstudio.hu weboldalról.',
    '',
    'Név: ' + data.name,
    'E-mail: ' + data.email,
    'Telefon: ' + (data.phone || 'Nincs megadva'),
    'Projekt típusa: ' + data.project,
    '',
    'Projektleírás:',
    data.message,
    '',
    'Adatkezelési hozzájárulás: megjelölve',
    'Tájékoztató: ' + config.privacyUrl,
    'Beküldés ideje (UTC): ' + time,
  ].join('\n');
  if (config.transport === 'smtp') {
    const result = await smtpSender(config, { subject: 'Új ajánlatkérés – ' + data.project, textContent, replyTo: { email: data.email, name: data.name } });
    return result.accepted === true;
  }
  const response = await fetcher('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'api-key': config.apiKey,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      sender: { name: 'Webdesigner Studio', email: config.sender },
      to: [{ email: config.receiver }],
      replyTo: { email: data.email, name: data.name },
      subject: 'Új ajánlatkérés – ' + data.project,
      textContent,
    }),
    signal: AbortSignal.timeout(10000),
    cache: 'no-store',
  });
  return response.status === 201; // Brevo accepted the transactional email.
}
