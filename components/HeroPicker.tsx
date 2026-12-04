"use client";

import { useState } from "react";
import Link from "next/link";
import { PROVINCES, type ProvinceId } from "@/lib/provinces";
import { IconArrowRight } from "./icons";

/**
 * Hero province picker: choose BC or Ontario, then go to the checker
 * with that province pre-selected.
 */
export function HeroPicker() {
  const [province, setProvince] = useState<ProvinceId>("BC");
  return (
    <div>
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Choose your province"
      >
        {(Object.keys(PROVINCES) as ProvinceId[]).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setProvince(id)}
            aria-pressed={province === id}
            className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
              province === id
                ? "border-navy bg-navy text-white"
                : "border-line bg-white text-ink hover:border-navy"
            }`}
          >
            {PROVINCES[id].name}
          </button>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link
          href={`/checker?province=${province}`}
          className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-[15px] font-bold text-white hover:bg-navy-dark"
        >
          Check my rights
          <IconArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href={`/calculator?province=${province}`}
          className="inline-flex items-center gap-2 rounded-full border border-navy/30 bg-white px-6 py-3 text-[15px] font-bold text-navy hover:border-navy"
        >
          Calculate a rent increase
        </Link>
      </div>
    </div>
  );
}
