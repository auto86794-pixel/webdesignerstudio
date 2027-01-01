import { createHash } from 'node:crypto';
import { getContactConfig, validateContact, sendContact } from '../../../lib/contact.mjs';

import { studioConfig } from '../../../lib/studio-config.mjs';
import { insertLead, setDelivery } from '../../../lib/studio-db.mjs';
import { deliverLead } from '../../../lib/studio-intake.mjs';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 45;

const attempts = new Map();
const WINDOW = 10 * 60 * 1000;
const LIMIT = 5;

function allowedRate(headers) {
  const raw = headers.get('x-vercel-forwarded-for') || headers.get('x-forwarded-for') || 'unknown';
  const key = createHash('sha256').update(raw.split(',')[0].trim()).digest('hex');
  const now = Date.now();
  for (const [k, item] of attempts) if (item.until <= now) attempts.delete(k);
  if (attempts.size >= 3000 && !attempts.has(key)) return false;
  const item = attempts.get(key) || { count: 0, until: now + WINDOW };
  if (item.count >= LIMIT) return false;
  item.count += 1;
  attempts.set(key,item);
  return true;
}

function reply(status, message, ok = false) {
  return Response.json({ ok, message }, { status, headers: { 'Cache-Control': 'no-store' } });
}

export async function POST(request) {
  const config = getContactConfig();
  if (!config.ready) return reply(503, 'Az online ajánlatkérés jelenleg nem érhető el. Kérjük, keressen minket Facebookon.');
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  try {
    const parsedOrigin = new URL(origin || '');
    if (parsedOrigin.host !== host || !['https:', 'http:'].includes(parsedOrigin.protocol)) return reply(403, 'A kérés nem engedélyezett.');
  } catch { return reply(403, 'A kérés nem engedélyezett.'); }
  if (!(request.headers.get('content-type') || '').toLowerCase().startsWith('application/json')) return reply(415, 'Érvénytelen adatformátum.');
  if (Number(request.headers.get('content-length') || '0') > 12000) return reply(413, 'Túl hosszú kérés.');
  if (!allowedRate(request.headers)) return reply(429, 'Túl sok próbálkozás. Kérjük, próbálkozzon később.');
  let raw;
  try {
    const body = await request.text();
    if (body.length > 8000 || new TextEncoder().encode(body).length > 12000) return reply(413, 'Túl hosszú kérés.');
    raw = JSON.parse(body);
  } catch { return reply(400, 'Érvénytelen adatok.'); }
  const validated = validateContact(raw);
  if (validated.error) return reply(400, validated.error);
  const {accepted,stored} = await deliverLead(validated.value, config, {storageEnabled:studioConfig().storageEnabled,insertLead,setDelivery,sendContact});
  if (accepted || stored) return reply(200, 'Köszönjük! Az ajánlatkérés megérkezett. Hamarosan felvesszük Önnel a kapcsolatot.', true);
  return reply(502, 'Az üzenetet nem sikerült elküldeni. Kérjük, próbálkozzon újra vagy írjon közvetlenül e-mailt.');
}
