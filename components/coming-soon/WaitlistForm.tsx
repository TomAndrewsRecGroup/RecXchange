'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import { SUPPORT_EMAIL } from '@/lib/redesign/site';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const inputClasses =
  'w-full rounded-xl border border-[var(--rx-line)] bg-white/[0.04] px-4 py-3 text-base sm:text-sm text-white placeholder:text-[var(--rx-faint)] focus:border-[var(--rx-violet)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--rx-violet)] transition-colors';
const labelClasses = 'mb-1.5 block text-sm font-semibold text-white';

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
        className="glass rounded-2xl p-8 text-center focus:outline-none"
      >
        <p className="mb-2 text-3xl font-bold text-[var(--rx-live)]" aria-hidden="true">
          ✓
        </p>
        <h3 className="mb-2 text-lg font-bold text-white">
          You&apos;re on the list
        </h3>
        <p className="text-sm text-[var(--rx-muted)]">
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
              <span className="block rounded-xl border border-[var(--rx-line)] bg-white/[0.04] px-2 py-3 text-center text-sm font-semibold text-[var(--rx-muted)] transition-colors hover:text-white peer-checked:border-[var(--rx-violet)] peer-checked:bg-[#8b5cf6]/20 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--rx-cyan)]">
                {r.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <section aria-labelledby="sneak-peek" className="glass rounded-xl p-4">
        <h3
          id="sneak-peek"
          className="mb-3 text-xs font-bold uppercase tracking-[0.22em] grad-text"
        >
          Sneak Peek
        </h3>
        <ul className="grid gap-x-4 gap-y-2.5 sm:grid-cols-2">
          {SNEAK_PEEK.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-sm leading-snug text-[var(--rx-text)]"
            >
              <Check
                size={16}
                aria-hidden="true"
                className="mt-0.5 flex-shrink-0 text-[var(--rx-cyan)]"
              />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-[var(--rx-muted)]">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-0.5 h-5 w-5 flex-shrink-0 accent-[#8b5cf6]"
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
        <p className="text-sm text-red-400" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex w-full items-center justify-center rounded-xl bg-[linear-gradient(100deg,#8b5cf6,#3b82f6_55%,#22d3ee)] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_2px_16px_rgba(139,92,246,0.4)] transition-all hover:shadow-[0_2px_24px_rgba(59,130,246,0.55)] disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none"
      >
        {status === 'sending' ? 'Adding you…' : 'Keep me posted'}
      </button>
    </form>
  );
}
