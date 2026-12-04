"use client";

import { COMING_SOON_PROVINCES, PROVINCES, type ProvinceId } from "@/lib/provinces";

/**
 * Shared province picker. BC and Ontario are live; every other province
 * and territory is shown disabled with "soon" — the data file is what
 * unlocks them (see lib/provinces.ts).
 */
export function ProvincePicker({
  value,
  onChange,
  label = "Where do you rent?",
}: {
  value: ProvinceId;
  onChange: (p: ProvinceId) => void;
  label?: string;
}) {
  return (
    <div>
      <span className="mb-2 block text-[13px] font-bold text-muted">
        {label}
      </span>
      <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
        {(Object.keys(PROVINCES) as ProvinceId[]).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => onChange(id)}
            aria-pressed={value === id}
            className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
              value === id
                ? "border-navy bg-navy text-white"
                : "border-line bg-white text-ink hover:border-navy"
            }`}
          >
            {PROVINCES[id].name}
          </button>
        ))}
        {COMING_SOON_PROVINCES.map((name) => (
          <button
            key={name}
            type="button"
            disabled
            title="Not covered yet"
            className="cursor-not-allowed rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-muted opacity-60"
          >
            {name} · soon
          </button>
        ))}
      </div>
    </div>
  );
}
