interface Share {
  label: string;
  value: string;
  /** Percentage of the fee; sets the width of this half */
  share: number;
}

/** Signature graphic: one placement fee, split between two recruiters. */
export default function FeeBar({
  title,
  total,
  left,
  right,
  note,
}: {
  title: string;
  total: string;
  left: Share;
  right: Share;
  note?: string;
}) {
  const half = (s: Share, colour: string) => (
    <div
      className={`min-w-min rounded-md px-3 py-4 text-sm font-semibold leading-snug text-[var(--rx-on-coral)] sm:px-4 ${colour}`}
      style={{ flex: `${s.share} 1 0%` }}
    >
      {s.label}
      <span className="mt-1 block text-lg font-extrabold sm:text-xl">
        {s.value}
      </span>
    </div>
  );

  return (
    <div className="rx2-band rounded-xl p-6 text-left sm:p-8">
      <p className="text-base text-rx-soft">{title}</p>
      <p className="text-4xl font-extrabold tracking-tight sm:text-5xl">
        {total}
      </p>
      <div className="mt-6 flex gap-1.5">
        {half(left, 'bg-rx-coral')}
        {half(right, 'bg-rx-mint')}
      </div>
      {note && <p className="mt-4 text-sm text-rx-soft">{note}</p>}
    </div>
  );
}
