# RecXchange 2.0 coming-soon gate - design

**Intent:** pause use of the current marketing site and build a launch list for RecXchange 2.0.

**Behaviour**
- Every page is covered by a popup that cannot be closed (no X, Escape, backdrop click, tabbing or scrolling past it).
- Full block: no sign-in link (owner's decision, 2026-12-22).
- Form: name, email, recruiter/employer/other, required consent, honeypot.
- "Sneak Peek" panel in the form listing four 2.0 features (replaced the free-text question, 2026-12-23).
- `/privacy`, `/terms`, `/cookie-policy` and `/gdpr` stay readable, with the site header, employer card and footer removed.
- Page content stays in the HTML underneath, to limit the effect on search.
- Off switch: `NEXT_PUBLIC_COMING_SOON=off`, then redeploy.

**Storage:** a dedicated RecXchange Supabase database (insert-only access). Creating it was declined at the
price prompt, so it is not set up. Until `WAITLIST_SUPABASE_URL` and `WAITLIST_SUPABASE_KEY` are set, each
sign-up is emailed to support@recxchange.io, and the visitor sees an error if that email fails.

**Approaches**
- Popup in the root layout (chosen): covers every route and keeps pages intact.
- Redirect everything to a holding page: not a popup, and worse for search.
- Per-page popup: easy to miss a page.
- Storing sign-ups in the IvyLens or Core-OS 360 databases: rejected, mixes unrelated personal data.

**Non-goals:** this is not access control. app.recxchange.io and the site's API routes are unaffected.
