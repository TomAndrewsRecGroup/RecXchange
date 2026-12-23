import Reveal from '@/components/redesign/Reveal';

export interface ComparisonRow {
  label: string;
  recxchange: string;
  other: string;
}

/**
 * Two-column comparison table used across /compare pages.
 * Server component - no interactivity needed.
 */
export default function ComparisonTable({
  otherName,
  rows,
}: {
  otherName: string;
  rows: ComparisonRow[];
}) {
  return (
    <Reveal>
      <div
        className="overflow-x-auto rounded-xl border border-rx-hairline"
        role="region"
        aria-label={`RecXchange compared with ${otherName}`}
        tabIndex={0}
      >
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead>
            <tr className="bg-rx-mint">
              <th className="px-5 py-4 text-left text-base font-semibold text-rx-soft">
                &nbsp;
              </th>
              <th className="px-5 py-4 text-left text-sm font-extrabold text-rx-petrol">
                RecXchange
              </th>
              <th className="px-5 py-4 text-left text-sm font-bold text-rx-ink">
                {otherName}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.label}
                className="border-t border-rx-hairline bg-rx-surface"
              >
                <th
                  scope="row"
                  className="px-5 py-4 text-left align-top font-semibold text-rx-ink whitespace-nowrap"
                >
                  {row.label}
                </th>
                <td className="px-5 py-4 align-top text-rx-ink">
                  {row.recxchange}
                </td>
                <td className="px-5 py-4 align-top text-rx-soft">
                  {row.other}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Reveal>
  );
}
