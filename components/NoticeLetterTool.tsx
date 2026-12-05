"use client";

import { useEffect, useState } from "react";
import { ProvincePicker } from "@/components/ProvincePicker";
import {
  NOTICE_TYPES,
  PROVINCES,
  buildNoticeLetter,
  type NoticeField,
  type ProvinceId,
} from "@/lib/provinces";

const BC_FORMS_URL =
  "https://www2.gov.bc.ca/gov/content/housing-tenancy/residential-tenancies/ending-a-tenancy/evictions/types-of-evictions";
const ON_FORMS_URL = "https://tribunalsontario.ca/ltb/forms/";

/**
 * Landlord notice-letter generator. Pick a province and a notice type,
 * fill in the blanks, and get draft wording with a live preview.
 *
 * The wording is a DRAFT. A letter on its own is not a valid notice in
 * either province — it must be put on the official RTB (BC) or LTB
 * (Ontario) form. For the two BC portal-only notices (RTB-32L / RTB-32P)
 * the preview is a preparation sheet for the RTB web portal instead.
 */
export function NoticeLetterTool() {
  const [province, setProvince] = useState<ProvinceId>("BC");
  const [typeId, setTypeId] = useState("bc-rtb30");
  const [values, setValues] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);
  // The letter is dated "today" — read the date on mount only, so the
  // page can prerender without an unstable value.
  const [today, setToday] = useState<Date | null>(null);
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    setToday(new Date());
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  const types = NOTICE_TYPES.filter((t) => t.province === province);
  const type = NOTICE_TYPES.find((t) => t.id === typeId) ?? types[0];
  const prov = PROVINCES[province];
  const formsUrl = province === "BC" ? BC_FORMS_URL : ON_FORMS_URL;

  function pickProvince(p: ProvinceId) {
    setProvince(p);
    const first = NOTICE_TYPES.find((t) => t.province === p);
    if (first) setTypeId(first.id);
    setValues({});
  }

  function pickType(id: string) {
    setTypeId(id);
    setValues({});
  }

  function setValue(key: string, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  // The letter is a cheap string build — computed on every render,
  // no memo needed (the values object would break the compiler's
  // memoization check if it were a useMemo dependency).
  const letter = today
    ? buildNoticeLetter({ typeId: type.id, values, date: today })
    : "";

  async function copyLetter() {
    try {
      await navigator.clipboard.writeText(letter);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  function renderField(field: NoticeField) {
    if (
      field.showWhen &&
      (values[field.showWhen.key] ?? "") !== field.showWhen.value
    ) {
      return null;
    }
    const value = values[field.key] ?? "";
    const inputClass =
      "w-full rounded-xl border border-line px-4 py-2.5 text-base";
    return (
      <div key={field.key}>
        <label
          htmlFor={`n-${field.key}`}
          className="mb-1.5 block text-[13px] font-bold text-muted"
        >
          {field.label}
        </label>
        {field.type === "textarea" ? (
          <textarea
            id={`n-${field.key}`}
            value={value}
            onChange={(e) => setValue(field.key, e.target.value)}
            placeholder={field.placeholder}
            rows={3}
            className={`${inputClass} resize-y`}
          />
        ) : field.type === "select" ? (
          <select
            id={`n-${field.key}`}
            value={value}
            onChange={(e) => setValue(field.key, e.target.value)}
            className={`${inputClass} bg-white`}
          >
            <option value="">Choose…</option>
            {field.options?.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        ) : field.type === "date" ? (
          <input
            id={`n-${field.key}`}
            type="date"
            value={value}
            onChange={(e) => setValue(field.key, e.target.value)}
            className={inputClass}
          />
        ) : (
          <input
            id={`n-${field.key}`}
            type={field.type === "money" ? "text" : "text"}
            inputMode={field.type === "money" ? "decimal" : undefined}
            value={value}
            onChange={(e) => setValue(field.key, e.target.value)}
            placeholder={field.placeholder}
            className={inputClass}
          />
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold tracking-tight text-navy">
        Notice-letter generator
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        For landlords ending a tenancy. Pick your province and the reason,
        fill in the blanks, and get the wording — with the form number, the
        notice period, and the deadline that matters. Nothing you type is
        sent or stored anywhere; the letter is generated in your browser.
      </p>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
          <ProvincePicker
            value={province}
            onChange={pickProvince}
            label="Where is the rental unit?"
          />

          <div className="mt-6">
            <span className="mb-2 block text-[13px] font-bold text-muted">
              What is the reason?
            </span>
            <div className="space-y-2" role="group" aria-label="Notice type">
              {types.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => pickType(t.id)}
                  aria-pressed={type.id === t.id}
                  className={`w-full cursor-pointer rounded-xl border p-4 text-left transition-colors ${
                    type.id === t.id
                      ? "border-2 border-navy bg-navy-soft/40"
                      : "border-line bg-white hover:border-navy"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="rounded-md bg-navy px-2 py-0.5 text-[12px] font-bold text-white">
                      {t.form}
                    </span>
                    <span className="font-bold text-navy">{t.title}</span>
                  </span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-muted">
                    {t.short}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {type.fields.map(renderField)}
          </div>

          <p className="mt-5 text-sm text-muted">
            {type.portalOnly
              ? "This notice can only be generated through the Residential Tenancy Branch web portal. The preview is a preparation sheet with the details the portal asks for — it is not the notice itself."
              : `This writes the wording for Form ${type.form}. The notice itself must be on the official form — a letter on its own is not a valid notice.`}{" "}
            General information, not legal advice.
          </p>
        </div>

        <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
          <h2 className="text-[13px] font-bold uppercase tracking-[0.1em] text-muted">
            {type.portalOnly ? "Your portal preparation sheet" : "Your letter"}
          </h2>
          <pre className="mt-3 min-h-64 overflow-x-auto whitespace-pre-wrap rounded-xl border border-line bg-bg p-4 font-sans text-sm leading-relaxed text-ink">
            {letter || "Fill in the form — your letter will appear here."}
          </pre>
          <button
            type="button"
            onClick={copyLetter}
            className="mt-4 cursor-pointer rounded-full border border-navy/30 bg-white px-5 py-2.5 text-sm font-bold text-navy hover:border-navy"
          >
            {copied
              ? "Copied to clipboard"
              : type.portalOnly
                ? "Copy preparation sheet"
                : "Copy letter"}
          </button>
          <p className="mt-3 text-sm text-muted">
            Serve the official form the way your province requires, and keep
            a signed copy with proof of how and when it was served. If the
            tenant disputes it, the rights checker explains the deadline for
            your province.
          </p>
        </div>
      </div>

      <div className="mt-5 rounded-2xl border border-line bg-white p-5 sm:p-6">
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-navy-soft px-3 py-1.5 text-[13px] font-bold text-navy">
            Form {type.form}
          </span>
          <span className="rounded-full bg-navy-soft px-3 py-1.5 text-[13px] font-bold text-navy">
            Notice: {type.noticePeriod}
          </span>
          <span className="rounded-full bg-navy-soft px-3 py-1.5 text-[13px] font-bold text-navy">
            {type.disputeWindow}
          </span>
          {type.compensation && (
            <span className="rounded-full bg-amber-50 px-3 py-1.5 text-[13px] font-bold text-amber-900">
              Compensation: {type.compensation}
            </span>
          )}
        </div>
        <h2 className="mt-5 text-[15px] font-bold text-navy">
          Before you serve it — {type.form}
        </h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-ink/90">
          {type.guidance.map((g, i) => (
            <li key={i}>{g}</li>
          ))}
        </ul>
        <p className="mt-5 text-sm text-muted">
          Get the official form from the{" "}
          <a
            className="font-semibold text-navy underline underline-offset-2"
            href={formsUrl}
            target="_blank"
            rel="noreferrer"
          >
            {prov.tribunal} ({prov.tribunalShort})
          </a>{" "}
          and confirm your situation there before acting.{" "}
          {type.portalOnly && (
            <>
              The portal is linked from the Province&apos;s{" "}
              <a
                className="font-semibold text-navy underline underline-offset-2"
                href={formsUrl}
                target="_blank"
                rel="noreferrer"
              >
                types-of-evictions page
              </a>
              .
            </>
          )}
        </p>
      </div>
    </div>
  );
}
