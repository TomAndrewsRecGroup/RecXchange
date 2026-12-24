'use client';

import { useState } from 'react';
import FeeBar from './FeeBar';

/**
 * Interactive earnings calculator - placements/year × average fee × split %.
 * Pure client-side maths; no network calls.
 */
export default function EarningsCalculator() {
  const [placements, setPlacements] = useState(6);
  const [avgFee, setAvgFee] = useState(14000);
  const [split, setSplit] = useState(50);

  const perPlacement = Math.round((avgFee * split) / 100);
  const annual = perPlacement * placements;

  const fmt = (n: number) =>
    n.toLocaleString('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    });

  return (
    <div className="border border-rx-hairline bg-rx-surface rounded-xl p-6 sm:p-8">
      <div className="grid gap-8 md:grid-cols-2 md:items-center">
        <div className="space-y-7">
          <div>
            <div className="flex items-baseline justify-between mb-2">
              <label
                htmlFor="calc-placements"
                className="text-sm font-semibold text-rx-ink"
              >
                Split placements per year
              </label>
              <span className="text-sm font-bold text-rx-petrol">
                {placements}
              </span>
            </div>
            <input
              id="calc-placements"
              type="range"
              min={1}
              max={36}
              value={placements}
              onChange={(e) => setPlacements(Number(e.target.value))}
              className="w-full accent-[var(--rx-petrol)]"
            />
          </div>

          <div>
            <div className="flex items-baseline justify-between mb-2">
              <label
                htmlFor="calc-fee"
                className="text-sm font-semibold text-rx-ink"
              >
                Average placement fee
              </label>
              <span className="text-sm font-bold text-rx-petrol">
                {fmt(avgFee)}
              </span>
            </div>
            <input
              id="calc-fee"
              type="range"
              min={4000}
              max={60000}
              step={1000}
              value={avgFee}
              onChange={(e) => setAvgFee(Number(e.target.value))}
              className="w-full accent-[var(--rx-petrol)]"
            />
          </div>

          <div>
            <div className="flex items-baseline justify-between mb-2">
              <label
                htmlFor="calc-split"
                className="text-sm font-semibold text-rx-ink"
              >
                Your split
              </label>
              <span className="text-sm font-bold text-rx-petrol">
                {split}%
              </span>
            </div>
            <input
              id="calc-split"
              type="range"
              min={30}
              max={70}
              step={5}
              value={split}
              onChange={(e) => setSplit(Number(e.target.value))}
              className="w-full accent-[var(--rx-petrol)]"
            />
            <p className="mt-1 text-xs text-rx-soft">
              50% is typical on Xchange roles; up to 70% on RecX Direct.
            </p>
          </div>
        </div>

        <div>
          <p className="mb-1 text-base font-semibold text-rx-petrol">
            Your estimated earnings
          </p>
          <p
            className="text-4xl sm:text-5xl font-extrabold tracking-tight text-rx-ink"
            aria-live="polite"
          >
            {fmt(annual)}
          </p>
          <p className="mt-1 mb-6 text-base text-rx-soft">per year</p>
          <FeeBar
            title="One placement fee"
            total={fmt(avgFee)}
            left={{
              label: 'Your share',
              value: fmt(perPlacement),
              share: split,
            }}
            right={{
              label: "Partner's share",
              value: fmt(avgFee - perPlacement),
              share: 100 - split,
            }}
          />
          <p className="mt-4 text-sm text-rx-soft">
            {fmt(perPlacement)} per placement - your cut, after the split
          </p>
        </div>
      </div>
    </div>
  );
}
