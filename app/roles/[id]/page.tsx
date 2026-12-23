import { safeJsonLd } from '@/lib/seo/jsonld';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MapPin, Briefcase, Clock } from 'lucide-react';
import Reveal from '@/components/redesign/Reveal';
import { PrimaryButton, QuietButton } from '@/components/redesign/ui';
import {
  formatSalary,
  formatSplit,
  WORK_MODEL_LABEL,
} from '@/lib/roles/format';
import { getRoleById } from '@/lib/roles/fetch';
import { parseRoleLocation } from '@/lib/roles/location';
import { APP_REGISTER_URL } from '@/lib/redesign/site';

export const revalidate = 300;

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const role = await getRoleById(id);
  if (!role) {
    return { title: 'Role Not Found | RecXchange' };
  }
  return {
    title: `${role.title} - ${role.location} | Live Roles | RecXchange`,
    description: `${role.descriptionSnippet.slice(0, 150)}... Split fee available to the recruiter who delivers the candidate.`,
    alternates: { canonical: `https://recxchange.io/roles/${role.id}` },
  };
}

export default async function RoleDetailPage({ params }: PageProps) {
  const { id } = await params;
  const role = await getRoleById(id);
  if (!role) notFound();

  const isDirect = role.source === 'recx_direct';
  const postedDate = new Date(role.postedAt);
  const validThrough = new Date(
    postedDate.getTime() + 60 * 24 * 60 * 60 * 1000
  );

  // Google Jobs requires a structured address; free-text locations get
  // ignored by the jobs panel. Remote roles additionally require
  // applicantLocationRequirements.
  const parsed = parseRoleLocation(role.location);
  const isRemote = role.workModel === 'remote' || parsed.remoteHint;

  const address: Record<string, string> = { '@type': 'PostalAddress' };
  if (parsed.addressLocality) address.addressLocality = parsed.addressLocality;
  if (parsed.addressRegion) address.addressRegion = parsed.addressRegion;
  if (parsed.addressCountry) address.addressCountry = parsed.addressCountry;

  const jobPostingSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    '@id': `https://recxchange.io/roles/${role.id}#jobposting`,
    mainEntityOfPage: `https://recxchange.io/roles/${role.id}`,
    title: role.title,
    description: `<p>${role.descriptionSnippet}</p><p>This role is filled through RecXchange, the split-fee recruitment marketplace. Recruiters with a matching candidate partner on the placement and receive the agreed split fee.</p>`,
    identifier: {
      '@type': 'PropertyValue',
      name: 'RecXchange',
      value: role.id,
    },
    datePosted: role.postedAt,
    validThrough: validThrough.toISOString(),
    employmentType: role.roleType === 'permanent' ? 'FULL_TIME' : 'CONTRACTOR',
    hiringOrganization: {
      '@type': 'Organization',
      name: isDirect
        ? 'RecX Direct Client (via RecXchange)'
        : 'RecXchange Partner Network',
      sameAs: 'https://recxchange.io',
      logo: 'https://haaqtnq6favvrbuh.public.blob.vercel-storage.com/REX-Icon-GW-Small-25.png',
    },
    jobLocation: {
      '@type': 'Place',
      address:
        Object.keys(address).length > 1
          ? address
          : { '@type': 'PostalAddress', addressLocality: role.location },
    },
    baseSalary: {
      '@type': 'MonetaryAmount',
      currency: role.salaryCurrency,
      value: {
        '@type': 'QuantitativeValue',
        minValue: role.salaryMin,
        maxValue: role.salaryMax,
        unitText: 'YEAR',
      },
    },
    industry: role.industry,
    directApply: false,
  };

  if (isRemote) {
    jobPostingSchema.jobLocationType = 'TELECOMMUTE';
    jobPostingSchema.applicantLocationRequirements = parsed.addressCountry
      ? { '@type': 'Country', name: parsed.addressCountry }
      : { '@type': 'Country', name: 'Worldwide' };
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://recxchange.io/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Live Roles',
        item: 'https://recxchange.io/roles',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: role.title,
        item: `https://recxchange.io/roles/${role.id}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jobPostingSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbSchema) }}
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 pt-14 sm:pt-20 pb-24">
        {/* Breadcrumb */}
        <Reveal>
          <nav aria-label="Breadcrumb" className="mb-8">
            <Link
              href="/roles"
              className="text-sm font-semibold text-rx-soft hover:text-rx-petrol transition-colors"
            >
              ← All live roles
            </Link>
          </nav>
        </Reveal>

        {/* Header card */}
        <Reveal delay={80}>
          <header
            className={`rounded-xl p-7 sm:p-9 ${isDirect ? 'rx2-band' : 'border border-rx-hairline bg-rx-surface'}`}
          >
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span
                className={`rounded-full px-3 py-1 text-[13px] font-bold ${
                  isDirect
                    ? 'bg-rx-coral text-[var(--rx-on-coral)]'
                    : 'bg-rx-mint text-rx-petrol'
                }`}
              >
                {isDirect ? 'RecX Direct' : 'Xchange'}
              </span>
              <span className="rounded-full bg-rx-mint px-3 py-1 text-[13px] font-semibold text-rx-soft">
                {role.roleType === 'permanent' ? 'Permanent' : role.roleType}
              </span>
              <span className="rounded-full bg-rx-mint px-3 py-1 text-[13px] font-semibold text-rx-soft capitalize">
                {role.seniorityLevel} level
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-rx-ink [text-wrap:balance]">
              {role.title}
            </h1>

            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-rx-soft">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} aria-hidden="true" />
                {role.location} ·{' '}
                {WORK_MODEL_LABEL[role.workModel] ?? role.workModel}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Briefcase size={14} aria-hidden="true" />
                {role.industry}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={14} aria-hidden="true" />
                Posted {postedDate.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
              </span>
            </div>
          </header>
        </Reveal>

        {/* Money facts */}
        <Reveal delay={160}>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="border border-rx-hairline bg-rx-surface rounded-xl p-6">
              <p className="text-[13px] text-rx-soft mb-1">
                Salary range
              </p>
              <p className="text-2xl font-extrabold text-rx-ink">
                {formatSalary(role.salaryMin, role.salaryMax, role.salaryCurrency)}
              </p>
              <p className="mt-1 text-xs text-rx-soft">per year</p>
            </div>
            {role.splitAmount && role.splitCurrency ? (
              <div className="rx2-band rounded-xl p-6">
                <p className="text-[13px] text-rx-soft mb-1">
                  Your split fee
                </p>
                <p className="text-2xl font-extrabold text-rx-petrol">
                  {formatSplit(role.splitAmount, role.splitCurrency)}
                </p>
                <p className="mt-1 text-xs text-rx-soft">
                  paid to the recruiter who delivers the placed candidate
                </p>
              </div>
            ) : (
              <div className="border border-rx-hairline bg-rx-surface rounded-xl p-6">
                <p className="text-[13px] text-rx-soft mb-1">
                  Split terms
                </p>
                <p className="text-lg font-bold text-rx-ink">
                  Agreed on partnership
                </p>
              </div>
            )}
          </div>
        </Reveal>

        {/* Description */}
        <Reveal delay={220}>
          <section className="border border-rx-hairline bg-rx-surface rounded-xl mt-5 p-7 sm:p-9">
            <h2 className="text-lg font-bold text-rx-ink mb-3">About the role</h2>
            <p className="text-[15px] leading-relaxed text-rx-soft">
              {role.descriptionSnippet}
            </p>
            <p className="mt-4 text-sm text-rx-soft">
              Full client details, the complete brief, and the split-fee
              agreement are available on the platform once you express interest
              in this role.
            </p>
          </section>
        </Reveal>

        {/* How claiming works */}
        <Reveal delay={280}>
          <section className="border border-rx-hairline bg-rx-surface rounded-xl mt-5 p-7 sm:p-9">
            <h2 className="text-lg font-bold text-rx-ink mb-4">
              How to work this role
            </h2>
            <ol className="space-y-3 text-sm text-rx-soft list-none p-0">
              <li className="flex gap-3">
                <span className="font-extrabold text-rx-petrol">1.</span>
                Join RecXchange and open this role on the platform.
              </li>
              <li className="flex gap-3">
                <span className="font-extrabold text-rx-petrol">2.</span>
                Accept the split-fee agreement. Terms are locked before any
                candidate details are exchanged.
              </li>
              <li className="flex gap-3">
                <span className="font-extrabold text-rx-petrol">3.</span>
                Submit your candidate. Every submission is timestamped, so your
                ownership is protected.
              </li>
              <li className="flex gap-3">
                <span className="font-extrabold text-rx-petrol">4.</span>
                They place, you get paid your agreed share.
              </li>
            </ol>
          </section>
        </Reveal>

        {/* CTA */}
        <Reveal delay={340}>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <PrimaryButton href={APP_REGISTER_URL} external size="lg">
              Submit a candidate to this role
            </PrimaryButton>
            <QuietButton href="/roles" size="lg">
              Browse more roles
            </QuietButton>
          </div>
        </Reveal>
      </div>
    </>
  );
}
