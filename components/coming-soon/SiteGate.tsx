'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import WaitlistForm from './WaitlistForm';

/** Set NEXT_PUBLIC_COMING_SOON=off and redeploy to reopen the site. */
const GATE_ON = process.env.NEXT_PUBLIC_COMING_SOON !== 'off';

/** Must stay readable while the form collects personal data. */
const LEGAL_LINKS = [
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
  { href: '/cookie-policy', label: 'Cookies' },
  { href: '/gdpr', label: 'GDPR' },
];

const isLegal = (pathname: string | null) =>
  LEGAL_LINKS.some((l) => l.href === pathname);

/** Site furniture (nav, sign-in, employer card, footer) hidden from legal pages. */
export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return GATE_ON && isLegal(pathname) ? null : <>{children}</>;
}

/** Anything that should not appear behind the popup, such as the cookie banner. */
export function HiddenWhileGated({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return GATE_ON && !isLegal(pathname) ? null : <>{children}</>;
}

export default function SiteGate({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const legal = isLegal(pathname);
  const gated = GATE_ON && !legal;

  return (
    <>
      {/* inert: no clicks, focus or screen-reader access under the popup */}
      <div inert={gated}>{children}</div>
      {GATE_ON && legal && (
        <a
          href="/"
          className="glass-strong fixed left-4 top-4 z-50 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[var(--rx-violet)]"
        >
          ← Back to RecXchange 2.0
        </a>
      )}
      {gated && <ComingSoonDialog />}
    </>
  );
}

function ComingSoonDialog() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-labelledby="coming-soon-title"
      aria-describedby="coming-soon-intro"
      tabIndex={-1}
      className="fixed inset-0 z-[1000] overflow-y-auto overscroll-contain bg-[#060312]/75 backdrop-blur-md focus:outline-none"
    >
      {/* Server-rendered, so the page is locked before any script runs */}
      <style>{'html,body{overflow:hidden!important}'}</style>
      <div className="flex min-h-full items-center justify-center p-4 sm:p-6">
        <div className="grad-border w-full max-w-xl rounded-2xl p-6 shadow-[0_8px_60px_rgba(139,92,246,0.3)] sm:p-9">
          <div className="mb-6 text-center">
            <Image
              src="https://haaqtnq6favvrbuh.public.blob.vercel-storage.com/REX-Main-Logo-25.png"
              alt="RecXchange"
              width={150}
              height={40}
              className="mx-auto mb-6 h-auto w-[140px]"
              priority
            />
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] grad-text">
              Coming soon
            </p>
            <h2
              id="coming-soon-title"
              className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
            >
              RecXchange <span className="grad-text">2.0</span> is on its way
            </h2>
            <p
              id="coming-soon-intro"
              className="mx-auto mt-3 max-w-md [text-wrap:balance] text-sm leading-relaxed text-[var(--rx-muted)] sm:text-base"
            >
              We&apos;re building the next version of RecXchange. Join the list
              and we&apos;ll keep you posted on progress and what&apos;s to come.
            </p>
          </div>

          <WaitlistForm />

          <nav
            aria-label="Legal"
            className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-[var(--rx-muted)]"
          >
            {LEGAL_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener"
                className="transition-colors hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
