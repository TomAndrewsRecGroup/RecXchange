import type { ReactNode } from 'react';

/** White panel used for every section of the legal pages. */
export function LegalCard({
  children,
  compact = false,
}: {
  children: ReactNode;
  compact?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border border-rx-hairline bg-rx-surface ${
        compact ? 'p-5' : 'p-5 sm:p-8'
      }`}
    >
      {children}
    </div>
  );
}

/** Short line above a legal page title. */
export function LegalLabel({ children }: { children: ReactNode }) {
  return <p className="text-sm font-semibold text-rx-petrol">{children}</p>;
}
