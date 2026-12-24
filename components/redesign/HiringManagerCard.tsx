import Link from 'next/link';

/**
 * Global employer capture card - rendered above the footer on every page,
 * so the hiring-manager funnel is always one scroll away without diluting
 * the recruiter-led page content.
 */
export default function HiringManagerCard() {
  return (
    <section
      aria-labelledby="hiring-card-heading"
      className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 pb-20"
    >
      <div className="rounded-xl bg-rx-mint p-8 sm:p-10 text-center sm:text-left sm:flex sm:items-center sm:justify-between sm:gap-8">
        <div>
          <p className="text-base font-semibold text-rx-petrol mb-2">
            For employers
          </p>
          <h2
            id="hiring-card-heading"
            className="text-xl sm:text-2xl font-extrabold text-rx-ink [text-wrap:balance]"
          >
            Hiring for a role?
          </h2>
          <p className="mt-2 max-w-xl text-sm sm:text-base text-rx-ink">
            Get in touch to see how our network of recruiters can help fill
            your roles faster.
          </p>
        </div>
        <div className="mt-6 sm:mt-0 flex flex-col sm:flex-row gap-3 shrink-0 justify-center">
          <Link
            href="/for-employers"
            className="rx2-btn"
          >
            Post a role
          </Link>
          <Link
            href="/contact"
            className="rx2-btn rx2-btn-quiet"
          >
            Talk to us
          </Link>
        </div>
      </div>
    </section>
  );
}
