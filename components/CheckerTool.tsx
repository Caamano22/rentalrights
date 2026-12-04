"use client";

import { useState } from "react";
import Link from "next/link";
import { ProvincePicker } from "@/components/ProvincePicker";
import { SituationIcon } from "@/components/icons";
import {
  PROVINCES,
  SITUATIONS,
  type ProvinceId,
  type Role,
  type SituationId,
} from "@/lib/provinces";

export function CheckerTool({
  initialProvince,
  initialSituation,
}: {
  initialProvince: ProvinceId;
  initialSituation: SituationId;
}) {
  const [province, setProvince] = useState<ProvinceId>(initialProvince);
  const [role, setRole] = useState<Role>("tenant");
  const [situation, setSituation] =
    useState<SituationId>(initialSituation);

  const prov = PROVINCES[province];
  const content = prov.situations[situation];
  const actions = role === "tenant" ? content.tenantActions : content.landlordActions;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold tracking-tight text-navy">
        Rights checker
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        Pick your province, say whether you&apos;re the tenant or the
        landlord, and pick your situation. You get the rule in plain
        language, the deadline that matters, and what to do today.
      </p>

      <div className="mt-8 rounded-2xl border border-line bg-white p-5 sm:p-6">
        <ProvincePicker value={province} onChange={setProvince} />
        <div className="mt-5">
          <span className="mb-2 block text-[13px] font-bold text-muted">
            Are you a tenant or a landlord?
          </span>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Your role">
            {(["tenant", "landlord"] as Role[]).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                aria-pressed={role === r}
                className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold capitalize transition-colors ${
                  role === r
                    ? "border-navy bg-navy text-white"
                    : "border-line bg-white text-ink hover:border-navy"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SITUATIONS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSituation(s.id)}
            aria-pressed={situation === s.id}
            className={`cursor-pointer rounded-2xl border bg-white p-5 text-left transition-colors ${
              situation === s.id
                ? "border-2 border-navy"
                : "border-line hover:border-navy"
            }`}
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy-soft text-navy">
              <SituationIcon name={s.id} className="h-5 w-5" />
            </span>
            <span className="mt-3 block font-bold text-navy">{s.title}</span>
            <span className="mt-1 block text-sm leading-relaxed text-muted">
              {s.short}
            </span>
          </button>
        ))}
      </div>

      <article className="mt-8 rounded-2xl border border-line bg-white p-6 sm:p-8">
        <p className="text-[13px] font-bold uppercase tracking-[0.1em] text-accent-dark">
          {prov.name} · {role === "tenant" ? "Tenant" : "Landlord"}
        </p>
        <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-navy">
          {SITUATIONS.find((s) => s.id === situation)?.title} — {prov.name}
        </h2>
        {content.intro.map((p, i) => (
          <p key={i} className="mt-4 text-[15px] leading-relaxed text-ink/90">
            {p}
          </p>
        ))}
        {content.sections.map((sec) => (
          <div key={sec.heading} className="mt-6">
            <h3 className="text-[15px] font-bold text-navy">{sec.heading}</h3>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-ink/90">
              {sec.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
        <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
          <p className="text-sm font-bold text-amber-900">
            Deadline: {content.deadline}
          </p>
        </div>
        <div className="mt-6">
          <h3 className="text-[15px] font-bold text-navy">
            What to do today — as {role === "tenant" ? "a tenant" : "a landlord"}
          </h3>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            {actions.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
        </div>
        <p className="mt-6 text-sm text-muted">
          General information, not legal advice. Confirm your situation with
          the{" "}
          <a
            className="font-semibold text-navy underline underline-offset-2"
            href={prov.tribunalUrl}
            target="_blank"
            rel="noreferrer"
          >
            {prov.tribunal} ({prov.tribunalShort})
          </a>{" "}
          before acting.
        </p>
        <div className="mt-6 flex flex-wrap gap-3 border-t border-line pt-5">
          <Link
            href={`/calculator?province=${province}`}
            className="rounded-full border border-navy/30 bg-white px-4 py-2 text-sm font-bold text-navy hover:border-navy"
          >
            Check a rent increase →
          </Link>
          <Link
            href="/letter"
            className="rounded-full border border-navy/30 bg-white px-4 py-2 text-sm font-bold text-navy hover:border-navy"
          >
            Write a repair-request letter →
          </Link>
        </div>
      </article>
    </div>
  );
}
