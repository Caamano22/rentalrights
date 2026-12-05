"use client";

import { useState } from "react";
import { ProvincePicker } from "@/components/ProvincePicker";
import {
  checkIncrease,
  formatMoney,
  PROVINCES,
  type NoticeGiven,
  type ProvinceId,
  type Role,
} from "@/lib/provinces";

export function CalculatorTool({
  initialProvince,
}: {
  initialProvince: ProvinceId;
}) {
  const [province, setProvince] = useState<ProvinceId>(initialProvince);
  const [role, setRole] = useState<Role>("tenant");
  const [currentRent, setCurrentRent] = useState("1800");
  const [proposedRent, setProposedRent] = useState("1950");
  const [year, setYear] = useState<2026 | 2027>(2026);
  const [notice, setNotice] = useState<NoticeGiven>("ok");
  const [result, setResult] = useState<ReturnType<typeof checkIncrease> | null>(
    null,
  );

  const prov = PROVINCES[province];

  function onCheck() {
    const current = parseFloat(currentRent) || 0;
    const proposed = parseFloat(proposedRent) || 0;
    if (current <= 0 || proposed <= 0) {
      setResult(null);
      return;
    }
    setResult(checkIncrease({ province, currentRent: current, proposedRent: proposed, year, notice }));
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold tracking-tight text-navy">
        Rent-increase calculator
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        {role === "tenant"
          ? "Enter the current rent and the increase you've been asked to pay. It checks the amount against your province's published limit — and whether the notice was long enough."
          : "Enter the current rent and the increase you plan to give. It checks the amount against your province's published limit — and whether the notice is long enough."}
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
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="current-rent" className="mb-1.5 block text-[13px] font-bold text-muted">
              Current monthly rent ($)
            </label>
            <input
              id="current-rent"
              type="number"
              min="0"
              inputMode="decimal"
              value={currentRent}
              onChange={(e) => setCurrentRent(e.target.value)}
              className="w-full rounded-xl border border-line px-4 py-2.5 text-base"
            />
          </div>
          <div>
            <label htmlFor="proposed-rent" className="mb-1.5 block text-[13px] font-bold text-muted">
              Proposed new rent ($)
            </label>
            <input
              id="proposed-rent"
              type="number"
              min="0"
              inputMode="decimal"
              value={proposedRent}
              onChange={(e) => setProposedRent(e.target.value)}
              className="w-full rounded-xl border border-line px-4 py-2.5 text-base"
            />
          </div>
          <div>
            <label htmlFor="year" className="mb-1.5 block text-[13px] font-bold text-muted">
              Increase takes effect in
            </label>
            <select
              id="year"
              value={year}
              onChange={(e) => setYear(Number(e.target.value) as 2026 | 2027)}
              className="w-full rounded-xl border border-line bg-white px-4 py-2.5 text-base"
            >
              <option value={2026}>2026</option>
              <option value={2027}>2027</option>
            </select>
          </div>
          <div>
            <label htmlFor="notice" className="mb-1.5 block text-[13px] font-bold text-muted">
              Notice given
            </label>
            <select
              id="notice"
              value={notice}
              onChange={(e) => setNotice(e.target.value as NoticeGiven)}
              className="w-full rounded-xl border border-line bg-white px-4 py-2.5 text-base"
            >
              <option value="ok">
                Full notice ({province === "BC" ? "3 months" : "90 days"})
              </option>
              <option value="short">Less than that</option>
              <option value="none">No written notice</option>
            </select>
          </div>
        </div>
        <button
          type="button"
          onClick={onCheck}
          className="mt-6 cursor-pointer rounded-full bg-navy px-6 py-3 text-[15px] font-bold text-white hover:bg-navy-dark"
        >
          Check this increase
        </button>

        {result && (
          <div
            className={`mt-6 rounded-xl border px-5 py-4 ${
              result.lawful
                ? "border-green-200 bg-green-50"
                : "border-red-200 bg-red-50"
            }`}
            role="status"
          >
            {result.lawful ? (
              <p className="text-[15px] leading-relaxed text-green-900">
                <strong className="text-lg">Looks lawful.</strong>{" "}
                {result.pct.toFixed(1)}% is within the {prov.name} {year}{" "}
                limit of {result.cap}% — the maximum legal rent is{" "}
                {formatMoney(result.maxRent)} a month.{" "}
                {role === "tenant"
                  ? "Still check: rent can only go up once every 12 months, and the notice must be on the right form (" +
                    prov.rentNoticeForm +
                    ")."
                  : "Still check: rent can only go up once every 12 months, and the increase must be served on the right form (" +
                    prov.rentNoticeForm +
                    ") with full notice."}
              </p>
            ) : (
              <div className="text-[15px] leading-relaxed text-red-900">
                <p>
                  <strong className="text-lg">
                    {role === "tenant"
                      ? "This increase looks too high"
                      : "This increase is over the limit"}
                    {!result.noticeOk ? " — and the notice is short" : ""}.
                  </strong>
                </p>
                <p className="mt-2">
                  Proposed: {result.pct.toFixed(1)}% (
                  {formatMoney(parseFloat(proposedRent) || 0)}). Maximum legal
                  in {prov.name} {year}: {result.cap}% —{" "}
                  {formatMoney(result.maxRent)} a month.
                </p>
                {result.overPerMonth > 0 && (
                  <p className="mt-2">
                    That&apos;s{" "}
                    <strong>{formatMoney(result.overPerMonth)} a month too much</strong>{" "}
                    — {formatMoney(result.overPerYear)} over a year.
                  </p>
                )}
                {!result.noticeOk && (
                  <p className="mt-2">
                    Notice: {prov.name} needs {prov.rentNotice.toLowerCase()}{" "}
                    on {prov.rentNoticeForm}. Short notice can make the
                    increase invalid even if the amount is right.
                  </p>
                )}
                <p className="mt-2">
                  {role === "tenant"
                    ? "Next step: don't just pay the extra. Keep the notice, and dispute it at the " +
                      prov.tribunal +
                      "."
                    : "Next step: lower the increase to the maximum legal rent and serve it on " +
                      prov.rentNoticeForm +
                      " with full notice."}
                </p>
              </div>
            )}
          </div>
        )}

        <p className="mt-5 text-sm text-muted">
          Limits: BC {PROVINCES.BC.rentCaps[2026]}% in 2026,{" "}
          {PROVINCES.BC.rentCaps[2027]}% in 2027 · Ontario{" "}
          {PROVINCES.ON.rentCaps[2026]}% in 2026,{" "}
          {PROVINCES.ON.rentCaps[2027]}% in 2027. Rent can go up only once
          every 12 months. Ontario units first occupied after November 15,
          2018 are exempt from the percentage cap — the notice and
          once-a-year rules still apply. General information, not legal
          advice.
        </p>
      </div>
    </div>
  );
}
