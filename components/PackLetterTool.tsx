"use client";

import { useEffect, useMemo, useState } from "react";
import {
  PACK_LETTERS,
  PACK_NOTES,
  PACK_NOTICE_TYPES,
  buildPackLetter,
  type PackLetterFields,
  type PackLetterId,
} from "@/lib/pack";
import type { ProvinceId } from "@/lib/provinces";
import { ProvincePicker } from "./ProvincePicker";

const EMPTY_FIELDS: PackLetterFields = {
  name: "",
  landlordName: "",
  address: "",
  issue: "",
  firstReported: "",
  noticeType: "",
  noticeReceived: "",
  response: "",
  tenancyEnd: "",
  depositPaid: "",
  forwardingAddress: "",
};

const inputClass =
  "w-full rounded-xl border border-line px-4 py-2.5 text-base";
const labelClass = "mb-1.5 block text-[13px] font-bold text-muted";

/**
 * The Document Pack's letter generator. This component is only
 * rendered by the /document-pack page after the server has checked
 * the visitor's signed entitlement cookie — there is no client-side
 * gate to bypass. Fields are blank by default and the letters preview
 * live; nothing typed is sent or stored anywhere.
 */
export function PackLetterTool() {
  const [province, setProvince] = useState<ProvinceId>("BC");
  const [letterId, setLetterId] = useState<PackLetterId>("repair");
  const [fields, setFields] = useState<PackLetterFields>(EMPTY_FIELDS);
  const [copied, setCopied] = useState(false);
  // Letters are dated "today" — read the date on mount only, so the
  // page can prerender without an unstable value.
  const [today, setToday] = useState<Date | null>(null);
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    setToday(new Date());
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  const noticeTypes = PACK_NOTICE_TYPES[province];
  // Keep the eviction notice type valid for the chosen province.
  const effectiveFields: PackLetterFields = {
    ...fields,
    noticeType: noticeTypes.includes(fields.noticeType)
      ? fields.noticeType
      : noticeTypes[0],
  };

  const letter = useMemo(
    () =>
      today
        ? buildPackLetter(letterId, province, { ...effectiveFields, date: today })
        : "",
    // effectiveFields is rebuilt each render; its members are the deps.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [letterId, province, fields, today],
  );

  const notes = PACK_NOTES[letterId][province];

  function set<K extends keyof PackLetterFields>(
    key: K,
    value: PackLetterFields[K],
  ) {
    setFields((f) => ({ ...f, [key]: value }));
  }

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
    <div className="mt-8">
      <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <ProvincePicker
            value={province}
            onChange={setProvince}
            label="Your province"
          />
          <div>
            <span className="mb-2 block text-[13px] font-bold text-muted">
              Which letter?
            </span>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Which letter?">
              {PACK_LETTERS.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setLetterId(l.id)}
                  aria-pressed={letterId === l.id}
                  className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                    letterId === l.id
                      ? "border-navy bg-navy text-white"
                      : "border-line bg-white text-ink hover:border-navy"
                  }`}
                >
                  {l.title.replace(" — full version", "")}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-line bg-bg p-4">
          <h3 className="text-[13px] font-bold uppercase tracking-[0.1em] text-muted">
            The deadline that matters
          </h3>
          <p className="mt-1.5 text-[15px] font-semibold leading-relaxed text-ink">
            {notes.deadline}
          </p>
          <h3 className="mt-4 text-[13px] font-bold uppercase tracking-[0.1em] text-muted">
            Next steps
          </h3>
          <ul className="mt-1.5 space-y-1.5 text-sm leading-relaxed text-muted">
            {notes.nextSteps.map((s) => (
              <li key={s} className="border-t border-line pt-1.5 first:border-0 first:pt-0">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
          <div className="space-y-4">
            <div>
              <label htmlFor="p-name" className={labelClass}>
                Your name
              </label>
              <input
                id="p-name"
                type="text"
                autoComplete="name"
                value={fields.name}
                onChange={(e) => set("name", e.target.value)}
                placeholder="Your full name"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="p-ll" className={labelClass}>
                Landlord&apos;s name
              </label>
              <input
                id="p-ll"
                type="text"
                value={fields.landlordName}
                onChange={(e) => set("landlordName", e.target.value)}
                placeholder="Your landlord's name"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="p-addr" className={labelClass}>
                Rental address
              </label>
              <input
                id="p-addr"
                type="text"
                autoComplete="street-address"
                value={fields.address}
                onChange={(e) => set("address", e.target.value)}
                placeholder="Unit and street address, city, province"
                className={inputClass}
              />
            </div>

            {letterId === "repair" && (
              <>
                <div>
                  <label htmlFor="p-issue" className={labelClass}>
                    What&apos;s broken?
                  </label>
                  <textarea
                    id="p-issue"
                    value={fields.issue}
                    onChange={(e) => set("issue", e.target.value)}
                    placeholder="Describe the problem clearly — what, where, and how it affects the unit."
                    rows={4}
                    className={`${inputClass} resize-y`}
                  />
                </div>
                <div>
                  <label htmlFor="p-when" className={labelClass}>
                    When did you first report it?
                  </label>
                  <input
                    id="p-when"
                    type="text"
                    value={fields.firstReported}
                    onChange={(e) => set("firstReported", e.target.value)}
                    placeholder="e.g. November 20, 2026"
                    className={inputClass}
                  />
                </div>
              </>
            )}

            {letterId === "eviction" && (
              <>
                <div>
                  <label htmlFor="p-notice" className={labelClass}>
                    The notice you received
                  </label>
                  <select
                    id="p-notice"
                    value={effectiveFields.noticeType}
                    onChange={(e) => set("noticeType", e.target.value)}
                    className={inputClass}
                  >
                    {noticeTypes.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="p-received" className={labelClass}>
                    When did you receive it?
                  </label>
                  <input
                    id="p-received"
                    type="text"
                    value={fields.noticeReceived}
                    onChange={(e) => set("noticeReceived", e.target.value)}
                    placeholder="e.g. December 1, 2026"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="p-response" className={labelClass}>
                    Why is the notice wrong, in your words?
                  </label>
                  <textarea
                    id="p-response"
                    value={fields.response}
                    onChange={(e) => set("response", e.target.value)}
                    placeholder="The facts of your situation — what happened, and what you want the landlord to know."
                    rows={4}
                    className={`${inputClass} resize-y`}
                  />
                </div>
              </>
            )}

            {letterId === "deposit" && (
              <>
                <div>
                  <label htmlFor="p-ended" className={labelClass}>
                    When did the tenancy end?
                  </label>
                  <input
                    id="p-ended"
                    type="text"
                    value={fields.tenancyEnd}
                    onChange={(e) => set("tenancyEnd", e.target.value)}
                    placeholder="e.g. November 30, 2026"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="p-paid" className={labelClass}>
                    What did you pay as a deposit?
                  </label>
                  <input
                    id="p-paid"
                    type="text"
                    value={fields.depositPaid}
                    onChange={(e) => set("depositPaid", e.target.value)}
                    placeholder="e.g. $1,000"
                    className={inputClass}
                  />
                </div>
                {province === "BC" && (
                  <div>
                    <label htmlFor="p-forwarding" className={labelClass}>
                      Your forwarding address
                    </label>
                    <input
                      id="p-forwarding"
                      type="text"
                      autoComplete="street-address"
                      value={fields.forwardingAddress}
                      onChange={(e) => set("forwardingAddress", e.target.value)}
                      placeholder="Where the deposit should be sent"
                      className={inputClass}
                    />
                  </div>
                )}
              </>
            )}
          </div>
          <p className="mt-5 text-sm text-muted">
            Draft wording — check it against your own documents before
            sending. General information, not legal advice.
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
            Send it by email so you have a dated copy, and keep the notice,
            photos and receipts that go with it.
          </p>
        </div>
      </div>
    </div>
  );
}
