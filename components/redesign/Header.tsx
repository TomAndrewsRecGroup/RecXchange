'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import {
  APP_LOGIN_URL,
  APP_REGISTER_URL,
  NAV_LINKS,
} from '@/lib/redesign/site';

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close the mobile menu on navigation
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-rx-hairline bg-rx-ground">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex-shrink-0" aria-label="RecXchange home">
          <Image
            src="/brand/logo-petrol.png"
            alt="RecXchange"
            width={600}
            height={244}
            sizes="118px"
            className="h-12 w-auto"
            priority
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Main">
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.href || pathname?.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  active
                    ? 'text-rx-petrol underline decoration-2 underline-offset-8'
                    : 'text-rx-soft hover:text-rx-petrol'
                }`}
                aria-current={active ? 'page' : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={APP_LOGIN_URL}
            className="text-sm font-medium text-rx-soft hover:text-rx-petrol transition-colors px-3 py-2"
          >
            Sign in
          </a>
          <a
            href={APP_REGISTER_URL}
            className="rx2-btn !min-h-[44px] px-5 py-2 text-sm"
          >
            Join now
          </a>
        </div>

        <button
          type="button"
          className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg border border-rx-control text-rx-ink"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="lg:hidden border-t border-rx-hairline px-4 pb-6 pt-3"
        >
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block py-3 text-base font-medium text-rx-ink hover:text-rx-petrol"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-3">
            <a href={APP_REGISTER_URL} className="rx2-btn">
              Join now
            </a>
            <a href={APP_LOGIN_URL} className="rx2-btn rx2-btn-quiet">
              Sign in
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
