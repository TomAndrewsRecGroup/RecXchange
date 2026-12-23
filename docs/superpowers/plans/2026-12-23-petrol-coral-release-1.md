# Petrol and Coral Release 1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Put everything visitors can see today (popup, legal pages, cookie banner, error pages, share image, icons) into the petrol and coral look.

**Architecture:** New CSS tokens and Tailwind `rx-*` colours sit beside the old ones, so pages behind the popup are untouched. New surfaces carry the `rx2` class, which sets font, colour and focus ring. Legal pages share one small set of components.

**Tech Stack:** Next.js 16 App Router, Tailwind 3, next/font, Jest.

**Spec:** docs/superpowers/specs/2026-12-23-petrol-coral-rebrand-design.md

**Execution:** native, in session. Tom approved the design and said to start.

## Global Constraints
- Colour values exactly as in the spec table. `--rx-hairline` is ink at 14%.
- Coral never carries white text and is never text on a light background.
- No gradients, glows, glass or neon on converted surfaces. No shadow above 8% opacity.
- No change to copy, URLs, metadata text, structured data, form behaviour or consent behaviour.
- Pages behind the popup keep their current look until release 2.

## Review Focus
- Popup opened on a small phone: scrolls to the submit button, no sideways scroll.
- Server error on submit: message readable, typed input kept.
- Legal page opened directly: no dark strip, old menu or moving background visible.
- Keyboard user: focus ring visible on every control, including cookie toggles and radio choices.
- Popup turned off: the old site still works, with the converted legal pages inside it.

### Task 1: Tokens, font, logo files
**Files:** `app/globals.css`, `tailwind.config.ts`, `app/layout.tsx`, `public/brand/*`; test `__tests__/lib/brand-contrast.test.ts`
**Produces:** Tailwind colours `rx-{ground,surface,ink,soft,petrol,mint,coral,coral-hover,hairline,control,error,success}`, class `rx2`, `/brand/logo-petrol.png`, `/brand/icon-petrol.png`, `/brand/icon-app-512.png`, `/brand/icon-app-192.png`
- [x] Failing test: reads tokens from globals.css; text pairs at least 4.5, control border and focus ring at least 3
- [x] Add tokens; test passes; commit

### Task 2: Popup and form
**Files:** `components/coming-soon/SiteGate.tsx`, `WaitlistForm.tsx`, `app/layout.tsx`
**Produces:** `LegacyBackdrop` (moving background only when the popup is off and the page is not legal)
- [x] Restyle; solid ground backdrop; petrol logo; run waitlist tests; commit

### Task 3: Legal pages
**Files:** create `components/legal/LegalUi.tsx` (`LegalCard`, `LegalLabel`); modify four pages, `ManageCookiesButton`; delete `components/design-system` (no users left)
- [x] Convert classes; page text identical before and after; commit

### Task 4: Cookie banner, 404, error page, skip link, share image, icons
- [x] Restyle; toggles get a visible focus ring; commit

### Task 5: Verify and preview
- [x] Jest, type check, build; browser checks at 390 and 1280 for the popup, legal pages, cookie banner and 404; automated contrast; popup bypass checks; popup-off build; fresh review; push; check preview

Status: local checks passed. Fresh review, preview and go-live are tracked in the pull request.
