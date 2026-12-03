import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { contactSchema, getFieldErrors } from '@/utils/contactSchema';

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    console.error('Contact form is missing environment variables.');
    return NextResponse.json(
      { ok: false, error: 'Email service is not configured.' },
      { status: 500 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request body.' },
      { status: 400 },
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, fieldErrors: getFieldErrors(parsed.error) },
      { status: 400 },
    );
  }

  const { name, email, message, website } = parsed.data;

  if (website) {
    return NextResponse.json({ ok: true });
  }

  const resend = new Resend(apiKey);

  const { error } = await resend.emails.send({
    from: `Portfolio contact <${from}>`,
    to: [to],
    replyTo: email,
    subject: `New message from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
  });

  if (error) {
    console.error('Resend error:', error);
    return NextResponse.json(
      { ok: false, error: 'Could not send your message. Please try again.' },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}
