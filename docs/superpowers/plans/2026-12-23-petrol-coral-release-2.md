# Petrol and Coral Release 2 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Convert everything behind the popup, then delete the purple style.
**Architecture:** The body takes the new look. `.rx2-band` marks petrol areas and swaps the text tokens inside them, so the same components work on light and petrol. Old tokens, classes and the moving background go.
**Spec:** docs/superpowers/specs/2026-12-23-petrol-coral-rebrand-design.md
**Execution:** native, in session.

## Global Constraints
As release 1. In addition: no old purple, cyan, pink or blue value left in `app`, `components` or `lib`.

## Review Focus
- Fee bar at extreme splits (30% and 70%) on a 360px phone: labels readable, no overflow.
- Coral button inside a petrol band: dark text, visible focus ring.
- Role with a long title, or no split amount: card and share image hold together.
- Mobile menu open over a page: solid background, every link readable.
- Emails in clients that ignore gradients and dark mode: text readable on flat colours.

### Task 1: Shared parts
`app/globals.css`, `tailwind.config.ts`, `app/layout.tsx`, `components/redesign/{ui,Header,Footer,HiringManagerCard,ComparisonTable,ContactForm,DownloadTextButton,RolesExplorer,EarningsCalculator}.tsx`; create `components/redesign/FeeBar.tsx`: `FeeBar({ title, total, left, right, note? })` with `left`/`right`: `{ label: string; value: string; share: number }`; delete `NetworkBackground.tsx`
- [x] Convert; contrast test covers band colours
### Task 2: Pages, blog, role share image
- [x] Convert; compare wording and head tags of every built page with the saved copy
### Task 3: Website email templates
- [x] Convert; render each and look at it; nothing is sent
### Task 4: Clean up and verify
- [x] Old-colour search test, `docs/DESIGN_SYSTEM.md`, builds with popup on and off, browser and contrast checks at 390 and 1280. Review, preview and go-live are tracked in the pull request
