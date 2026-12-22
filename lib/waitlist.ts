/** Validation and storage for the RecXchange 2.0 launch list (server only). */

const ROLES = ['recruiter', 'employer', 'other'] as const;
export type SignupRole = (typeof ROLES)[number];

export interface Signup {
  name: string;
  email: string;
  role: SignupRole;
  interest: string | null;
  consent: true;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Control characters become spaces, so nothing can inject email headers. */
function clean(value: unknown): string {
  if (typeof value !== 'string') return '';
  // eslint-disable-next-line no-control-regex
  return value.replace(/[\u0000-\u001F\u007F]+/g, ' ').trim();
}

export function parseSignup(
  body: unknown
): { data: Signup } | { error: string } {
  const b = (body && typeof body === 'object' ? body : {}) as Record<
    string,
    unknown
  >;
  const name = clean(b.name);
  const email = clean(b.email).toLowerCase();
  const interest = clean(b.interest);

  if (!name || name.length > 120) return { error: 'Please enter your name.' };
  if (email.length > 254 || !EMAIL_RE.test(email)) {
    return { error: 'Please enter a valid email address.' };
  }
  if (interest.length > 1000) {
    return { error: 'Please keep your message under 1,000 characters.' };
  }
  if (b.consent !== true) {
    return { error: 'Please tick the box so we can email you updates.' };
  }

  return {
    data: {
      name,
      email,
      role: ROLES.includes(b.role as SignupRole)
        ? (b.role as SignupRole)
        : 'other',
      interest: interest || null,
      consent: true,
    },
  };
}

export async function storeSignup(
  signup: Signup
): Promise<'stored' | 'duplicate' | 'unconfigured' | 'failed'> {
  const url = process.env.WAITLIST_SUPABASE_URL;
  const key = process.env.WAITLIST_SUPABASE_KEY;
  if (!url || !key) return 'unconfigured';

  try {
    const res = await fetch(`${url}/rest/v1/waitlist_signups`, {
      method: 'POST',
      headers: {
        apikey: key,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify(signup),
      signal: AbortSignal.timeout(5000),
    });
    if (res.ok) return 'stored';
    if (res.status === 409) return 'duplicate';
    console.error('[waitlist] database rejected sign-up:', res.status);
  } catch (err) {
    console.error('[waitlist] database unreachable:', err);
  }
  return 'failed';
}
