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

/** The old moving background: only for pages not yet in the 2.0 look. */
export function LegacyBackdrop({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return GATE_ON || isLegal(pathname) ? null : <>{children}</>;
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
      {/* The page body is still dark for unconverted pages */}
      {GATE_ON && (
        <style>
          {
            'html{scrollbar-color:var(--rx-control) var(--rx-ground)}body{background:var(--rx-ground)!important}'
          }
        </style>
      )}
      {GATE_ON && legal && (
        <a
          href="/"
          className="rx2 fixed left-4 top-4 z-50 rounded-lg border border-rx-petrol px-4 py-3 text-sm font-semibold !text-rx-petrol transition-colors hover:!bg-rx-mint focus-visible:outline-rx-petrol"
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
      className="rx2 fixed inset-0 z-[1000] overflow-y-auto overscroll-contain focus:outline-none"
    >
      {/* Server-rendered, so the page is locked before any script runs */}
      <style>{'html,body{overflow:hidden!important}'}</style>
      <div className="flex min-h-full items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-xl rounded-xl border border-rx-hairline bg-rx-surface p-6 sm:p-9">
          <div className="mb-6 text-center">
            <Image
              src="/brand/logo-petrol.png"
              alt="RecXchange"
              width={600}
              height={244}
              className="mx-auto mb-6 h-auto w-[168px]"
              sizes="168px"
              priority
            />
            <p className="mb-2 text-base font-semibold text-rx-petrol">
              Coming soon
            </p>
            <h2
              id="coming-soon-title"
              className="text-3xl font-extrabold tracking-tight text-rx-ink sm:text-4xl"
            >
              RecXchange <span className="text-rx-petrol">2.0</span> is on its way
            </h2>
            <p
              id="coming-soon-intro"
              className="mx-auto mt-3 max-w-md [text-wrap:balance] text-base leading-relaxed text-rx-soft"
            >
              We&apos;re building the next version of RecXchange. Join the list
              and we&apos;ll keep you posted on progress and what&apos;s to come.
            </p>
          </div>

          <WaitlistForm />

          <nav
            aria-label="Legal"
            className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm text-rx-petrol"
          >
            {LEGAL_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener"
                className="py-1.5 underline-offset-4 hover:underline"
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
