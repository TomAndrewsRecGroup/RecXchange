import { NextRequest, NextResponse } from 'next/server';
import sgMail from '@sendgrid/mail';
import { SUPPORT_EMAIL } from '@/lib/redesign/site';
import { parseSignup, storeSignup, type Signup } from '@/lib/waitlist';

const FROM_EMAIL = 'hello@recxchange.io';

async function notify(signup: Signup): Promise<boolean> {
  if (!process.env.SENDGRID_API_KEY) return false;
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
  try {
    await sgMail.send({
      to: SUPPORT_EMAIL,
      from: { email: FROM_EMAIL, name: 'RecXchange Website' },
      replyTo: { email: signup.email, name: signup.name },
      subject: `[RecXchange 2.0] New sign-up - ${signup.name}`,
      text: [
        `Name: ${signup.name}`,
        `Email: ${signup.email}`,
        `Role: ${signup.role}`,
        `Wants to see: ${signup.interest ?? '-'}`,
        'Agreed to email updates: yes',
      ].join('\n'),
    });
    return true;
  } catch (err) {
    console.error('[waitlist] notification failed:', err);
    return false;
  }
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }

  // Honeypot: accept and drop bot submissions
  const trap = (body as { website?: unknown } | null)?.website;
  if (typeof trap === 'string' && trap.trim() !== '') {
    return NextResponse.json({ ok: true });
  }

  const parsed = parseSignup(body);
  if ('error' in parsed) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const stored = await storeSignup(parsed.data);
  if (stored === 'duplicate') return NextResponse.json({ ok: true });

  // Without a working database, the email is the only record of the sign-up.
  const emailed = await notify(parsed.data);
  if (stored !== 'stored' && !emailed) {
    return NextResponse.json(
      {
        error: `We couldn't add you just now. Please try again, or email ${SUPPORT_EMAIL}.`,
      },
      { status: 503 }
    );
  }
  return NextResponse.json({ ok: true });
}
