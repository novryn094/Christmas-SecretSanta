"use client";

import { useState } from "react";

import { BUDGET_MAX, BUDGET_STEP } from "../options";

const THUMB = 18;

/** Keeps the green fill lined up with the thumbs, which travel inset by half their width. */
const position = (value: number) => {
  const p = value / BUDGET_MAX;
  return `calc(${p * 100}% + ${(0.5 - p) * THUMB}px)`;
};

const pounds = (value: number) => `£${value}${value >= BUDGET_MAX ? "+" : ""}`;

export function BudgetRange({ defaultMin, defaultMax }: { defaultMin: number; defaultMax: number }) {
  const [min, setMin] = useState(defaultMin);
  const [max, setMax] = useState(defaultMax);

  return (
    <div>
      <div className="relative h-6">
        <div aria-hidden className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-black/10 dark:bg-white/15" />
        <div
          aria-hidden
          className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-festive-green"
          style={{ left: position(min), right: `calc(100% - ${position(max)})` }}
        />
        <input
          type="range"
          name="min"
          min={0}
          max={BUDGET_MAX}
          step={BUDGET_STEP}
          value={min}
          onChange={(e) => setMin(Math.min(Number(e.target.value), max))}
          aria-label="Lowest price"
          aria-valuetext={pounds(min)}
          className="dual-range"
          // When both thumbs meet at the top end, keep the low one reachable.
          style={{ zIndex: min >= BUDGET_MAX - BUDGET_STEP ? 2 : 1 }}
        />
        <input
          type="range"
          name="max"
          min={0}
          max={BUDGET_MAX}
          step={BUDGET_STEP}
          value={max}
          onChange={(e) => setMax(Math.max(Number(e.target.value), min))}
          aria-label="Highest price"
          aria-valuetext={pounds(max)}
          className="dual-range"
        />
      </div>
      <div className="mt-1 flex justify-between text-sm font-medium" aria-hidden>
        <span>{pounds(min)}</span>
        <span>{pounds(max)}</span>
      </div>
    </div>
  );
}
