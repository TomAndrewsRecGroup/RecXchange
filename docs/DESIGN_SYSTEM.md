# RecXchange design system

The petrol and coral look, live from December 2026. Full reasoning: `docs/superpowers/specs/2026-12-23-petrol-coral-rebrand-design.md`.

## Colours

Defined once in `app/globals.css`, available in Tailwind as `rx-*` classes.

| Token | Value | Use |
| --- | --- | --- |
| `rx-ground` | `#fbf8f2` | Page background |
| `rx-surface` | `#ffffff` | Cards, inputs |
| `rx-ink` | `#0b2b2c` | Headings and body text |
| `rx-soft` | `#4d6263` | Secondary text |
| `rx-petrol` | `#0e4a4b` | Links, emphasis, petrol areas |
| `rx-mint` | `#cfe5df` | Tinted panels, badges, second half of the fee bar |
| `rx-coral` | `#ff7a4d` | The main button, first half of the fee bar |
| `rx-control` | `#6f8586` | Input and control borders |
| `rx-error` / `rx-success` | `#b3261e` / `#1f6b45` | Status |

Rules:

- Coral is for the main action. It always carries dark text (`--rx-on-coral`), never white, and is never text on a light background.
- No gradients, glows or glass effects.
- Text contrast is at least 4.5:1. `__tests__/lib/brand-contrast.test.ts` checks this, and `brand-colours.test.ts` fails if a retired colour returns.

## Petrol areas

Add `rx2-band` to a container. It sets the petrol background and swaps the text tokens inside it, so the same components work unchanged.

## Type

Schibsted Grotesk, weights 400, 600 and 800. Sentence case; no letter-spaced capitals.

## Components

- `components/redesign/ui.tsx`: `PrimaryButton`, `QuietButton`, `SectionHeading`, `Card`, `Stat`, `Step`
- `components/redesign/FeeBar.tsx`: the signature graphic, one fee split between two recruiters
- `components/legal/LegalUi.tsx`: legal page cards and labels
- `.rx2-btn` and `.rx2-btn-quiet`: button styles for elements that are not links

## Logos

`public/brand/`: petrol logo on light, silver logo on petrol, app icons.

## Emails

Templates in `lib/emails/templates` and `lib/email-templates` use the same values written inline, on flat colours, because email clients ignore CSS variables and often drop gradients.
