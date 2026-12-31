export function getContactMode(env = process.env) {
  return env.CONTACT_MODE === 'brevo' ? 'brevo' : 'email';
}

export const PUBLIC_EMAIL = 'infowebstudiox@gmail.com';

export function makeEmailDraft(data, recipient = PUBLIC_EMAIL) {
  const clean = v => typeof v === 'string' ? v.trim() : '';
  const subject = 'Ajánlatkérés – ' + clean(data.project);
  const body = [
    'Tisztelt Webdesigner Studio!',
    '',
    'Szeretnék ajánlatot kérni az alábbi projekthez.',
    '',
    'Név: ' + clean(data.name),
    'E-mail: ' + (clean(data.email) || 'A feladó e-mail-címe'),
    'Telefonszám: ' + (clean(data.phone) || 'Nincs megadva'),
    'Projekt típusa: ' + clean(data.project),
    '',
    'Projektleírás:',
    clean(data.message),
    '',
    'Üdvözlettel:',
    clean(data.name),
  ].join('\n');
  return { subject, body, mailto: 'mailto:' + recipient + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body) };
}
