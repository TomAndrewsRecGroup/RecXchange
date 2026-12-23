# Petrol and coral rebrand

Status: awaiting Tom's approval. Direction A chosen by Tom on 23 Dec 2026 from the colour review.

## Why
The purple/blue gradient on near-black is now the default look of AI-built sites. White text on the main button fails contrast (1.81:1 at the cyan end), and the blog, legal pages and email code run an older neon style, so the site looks like two brands. RecXchange 2.0 should relaunch with one look that signals trust and has one obvious action.

## Goals
- One brand on every page, share image and website email template in this repository.
- One action colour, used for main actions and the fee graphic.
- All text at least 4.5:1; control borders and focus rings at least 3:1.
- No change to URLs, metadata, structured data, forms, analytics events or page copy, except the fee bar labels.

## Not included
- app.recxchange.io (separate codebase), a new logo design, the cold outreach emails in `emails/cold-pathway` (separate campaign with its own look), copy rewrites, a dark theme, turning the popup off.
- Testimonials and headline stats: not edited. Tom confirms evidence for them before the popup comes off.

## Anti-goals
No gradients, glows, glass panels, neon, scan lines or animated network background. No second accent colour.

## Colours
| Token | Value | Use |
|---|---|---|
| `--rx-ground` | #fbf8f2 | Page background |
| `--rx-surface` | #ffffff | Cards, forms, tables |
| `--rx-ink` | #0b2b2c | Headings, body text, text on coral |
| `--rx-ink-soft` | #4d6263 | Secondary text (6.11:1 on ground) |
| `--rx-petrol` | #0e4a4b | Links, dark bands, footer, headline emphasis |
| `--rx-mint` | #cfe5df | Second half of the fee bar, quiet highlights |
| `--rx-coral` | #ff7a4d | Main buttons, first half of the fee bar |
| `--rx-line` | ink at 14% | Decorative hairlines only |
| `--rx-control` | #6f8586 | Input and control borders (3.69:1 on ground) |
| `--rx-error` | #b3261e | Errors, always with text |
| `--rx-success` | #1f6b45 | Success, always with text |

Rules: coral never carries white text and is never text on a light background. On petrol, text is white or mint. Focus ring is petrol on light and white on petrol. About 60% ground, 30% surface or petrol, 10% coral or less.

## Logo
Same artwork, recoloured. The current logo is pale silver and nearly invisible on a light background. Add a solid petrol version of the wordmark and the X icon, made from the existing files, for light backgrounds. The existing silver version stays for petrol backgrounds. The browser icon is the silver X on a petrol square. New files are stored in `public/`; the logo file named in structured data does not change.

## Type and shape
Schibsted Grotesk for everything, loaded through next/font, replacing Inter. Weights 400, 600, 800. Buttons 8px radius, cards 12px, 1px hairline borders, no shadow above 8% opacity. Existing scroll reveals stay and still respect reduced motion.

## Signature: the fee bar
One reusable component: a petrol panel with a total and a two-part bar, coral for "You bring the role" and mint for "They bring the candidate". Homepage hero shows a labelled example: $14,000 fee, $7,000 each. The earnings calculator uses the same bar for one placement, labelled "Your share" and "Partner's share", because the user could be on either side; its yearly total stays as the headline. These labels and the hero example are the only new copy. Widths follow the split. It has a text equivalent for screen readers.

## Approaches
1. **Change the token values only.** Fastest, but white text and dark panels are hard-coded in most files, so light pages would break.
2. **New tokens, migrate in two releases (chosen, builder's call).** Visible pages first, the rest behind the popup, then delete the old style.
3. **Rebuild the pages from scratch.** Cleanest, but risks search rankings and copy for no visitor benefit.

## Release 1: what visitors see today
- The coming-soon popup, its form, Sneak Peek panel, error and success states. The backdrop becomes solid ground colour so the old site never shows behind it.
- `/privacy`, `/terms`, `/cookie-policy`, `/gdpr` and their shared components, cookie banner, 404 and error page, skip link.
- Site-wide share image, browser theme colour and manifest colours.
- New tokens use new names, so unconverted pages keep working. Where a name already exists (`--rx-line`), the old value stays until release 2 and release 1 uses `--rx-hairline`.

## Release 2: everything behind the popup
- Header, footer, shared UI, homepage, roles, pricing, how it works, employers, compare, FAQ, glossary, contact, template, earn-more, why pages.
- All blog pages, role share images, the analytics email templates and the website email templates in `lib/emails/templates` and `lib/email-templates` (these look unused; restyle, don't delete).
- Remove old tokens, gradient and glass classes, `components/design-system`, the network background and Inter. Rewrite `docs/DESIGN_SYSTEM.md`.

Each release gets its own preview link and goes live only when Tom says so. Email templates are checked as rendered HTML; any test send goes only to the test address Tom has specified, never to users.

## Done when
- A search of `app`, `components` and `lib` finds none of the old purple, cyan, pink or blue values or classes (after release 2).
- Automated contrast check passes on every page type at 390px and 1280px, with no sideways scroll.
- Popup still cannot be bypassed: the checks from the first popup build pass again.
- Existing tests give the same results as before (five known failures in `funnel.test.ts` are unrelated).
- Titles, descriptions, canonical links and structured data are identical before and after, apart from colour or image values.

## Measuring it
Before the popup comes off, confirm that "Join now" clicks are recorded. The popup means there is no current baseline, so any comparison uses analytics from before 23 Dec 2026 if they exist.

## Left to the builder
Hover shades, spacing, icon treatment, component names, order of work within a release.
