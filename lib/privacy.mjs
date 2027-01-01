const text = value => typeof value === 'string' ? value.trim() : '';

import { SITE_URL } from './site.mjs';
export { SITE_URL };
export const PRIVACY_PATH = '/adatkezeles';
export const PRIVACY_URL = SITE_URL + PRIVACY_PATH;

export function getPrivacyConfig(env = process.env) {
  const name = text(env.CONTACT_CONTROLLER_NAME);
  const address = text(env.CONTACT_CONTROLLER_ADDRESS);
  const email = text(env.CONTACT_CONTROLLER_EMAIL);
  const retention = text(env.CONTACT_RETENTION);
  const transfers = text(env.CONTACT_TRANSFER_NOTICE);
  const approved = text(env.CONTACT_PRIVACY_APPROVED).toLowerCase() === 'true';
  const complete = Boolean(name && address && /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) && retention && transfers);
  return { name, address, email, retention, transfers, approved, complete, ready: complete && approved };
}
