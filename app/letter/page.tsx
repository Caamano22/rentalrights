"use client";

import { useEffect, useMemo, useState } from "react";
import { buildLetter } from "@/lib/provinces";

/**
 * Repair-request letter generator. Fields are blank by default (no
 * pre-filled personal details) and the letter previews live as you type.
 */
export default function LetterPage() {
  const [name, setName] = useState("");
  const [landlordName, setLandlordName] = useState("");
  const [address, setAddress] = useState("");
  const [issue, setIssue] = useState("");
  const [firstReported, setFirstReported] = useState("");
  const [copied, setCopied] = useState(false);
  // The letter is dated "today" — read the date on mount only, so the
  // page can prerender without an unstable value (Next.js blocks
  // `new Date()` during prerendering).
  const [today, setToday] = useState<Date | null>(null);
  // Reading the current date once, on mount, is the point here.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    setToday(new Date());
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  const letter = useMemo(
    () =>
      today
        ? buildLetter({
            name,
            landlordName,
            address,
            issue,
            firstReported,
            date: today,
          })
        : "",
    [name, landlordName, address, issue, firstReported, today],
  );

  async function copyLetter() {
    try {
      await navigator.clipboard.writeText(letter);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold tracking-tight text-navy">
        Repair-request letter
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        Fill in the blanks. It writes a dated letter you can send your
        landlord — the paper trail matters if this ever reaches the tribunal.
        Nothing you type is sent or stored anywhere; the letter is generated
        in your browser.
      </p>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
          <div className="space-y-4">
            <div>
              <label htmlFor="d-name" className="mb-1.5 block text-[13px] font-bold text-muted">
                Your name
              </label>
              <input
                id="d-name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full rounded-xl border border-line px-4 py-2.5 text-base"
              />
            </div>
            <div>
              <label htmlFor="d-ll" className="mb-1.5 block text-[13px] font-bold text-muted">
                Landlord&apos;s name
              </label>
              <input
                id="d-ll"
                type="text"
                value={landlordName}
                onChange={(e) => setLandlordName(e.target.value)}
                placeholder="Your landlord's name"
                className="w-full rounded-xl border border-line px-4 py-2.5 text-base"
              />
            </div>
            <div>
              <label htmlFor="d-addr" className="mb-1.5 block text-[13px] font-bold text-muted">
                Rental address
              </label>
              <input
                id="d-addr"
                type="text"
                autoComplete="street-address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Unit and street address, city, province"
                className="w-full rounded-xl border border-line px-4 py-2.5 text-base"
              />
            </div>
            <div>
              <label htmlFor="d-issue" className="mb-1.5 block text-[13px] font-bold text-muted">
                What&apos;s broken?
              </label>
              <textarea
                id="d-issue"
                value={issue}
                onChange={(e) => setIssue(e.target.value)}
                placeholder="Describe the problem clearly — what, where, and how it affects the unit."
                rows={4}
                className="w-full resize-y rounded-xl border border-line px-4 py-2.5 text-base"
              />
            </div>
            <div>
              <label htmlFor="d-when" className="mb-1.5 block text-[13px] font-bold text-muted">
                When did you first report it?
              </label>
              <input
                id="d-when"
                type="text"
                value={firstReported}
                onChange={(e) => setFirstReported(e.target.value)}
                placeholder="e.g. November 20, 2026"
                className="w-full rounded-xl border border-line px-4 py-2.5 text-base"
              />
            </div>
          </div>
          <p className="mt-5 text-sm text-muted">
            Sample wording — in the full document pack, the letter cites your
            province&apos;s repair section and attaches the right tribunal
            form. General information, not legal advice.
          </p>
        </div>

        <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
          <h2 className="text-[13px] font-bold uppercase tracking-[0.1em] text-muted">
            Your letter
          </h2>
          <pre className="mt-3 min-h-64 overflow-x-auto whitespace-pre-wrap rounded-xl border border-line bg-bg p-4 font-sans text-sm leading-relaxed text-ink">
            {letter || "Fill in the form — your letter will appear here."}
          </pre>
          <button
            type="button"
            onClick={copyLetter}
            className="mt-4 cursor-pointer rounded-full border border-navy/30 bg-white px-5 py-2.5 text-sm font-bold text-navy hover:border-navy"
          >
            {copied ? "Copied to clipboard" : "Copy letter"}
          </button>
          <p className="mt-3 text-sm text-muted">
            Send it by email so you have a dated copy, and keep photos of the
            problem. If the repair still isn&apos;t done, the rights checker
            explains the next step for your province.
          </p>
        </div>
      </div>
    </div>
  );
}
