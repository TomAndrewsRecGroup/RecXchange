'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import { SUPPORT_EMAIL } from '@/lib/redesign/site';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const inputClasses =
  'w-full rounded-lg border border-rx-control bg-rx-surface px-4 py-3 text-base text-rx-ink placeholder:text-rx-soft';
const labelClasses = 'mb-1.5 block text-sm font-semibold text-rx-ink';

const ROLES = [
  { value: 'recruiter', label: 'Recruiter' },
  { value: 'employer', label: 'Employer' },
  { value: 'other', label: 'Other' },
];

const SNEAK_PEEK = [
  'Split Fees with other Recruiters',
  'Direct Roles sent to you to work on',
  'Referral Platform',
  'External Licences',
];

export default function WaitlistForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const sentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === 'sent') sentRef.current?.focus();
  }, [status]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...Object.fromEntries(data.entries()),
          consent: data.get('consent') === 'on',
        }),
      });
      if (res.ok) {
        setStatus('sent');
        return;
      }
      const json = await res.json().catch(() => ({}));
      setError(
        res.status === 429
          ? 'Too many attempts. Please wait a minute and try again.'
          : json.error || 'Something went wrong. Please try again.'
      );
    } catch {
      setError(
        `We couldn't reach the server. Check your connection and try again, or email ${SUPPORT_EMAIL}.`
      );
    }
    setStatus('error');
  }

  if (status === 'sent') {
    return (
      <div
        ref={sentRef}
        tabIndex={-1}
        role="status"
        className="rounded-xl bg-rx-mint p-8 text-center focus:outline-none"
      >
        <p className="mb-2 text-3xl font-bold text-rx-success" aria-hidden="true">
          ✓
        </p>
        <h3 className="mb-2 text-lg font-bold text-rx-ink">
          You&apos;re on the list
        </h3>
        <p className="text-base text-rx-ink">
          Thanks for signing up. We&apos;ll email you as RecXchange 2.0 takes
          shape.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="waitlist-name" className={labelClasses}>
            Name
          </label>
          <input
            id="waitlist-name"
            name="name"
            type="text"
            required
            maxLength={120}
            autoComplete="name"
            className={inputClasses}
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="waitlist-email" className={labelClasses}>
            Email
          </label>
          <input
            id="waitlist-email"
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            className={inputClasses}
            placeholder="you@company.com"
          />
        </div>
      </div>

      <fieldset>
        <legend className={labelClasses}>I&apos;m a…</legend>
        <div className="grid grid-cols-3 gap-2">
          {ROLES.map((r, i) => (
            <label key={r.value} className="cursor-pointer">
              <input
                type="radio"
                name="role"
                value={r.value}
                defaultChecked={i === 0}
                className="peer sr-only"
              />
              <span className="block rounded-lg border border-rx-control bg-rx-surface px-2 py-3 text-center text-sm font-semibold text-rx-ink transition-colors hover:border-rx-petrol peer-checked:border-rx-petrol peer-checked:bg-rx-petrol peer-checked:text-rx-surface peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-rx-petrol">
                {r.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <section aria-labelledby="sneak-peek" className="rounded-xl bg-rx-petrol p-5 text-rx-surface">
        <h3
          id="sneak-peek"
          className="mb-3 text-lg font-extrabold"
        >
          Sneak Peek
        </h3>
        <ul className="grid gap-x-4 gap-y-2.5 sm:grid-cols-2">
          {SNEAK_PEEK.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-base leading-snug"
            >
              <Check
                size={18}
                aria-hidden="true"
                className="mt-0.5 flex-shrink-0 text-rx-coral"
              />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-rx-soft">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-0.5 h-5 w-5 flex-shrink-0 accent-[var(--rx-petrol)]"
        />
        <span>
          Email me updates about RecXchange 2.0. I can unsubscribe at any time.
        </span>
      </label>

      {/* Honeypot - hidden from real users, bots fill it in */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="waitlist-website">Website</label>
        <input
          id="waitlist-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {status === 'error' && (
        <p className="text-base font-semibold text-rx-error" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="rx2-btn w-full"
      >
        {status === 'sending' ? 'Adding you…' : 'Keep me posted'}
      </button>
    </form>
  );
}
