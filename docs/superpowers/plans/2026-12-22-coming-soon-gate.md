# Coming-soon gate Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Block the marketing site behind a RecXchange 2.0 popup that captures sign-ups.

**Architecture:** `SiteGate` in the root layout makes the site inert and renders the dialog. The form posts to `/api/waitlist`, which stores and/or emails the sign-up.

**Tech Stack:** Next.js 16, React 19, Tailwind, Supabase REST, SendGrid. No new dependencies.

**Spec:** docs/superpowers/specs/2026-12-22-coming-soon-gate-design.md

## Review Focus
- Same email twice: success, no second notification.
- Database down or missing: falls back to email; error only if both fail.
- Short phone screens: the whole form can be scrolled to.
- Keyboard: Tab and Escape never reach the page underneath.
- Navigating from a legal page to a normal page: the gate returns.

### Task 1: Sign-up API
Files: `lib/waitlist.ts`, `app/api/waitlist/route.ts`, `middleware.ts`, `supabase/migrations/20261222_waitlist.sql`, `__tests__/api/waitlist.test.ts`
- [x] `parseSignup(body: unknown): { data: Signup } | { error: string }`, `storeSignup(s: Signup): Promise<'stored' | 'duplicate' | 'unconfigured' | 'failed'>`
- [x] Tests: validation, honeypot, duplicate, fallback, both failing

### Task 2: Gate and form
Files: `components/coming-soon/SiteGate.tsx`, `components/coming-soon/WaitlistForm.tsx`, `app/layout.tsx`, `.env.example`
- [x] Browser checks at desktop and phone sizes for each Review Focus line

### Task 3: Database (waiting on owner)
- [ ] Create the RecXchange Supabase project, apply the migration, set the two variables in Vercel, submit a test sign-up
