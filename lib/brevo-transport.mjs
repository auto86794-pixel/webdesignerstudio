import nodemailer from 'nodemailer';

const clean = value => typeof value === 'string' ? value.trim() : '';
const emailPattern = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/u;
const ports = [587, 465, 2525];

export function getBrevoConfig(env = process.env) {
  const transport = clean(env.BREVO_TRANSPORT) || 'api';
  const apiKey = clean(env.BREVO_API_KEY);
  const sender = clean(env.BREVO_SENDER_EMAIL);
  const receiver = clean(env.BREVO_TO_EMAIL);
  const smtpLogin = clean(env.BREVO_SMTP_LOGIN);
  const smtpKey = clean(env.BREVO_SMTP_KEY);
  const port = Number(clean(env.BREVO_SMTP_PORT) || '587');
  const configured = transport === 'api' ? Boolean(apiKey) : transport === 'smtp' ? Boolean(smtpLogin && smtpKey && ports.includes(port)) : false;
  return { transport, apiKey, sender, receiver, smtpLogin, smtpKey, port,
    ready: Boolean(configured && emailPattern.test(sender) && emailPattern.test(receiver)) };
}

// Await acceptance before responding; never reuse an SMTP connection across invocations.
// TLS is mandatory on every supported port; server identity validation remains enabled.
export async function sendSmtpEmail(config, { subject, textContent, replyTo, attachments }, createTransport = nodemailer.createTransport) {
  const transporter = createTransport({
    host: 'smtp-relay.brevo.com', port: config.port, secure: config.port === 465,
    requireTLS: config.port !== 465, pool: false,
    auth: { user: config.smtpLogin, pass: config.smtpKey },
    connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 10000,
    logger: false, debug: false,
  });
  try {
    const result = await transporter.sendMail({
      from: { name: 'Webdesigner Studio', address: config.sender },
      to: [{ address: config.receiver }],
      ...(replyTo ? { replyTo: { name: replyTo.name, address: replyTo.email } } : {}),
      subject, text: textContent,
      ...(attachments ? {attachments} : {}),
      disableFileAccess: true, disableUrlAccess: true,
    });
    return { accepted: Array.isArray(result.accepted) && result.accepted.length === 1 && (!Array.isArray(result.rejected) || result.rejected.length === 0) };
  } finally {
    transporter.close?.();
  }
}

export function smtpDiagnostic(error) {
  const status = Number(error?.responseCode);
  const code = typeof error?.code === 'string' && /^[A-Z0-9_]{1,30}$/.test(error.code) ? error.code : 'SMTP_ERROR';
  const category = code === 'EAUTH' || [530, 534, 535].includes(status) ? 'smtp_authentication' : ['ETIMEDOUT', 'ECONNECTION', 'ESOCKET', 'EDNS'].includes(code) ? 'smtp_connection' : 'smtp_rejection';
  return { category, code, ...(Number.isInteger(status) && status >= 400 && status <= 599 ? { status } : {}) };
}
