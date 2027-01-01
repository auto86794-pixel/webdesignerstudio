import { authorizeTest, getTestConfig, sendTestEmail } from '../../../lib/contact-test.mjs';
import { getContactMode } from '../../../lib/contact-mode.mjs';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 45;

// Best effort single attempt per warm process; the expiring secret and
// fixed recipient prevent public use. No request payload is read.
let attempted = false;
function response(status, data) {
  return Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
}

export async function POST(request) {
  if (getContactMode() !== 'brevo' || !authorizeTest(process.env.CONTACT_TEST_TOKEN, request.headers.get('authorization'))) {
    return response(404, { ok: false, message: 'Not found' });
  }
  if (attempted) return response(409, { ok: false, message: 'Ebben a futásban már történt tesztküldési kísérlet.' });
  const conf = getTestConfig();
  if (!conf.ready) return response(503, { ok: false, message: 'A kiválasztott Brevo-küldési mód konfigurációja hiányos vagy érvénytelen.' });
  attempted = true;
  try {
    const result = await sendTestEmail(conf);
    if (!result.accepted) return response(502, { ok: false, message: 'A Brevo nem fogadta el a tesztlevelet.', providerStatus: result.status, diagnostic: result.diagnostic });
    return response(200, { ok: true, message: 'A Brevo elfogadta a TESZT üzenetet.', transport: conf.transport, ...(conf.transport === 'api' ? { providerStatus: 201 } : {}) });
  } catch {
    return response(502, { ok: false, message: 'A Brevo-kérés nem fejeződött be ellenőrizhetően.' });
  }
}
