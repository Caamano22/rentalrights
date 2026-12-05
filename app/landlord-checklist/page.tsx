"use client";

import { useEffect, useState } from "react";
import { IconCheck } from "@/components/icons";

const SECTIONS: { title: string; items: string[] }[] = [
  {
    title: "Move-in",
    items: [
      "Walk through the unit together and complete a condition inspection report — in BC use the official RTB-27 form; in Ontario there is no required form, but a signed report with photos is strong evidence.",
      "Take dated photos or video of every room before the tenant's furniture goes in, including any existing damage.",
      "Record the meter readings (hydro, gas, water) so the first bill is split correctly.",
      "Count the keys, fobs, remotes and garage openers you hand over, and write the count on the inspection report.",
      "Test every smoke alarm and note the date — in BC and Ontario the landlord must keep them working.",
      "Check the carbon monoxide alarm where the home has a gas appliance, fireplace or attached garage — required in Ontario, recommended in BC.",
      "Collect the deposit the right way — BC: at most half a month's rent (plus up to half a month for a pet deposit). Ontario: last month's rent deposit only, no damage deposit.",
      "Give the tenant a signed copy of the tenancy agreement. In Ontario, use the standard lease form for most tenancies.",
      "Give the tenant the smoke and CO alarm manufacturer's maintenance instructions (required in Ontario) and the emergency contacts — who to call, and how to shut off water, power and gas.",
      "Ask for proof of tenant insurance if the lease requires it.",
    ],
  },
  {
    title: "Move-out",
    items: [
      "Offer the tenant a chance to attend the move-out inspection — in BC, two opportunities between 8 a.m. and 9 p.m.",
      "Walk through together after the belongings are out, and compare the unit with the move-in report, room by room.",
      "Take dated photos or video of the unit as it is handed back.",
      "Collect all keys, fobs, remotes and garage openers, and note anything missing.",
      "Get the tenant's forwarding address in writing — in BC, the 15-day clock for returning the deposit does not start without it.",
      "Return the deposit on time — BC: within 15 days of the tenancy ending and receiving the forwarding address in writing, or apply to the RTB to keep some of it. Ontario: apply the last month's rent deposit to the final month, and pay the interest owed each year.",
      "Note any damage beyond normal wear and tear, with photos and repair quotes. A tenant is not responsible for reasonable wear and tear.",
      "In BC, you need the tenant's written agreement to deduct from the deposit, or an RTB order. In Ontario, there is no damage deposit to deduct from — claim damage through the Landlord and Tenant Board.",
      "Confirm the final rent is paid and the last month's deposit was applied.",
      "Re-key the locks or change the codes if keys were not returned.",
    ],
  },
];

const TOTAL = SECTIONS.reduce((n, s) => n + s.items.length, 0);
// Start index of each section in the flat done[] array.
const SECTION_STARTS = SECTIONS.map((_, i) =>
  SECTIONS.slice(0, i).reduce((n, s) => n + s.items.length, 0),
);
const STORAGE_KEY = "rr-landlord-checklist-v1";

/**
 * Landlord move-in / move-out checklist. Progress is kept in this
 * browser only (localStorage) — nothing is sent anywhere.
 */
export default function LandlordChecklistPage() {
  const [done, setDone] = useState<boolean[]>(() => Array(TOTAL).fill(false));
  const [loaded, setLoaded] = useState(false);

  // Load saved progress after mount: localStorage doesn't exist during
  // SSR, and reading it during render would mismatch the server HTML.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length === TOTAL) {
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
  const pct = Math.round((count / TOTAL) * 100);

  function toggle(i: number) {
    setDone((d) => d.map((v, idx) => (idx === i ? !v : v)));
  }

  function reset() {
    setDone(Array(TOTAL).fill(false));
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold tracking-tight text-navy">
        Landlord move-in / move-out checklist
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        Everything to do when a tenant moves in and out, in order. Your
        progress is saved in this browser only.
      </p>

      <div className="mt-8 rounded-2xl border border-line bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-bold text-navy" aria-live="polite">
            {count} of {TOTAL} done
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

        {SECTIONS.map((section, si) => {
          const start = SECTION_STARTS[si];
          return (
            <div key={section.title} className="mt-6 first:mt-4">
              <h2 className="text-[13px] font-bold uppercase tracking-[0.1em] text-accent-dark">
                {section.title}
              </h2>
              <ul>
                {section.items.map((item, j) => {
                  const i = start + j;
                  return (
                    <li key={i} className="border-t border-line">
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
                  );
                })}
              </ul>
            </div>
          );
        })}

        {count === TOTAL && (
          <p className="mt-4 flex items-start gap-2 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-semibold text-green-900">
            <IconCheck className="mt-0.5 h-4 w-4 shrink-0" />
            All done. Keep the signed inspection reports with photos, the
            lease, and every receipt — that file is what protects you if
            anything is disputed later.
          </p>
        )}
      </div>

      <p className="mt-5 text-sm text-muted">
        General information, not legal advice. Deposit and inspection rules
        differ by province — the notes above are for British Columbia and
        Ontario.
      </p>
    </div>
  );
}
