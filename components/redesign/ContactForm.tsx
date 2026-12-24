'use client';

import { useState, type FormEvent } from 'react';
import { SUPPORT_EMAIL } from '@/lib/redesign/site';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const inputClasses =
  'w-full rounded-lg border border-rx-control bg-rx-surface px-4 py-3 text-base text-rx-ink placeholder:text-rx-soft';

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string>('');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(
          typeof json.error === 'string'
            ? json.error
            : 'Something went wrong. Please try again.'
        );
      }
      setStatus('sent');
      form.reset();
    } catch (err) {
      setStatus('error');
      setError(
        err instanceof Error
          ? err.message
          : `Something went wrong. Please email ${SUPPORT_EMAIL} directly.`
      );
    }
  }

  if (status === 'sent') {
    return (
      <div
        className="bg-rx-mint rounded-xl p-8 text-center"
        role="status"
        aria-live="polite"
      >
        <p className="text-2xl mb-2" aria-hidden="true">
          ✓
        </p>
        <h3 className="text-lg font-bold text-rx-ink mb-2">Message sent</h3>
        <p className="text-sm text-rx-soft">
          Thanks - we&apos;ve got it. We reply to everything, usually within
          one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="border border-rx-hairline bg-rx-surface rounded-xl p-6 sm:p-8 space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-sm font-semibold text-rx-ink"
          >
            Name
          </label>
          <input
            id="contact-name"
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
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-sm font-semibold text-rx-ink"
          >
            Email
          </label>
          <input
            id="contact-email"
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

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-company"
            className="mb-1.5 block text-sm font-semibold text-rx-ink"
          >
            Company <span className="text-rx-soft">(optional)</span>
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            maxLength={160}
            autoComplete="organization"
            className={inputClasses}
            placeholder="Company name"
          />
        </div>
        <div>
          <label
            htmlFor="contact-reason"
            className="mb-1.5 block text-sm font-semibold text-rx-ink"
          >
            I&apos;m contacting you as
          </label>
          <select
            id="contact-reason"
            name="reason"
            className={inputClasses}
            defaultValue="recruiter"
          >
            <option value="recruiter">A recruiter</option>
            <option value="employer">An employer hiring for a role</option>
            <option value="other">Something else</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-sm font-semibold text-rx-ink"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          maxLength={5000}
          className={inputClasses}
          placeholder="Tell us about your role, your question, or your desk…"
        />
      </div>

      {/* Honeypot - hidden from real users, bots fill it in */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {status === 'error' && (
        <p className="text-sm text-rx-error" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="rx2-btn w-full"
      >
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
    </form>
  );
}
