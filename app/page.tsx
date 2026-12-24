import type { Metadata } from 'next';
import Link from 'next/link';
import FeeBar from '@/components/redesign/FeeBar';
import Reveal from '@/components/redesign/Reveal';
import {
  PrimaryButton,
  QuietButton,
  SectionHeading,
  Card,
  Stat,
  Step,
} from '@/components/redesign/ui';
import { APP_REGISTER_URL, STATS } from '@/lib/redesign/site';

export const metadata: Metadata = {
  title: 'RecXchange | The Split-Fee Recruitment Marketplace for Recruiters',
  description:
    'Join 15,000+ recruiters partnering on placements. Share roles or candidates, split fees automatically, and earn an average of $7,000 per placement. Plans from $1/month.',
  alternates: { canonical: 'https://recxchange.io/' },
};

const sectors = [
  'Engineering',
  'Healthcare',
  'Technology',
  'Finance',
  'Sales',
  'HR & Recruitment',
  'Legal',
  'Construction',
];

const testimonials = [
  {
    quote:
      'Made $15,000 in my first month. The candidates submitted to my roles are higher quality than what I find alone. Partnership changed my business.',
    name: 'Sarah Johnson',
    role: 'Independent recruiter, UK',
  },
  {
    quote:
      "I was skeptical about sharing fees. But I've made MORE money by partnering than working alone. The ROI is incredible.",
    name: 'Mark Chen',
    role: 'Agency owner, US',
  },
  {
    quote:
      "Filled a role in 48 hours that I'd been stuck on for 2 months. RecX Direct completely changed my earnings.",
    name: 'David Williams',
    role: 'Freelance recruiter, UAE',
  },
];

const faqTeaser = [
  {
    q: 'What is split-fee recruitment?',
    a: 'Split-fee recruitment is when two recruiters partner on one placement - one brings the role, the other brings the candidate - and share the placement fee. On RecXchange the split terms are agreed upfront and the contract is generated automatically.',
  },
  {
    q: 'How much does RecXchange cost?',
    a: 'You can join from $1/month on RecX Entry. Recruiters on the platform earn an average of $7,000 per placement - their share after the split, not the total fee divided.',
  },
  {
    q: 'How do I know my candidate or role is protected?',
    a: 'Every submission is timestamped and covered by an automated split-fee agreement before any details are exchanged, so ownership is provable and payment terms are locked in.',
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-12 sm:pt-20 pb-16">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-14">
          <div>
            <Reveal>
              <p className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-rx-petrol">
                <span
                  className="h-2 w-2 rounded-full bg-rx-success"
                  aria-hidden="true"
                />
                {STATS.liveFees} in live fees across {STATS.liveRoles} open
                roles
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="max-w-4xl text-4xl sm:text-6xl font-extrabold leading-[1.05] tracking-tight text-rx-ink [text-wrap:balance]">
                Your next placement is{' '}
                <span className="text-rx-petrol">already here.</span>
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-2xl text-lg sm:text-xl text-rx-soft [text-wrap:balance]">
                {STATS.recruiters} recruiters share roles, share candidates, and
                split fees automatically. Average earnings:{' '}
                <strong className="text-rx-ink">
                  {STATS.avgPlacement} per placement
                </strong>{' '}
                - your cut, after the split.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <PrimaryButton href={APP_REGISTER_URL} external size="lg">
                  Join now - start earning
                </PrimaryButton>
                <QuietButton href="/roles" size="lg">
                  Browse live roles
                </QuietButton>
              </div>
              <p className="mt-4 text-xs text-rx-soft">
                From $1/month on RecX Entry. Cancel anytime.
              </p>
            </Reveal>
          </div>
          <Reveal delay={320}>
            <FeeBar
              title="Example placement fee"
              total="$14,000"
              left={{ label: 'You bring the role', value: '$7,000', share: 50 }}
              right={{
                label: 'They bring the candidate',
                value: '$7,000',
                share: 50,
              }}
            />
          </Reveal>
        </div>

        <Reveal delay={320}>
          <div className="mt-16 grid grid-cols-2 gap-8 sm:grid-cols-4">
            <Stat value={STATS.recruiters} label="Vetted recruiters" />
            <Stat value={STATS.liveFees} label="Fees live right now" live />
            <Stat value={STATS.avgPlacement} label="Avg. per placement" />
            <Stat value={STATS.maxSplit} label="Max split on RecX Direct" />
          </div>
        </Reveal>
      </section>

      {/* ── Sector ticker ────────────────────────────────── */}
      <section
        aria-label="Sectors covered"
        className="relative border-y border-rx-hairline py-4 overflow-hidden"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-10 gap-y-2 px-4">
          {sectors.map((sector) => (
            <span
              key={sector}
              className="text-sm font-semibold text-rx-soft whitespace-nowrap"
            >
              {sector}
            </span>
          ))}
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-20 sm:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            title="Three steps to a split fee"
            sub="No cold outreach, no chasing agreements. The platform handles matching, contracts, and payment terms."
          />
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          <Reveal delay={0}>
            <Step number={1} title="Share what you have">
              Post a role you can&apos;t fill, or list candidates you can&apos;t
              place. Either side of the marketplace earns.
            </Step>
          </Reveal>
          <Reveal delay={120}>
            <Step number={2} title="Match with a partner">
              The Xchange Engine matches your roles and candidates against{' '}
              {STATS.recruiters} recruiters and {STATS.candidates} profiles -
              instantly.
            </Step>
          </Reveal>
          <Reveal delay={240}>
            <Step number={3} title="Split the fee, automatically">
              Terms are agreed upfront, the split-fee contract is generated for
              you, and every submission is timestamped and protected.
            </Step>
          </Reveal>
        </div>
      </section>

      {/* ── Two paths ────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-20 sm:pb-24">
        <div className="grid gap-5 md:grid-cols-2">
          <Reveal dir="left">
            <Card className="h-full">
              <p className="text-base font-semibold text-rx-petrol mb-3">
                Got candidates?
              </p>
              <h3 className="text-2xl font-extrabold text-rx-ink mb-3">
                Monetise the ones you can&apos;t place
              </h3>
              <p className="text-[15px] leading-relaxed text-rx-soft mb-6">
                Every recruiter has strong candidates with nowhere to send them.
                Submit them to live roles across the network and take your share
                of the fee when they&apos;re placed.
              </p>
              <Link
                href="/earn-more-as-a-recruiter"
                className="text-sm font-semibold text-rx-petrol hover:underline"
              >
                How recruiters earn more from their bench →
              </Link>
            </Card>
          </Reveal>
          <Reveal dir="right" delay={120}>
            <Card className="h-full">
              <p className="text-base font-semibold text-rx-petrol mb-3">
                Got roles?
              </p>
              <h3 className="text-2xl font-extrabold text-rx-ink mb-3">
                Fill them with the network&apos;s candidates
              </h3>
              <p className="text-[15px] leading-relaxed text-rx-soft mb-6">
                Stuck on a brief? Put it in front of {STATS.recruiters}{' '}
                recruiters with {STATS.candidates} candidate profiles between
                them. You keep the client; the network fills the role.
              </p>
              <Link
                href="/how-it-works"
                className="text-sm font-semibold text-rx-petrol hover:underline"
              >
                How role sharing works →
              </Link>
            </Card>
          </Reveal>
        </div>
      </section>

      {/* ── RecX Direct ──────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-20 sm:pb-24">
        <Reveal dir="scale">
          <div className="rx2-band rounded-xl p-8 sm:p-12 text-center">
            <p className="text-base font-semibold text-rx-petrol mb-3">
              RecX Direct
            </p>
            <h2 className="mx-auto max-w-2xl text-3xl sm:text-4xl font-extrabold text-rx-ink [text-wrap:balance]">
              Exclusive client roles. Up to{' '}
              <span className="text-rx-petrol">
                {STATS.maxSplit} of the fee
              </span>{' '}
              is yours.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-rx-soft">
              RecX Direct roles come straight from employers, so there&apos;s
              only one split - and it&apos;s in your favour. Bring the
              candidate, take up to {STATS.maxSplit}.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <PrimaryButton href={APP_REGISTER_URL} external>
                Unlock RecX Direct roles
              </PrimaryButton>
              <QuietButton href="/pricing">See plans</QuietButton>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── Trust ────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-20 sm:pb-24">
        <Reveal>
          <SectionHeading
            eyebrow="Deal protection"
            title="Built so nobody gets burned"
            sub="The reason recruiters don't collaborate is trust. We engineered it into the platform."
          />
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: 'Timestamped submissions',
              body: 'Every candidate submission is recorded and timestamped, so ownership disputes are impossible.',
            },
            {
              title: 'Automated contracts',
              body: 'Split-fee agreements are generated and accepted before any candidate details change hands.',
            },
            {
              title: 'Vetted network',
              body: `All ${STATS.recruiters} members are verified recruiters - no candidates, no clients, no tyre-kickers.`,
            },
            {
              title: 'Agreed terms upfront',
              body: 'Split percentages are fixed when the partnership starts, not negotiated after the placement.',
            },
          ].map((item, i) => (
            <Reveal key={item.title} delay={i * 90}>
              <Card className="h-full !p-6">
                <h3 className="text-base font-bold text-rx-ink mb-2">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-rx-soft">
                  {item.body}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-20 sm:pb-24">
        <Reveal>
          <SectionHeading
            eyebrow="Recruiters on RecXchange"
            title="The network is the pitch"
          />
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 110}>
              <Card className="h-full flex flex-col">
                <p
                  className="text-2xl text-rx-petrol font-extrabold leading-none mb-4"
                  aria-hidden="true"
                >
                  &ldquo;
                </p>
                <blockquote className="flex-grow text-[15px] leading-relaxed text-rx-ink">
                  {t.quote}
                </blockquote>
                <footer className="mt-5">
                  <p className="text-sm font-bold text-rx-ink">{t.name}</p>
                  <p className="text-xs text-rx-soft">{t.role}</p>
                </footer>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── FAQ teaser ───────────────────────────────────── */}
      <section className="mx-auto max-w-3xl px-4 sm:px-6 pb-20 sm:pb-24">
        <Reveal>
          <SectionHeading eyebrow="Questions" title="Quick answers" />
        </Reveal>
        <div className="mt-10 space-y-3">
          {faqTeaser.map((item, i) => (
            <Reveal key={item.q} delay={i * 80}>
              <details className="group border border-rx-hairline bg-rx-surface rounded-xl px-6 py-4">
                <summary className="cursor-pointer list-none text-[15px] font-semibold text-rx-ink flex items-center justify-between gap-4">
                  {item.q}
                  <span
                    className="text-rx-petrol text-xl leading-none transition-transform group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-rx-soft">
                  {item.a}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
        <Reveal delay={260}>
          <p className="mt-6 text-center">
            <Link
              href="/faq"
              className="text-sm font-semibold text-rx-petrol hover:underline"
            >
              Read the full FAQ →
            </Link>
          </p>
        </Reveal>
      </section>

      {/* ── Final CTA ────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-24 text-center">
        <Reveal dir="scale">
          <h2 className="mx-auto max-w-3xl text-3xl sm:text-5xl font-extrabold tracking-tight text-rx-ink [text-wrap:balance]">
            Join {STATS.recruiters} recruiters.{' '}
            <span className="text-rx-petrol">Start earning this week.</span>
          </h2>
          <div className="mt-8">
            <PrimaryButton href={APP_REGISTER_URL} external size="lg">
              Create your account
            </PrimaryButton>
          </div>
        </Reveal>
      </section>
    </>
  );
}
