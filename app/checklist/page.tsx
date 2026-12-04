"use client";

import { useEffect, useState } from "react";
import { IconCheck } from "@/components/icons";

const ITEMS = [
  "View the unit in person — and test the taps, windows, heat and locks while you're there.",
  "Get the lease in writing and read it before you sign — rent, deposit, what's included, who pays utilities.",
  "Do a move-in condition inspection together and keep a signed copy with photos.",
  "Pay the deposit the right way — BC: max half a month's rent (plus half a month for a pet deposit). Ontario: last month's rent deposit only, no damage deposit.",
  "Set up tenant insurance and know what it covers before moving day.",
  "Keep every notice, receipt and message in writing — email beats a phone call if there's ever a dispute.",
];

const STORAGE_KEY = "rr-checklist-v1";

/**
 * First-time renter checklist. Progress is kept in this browser only
 * (localStorage) — nothing is sent anywhere.
 */
export default function ChecklistPage() {
  const [done, setDone] = useState<boolean[]>(() => ITEMS.map(() => false));
  const [loaded, setLoaded] = useState(false);

  // Load saved progress after mount: localStorage doesn't exist during
  // SSR, and reading it during render would mismatch the server HTML.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length === ITEMS.length) {
          setDone(parsed.map(Boolean));
        }
      }
    } catch {
      /* corrupted saved state — start fresh */
    }
    setLoaded(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (loaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(done));
      } catch {
        /* storage unavailable — progress just won't persist */
      }
    }
  }, [done, loaded]);

  const count = done.filter(Boolean).length;
  const pct = Math.round((count / ITEMS.length) * 100);

  function toggle(i: number) {
    setDone((d) => d.map((v, idx) => (idx === i ? !v : v)));
  }

  function reset() {
    setDone(ITEMS.map(() => false));
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold tracking-tight text-navy">
        First-time renter checklist
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        Everything to check before you sign, in order. Your progress is saved
        in this browser only.
      </p>

      <div className="mt-8 rounded-2xl border border-line bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-bold text-navy" aria-live="polite">
            {count} of {ITEMS.length} done
          </p>
          {count > 0 && (
            <button
              type="button"
              onClick={reset}
              className="cursor-pointer rounded-full border border-line px-3 py-1.5 text-[13px] font-bold text-muted hover:border-navy hover:text-navy"
            >
              Start over
            </button>
          )}
        </div>
        <div
          className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-100"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Checklist progress"
        >
          <div
            className="h-full rounded-full bg-navy transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>

        <ul className="mt-4">
          {ITEMS.map((item, i) => (
            <li key={i} className="border-t border-line first:border-t-0">
              <label className="flex cursor-pointer items-start gap-3 py-3.5">
                <input
                  type="checkbox"
                  checked={done[i]}
                  onChange={() => toggle(i)}
                  className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-[#1e3a5f]"
                />
                <span
                  className={`text-[15px] leading-relaxed ${
                    done[i] ? "text-muted line-through" : "text-ink"
                  }`}
                >
                  {item}
                </span>
              </label>
            </li>
          ))}
        </ul>

        {count === ITEMS.length && (
          <p className="mt-4 flex items-start gap-2 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-semibold text-green-900">
            <IconCheck className="mt-0.5 h-4 w-4 shrink-0" />
            All done. Keep the signed lease, the inspection report with
            photos, and every receipt — that file is what protects you if
            anything goes wrong later.
          </p>
        )}
      </div>

      <p className="mt-5 text-sm text-muted">
        General information, not legal advice. Deposit limits differ by
        province — the amounts above are for British Columbia and Ontario.
      </p>
    </div>
  );
}
