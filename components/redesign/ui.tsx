import Link from 'next/link';
import type { ReactNode } from 'react';

/* ─── Buttons ─────────────────────────────────────────────── */

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  /** Larger hero sizing */
  size?: 'md' | 'lg';
  external?: boolean;
}

const sizeClasses = {
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
};

export function PrimaryButton({
  href,
  children,
  className = '',
  size = 'md',
  external = false,
}: ButtonLinkProps) {
  const cls = `rx2-btn ${sizeClasses[size]} ${className}`;
  if (external) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function QuietButton({
  href,
  children,
  className = '',
  size = 'md',
  external = false,
}: ButtonLinkProps) {
  const cls = `rx2-btn rx2-btn-quiet ${sizeClasses[size]} ${className}`;
  if (external) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

/* ─── Section heading ─────────────────────────────────────── */

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  sub?: ReactNode;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2' | 'h3';
}

export function SectionHeading({
  eyebrow,
  title,
  sub,
  align = 'center',
  as: Tag = 'h2',
}: SectionHeadingProps) {
  return (
    <div
      className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}
    >
      {eyebrow && (
        <p className="mb-3 text-base font-semibold text-rx-petrol">{eyebrow}</p>
      )}
      <Tag className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-rx-ink [text-wrap:balance]">
        {title}
      </Tag>
      {sub && (
        <p className="mt-4 text-base sm:text-lg text-rx-soft [text-wrap:balance]">
          {sub}
        </p>
      )}
    </div>
  );
}

/* ─── Cards & stats ───────────────────────────────────────── */

export function Card({
  children,
  className = '',
  hot = false,
}: {
  children: ReactNode;
  className?: string;
  /** Petrol panel for the one card that should stand out */
  hot?: boolean;
}) {
  return (
    <div
      className={`rounded-xl ${hot ? 'rx2-band' : 'border border-rx-hairline bg-rx-surface'} p-6 sm:p-8 ${className}`}
    >
      {children}
    </div>
  );
}

export function Stat({
  value,
  label,
  live = false,
}: {
  value: string;
  label: string;
  live?: boolean;
}) {
  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-2">
        {live && (
          <span
            className="h-2 w-2 rounded-full bg-rx-success"
            aria-hidden="true"
          />
        )}
        <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-rx-petrol">
          {value}
        </span>
      </div>
      <div className="mt-1 text-xs sm:text-sm text-rx-soft">{label}</div>
    </div>
  );
}

/* ─── Step (numbered process) ─────────────────────────────── */

export function Step({
  number,
  title,
  children,
}: {
  number: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="border border-rx-hairline bg-rx-surface rounded-xl p-6 sm:p-8 h-full">
      <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-rx-mint text-lg font-extrabold text-[var(--rx-on-coral)]">
        {number}
      </div>
      <h3 className="text-lg font-bold text-rx-ink mb-2">{title}</h3>
      <p className="text-sm sm:text-[15px] leading-relaxed text-rx-soft">
        {children}
      </p>
    </div>
  );
}
