import nodemailer from 'nodemailer';

import { env } from '../config.js';

const transport = env.SMTP_URL ? nodemailer.createTransport(env.SMTP_URL, { from: env.MAIL_FROM }) : null;

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** Fire and forget: a mail outage must not block sign-up. Never sends the password. */
export function sendWelcome(to: string, name: string) {
  if (!transport) return;
  transport
    .sendMail({
      to,
      subject: 'Вы зарегистрировались в Fridge',
      html: `<h2>Здравствуйте, ${escape(name)}!</h2><p>Аккаунт для ${escape(to)} создан. Войдите, чтобы открыть свой холодильник.</p><p>Письмо не требует ответа.</p>`,
    })
    .catch((err: unknown) => console.error('Welcome email failed', err));
}
