import * as yup from 'yup';
import { site } from '@/config/site';
import { type Locale, localeInfo, locales } from '@/i18n/config';
import en from '@/i18n/en';
import { contactSchema } from '@/lib/contact';

const requestSchema = contactSchema(en.contact.errors).shape({
  // The language the visitor was reading, so the answer can be in the same one.
  language: yup.string().oneOf([...locales]).default('en'),
  interests: yup.array().of(yup.string().max(60).defined()).max(20).default([]),
  // Hidden from people, so only bots fill it in.
  leave_empty: yup.string().default(''),
});

export async function POST(request: Request) {
  let data;
  try {
    data = await requestSchema.validate(await request.json());
  } catch {
    return Response.json({ error: 'Please check the form and try again.' }, { status: 400 });
  }
  // Bots get the normal answer, so they don't learn to leave the field empty.
  if (data.leave_empty) {
    console.warn('Contact form: ignored a message that filled the hidden field.');
    return Response.json({ ok: true });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error('Contact form: RESEND_API_KEY is not set, so the message was not sent.');
    return Response.json({ error: 'not configured' }, { status: 503 });
  }

  const { name, email, company, message, interests, language } = data;
  const oneLine = (text: string) => text.replace(/\s+/g, ' ');
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        // onboarding@resend.dev delivers only to the address of the Resend account.
        // After verifying the domain in Resend, set CONTACT_FROM to an address on it.
        from: process.env.CONTACT_FROM || `${site.name} website <onboarding@resend.dev>`,
        to: [process.env.CONTACT_TO || site.email],
        reply_to: email,
        subject: oneLine(`New project message from ${name}${company ? `, ${company}` : ''}`),
        text: [
          `Name: ${name}`,
          `Company: ${company || 'not given'}`,
          `Email: ${email}`,
          `Language: ${localeInfo[language as Locale].name}`,
          `Interested in: ${interests.join(', ') || 'not selected'}`,
          '',
          message,
        ].join('\n'),
      }),
    });
    if (!response.ok) throw new Error(`Resend answered ${response.status}: ${await response.text()}`);
  } catch (error) {
    console.error('Contact form: sending failed.', error);
    return Response.json({ error: 'sending failed' }, { status: 502 });
  }
  return Response.json({ ok: true });
}
