-- RecXchange 2.0 launch list. Run against the dedicated RecXchange project.
-- The website holds a publishable key that can add rows but never read them.
CREATE TABLE IF NOT EXISTS public.waitlist_signups (
  id         uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  email      text        NOT NULL UNIQUE
             CHECK (email = lower(email) AND char_length(email) BETWEEN 5 AND 254),
  name       text        NOT NULL CHECK (char_length(name) BETWEEN 1 AND 120),
  role       text        NOT NULL CHECK (role IN ('recruiter', 'employer', 'other')),
  interest   text        CHECK (char_length(interest) <= 1000),
  consent    boolean     NOT NULL CHECK (consent),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.waitlist_signups ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.waitlist_signups FROM anon, authenticated;
GRANT INSERT (email, name, role, interest, consent) ON public.waitlist_signups TO anon;

CREATE POLICY "Website can add sign-ups"
  ON public.waitlist_signups FOR INSERT TO anon WITH CHECK (consent);
