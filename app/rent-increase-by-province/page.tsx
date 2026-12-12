import type { Metadata } from "next";
import Link from "next/link";
import { FaqSchema } from "@/components/FaqSchema";
import { PROVINCES, formatMoney } from "@/lib/provinces";

export const metadata: Metadata = {
  alternates: { canonical: "/rent-increase-by-province" },
  title: "BC Rent Increase Limit 2026 & Ontario Guideline",
  description:
    "BC's rent increase limit is 2.3% in 2026 and 2.2% in 2027; Ontario's guideline is 2.1% in 2026 and 1.9% in 2027. Notice rules, forms and worked examples.",
};

const BC = PROVINCES.BC;
const ON = PROVINCES.ON;

/** Worked example: the maximum lawful increase on a $2,000/month rent. */
const EXAMPLE_RENT = 2000;

function example(cap: number) {
  const increase = (EXAMPLE_RENT * cap) / 100;
  return {
    increase,
    newRent: EXAMPLE_RENT + increase,
    perYear: increase * 12,
  };
}

const BC_2026 = example(BC.rentCaps[2026]);
const BC_2027 = example(BC.rentCaps[2027]);
const ON_2026 = example(ON.rentCaps[2026]);
const ON_2027 = example(ON.rentCaps[2027]);

const FAQS: { q: string; a: string }[] = [
  {
    q: "Which year's limit applies — the year I get the notice, or the year the increase starts?",
    a: "The year the increase takes effect. A notice served in late 2026 for an increase that starts in 2027 is measured against the 2027 limit — 2.2% in British Columbia, 1.9% in Ontario — even though the paperwork arrived in 2026.",
  },
  {
    q: "My Ontario landlord says the guideline doesn't apply to my unit. Can that be right?",
    a: "Yes, it can. Rental units first occupied for residential purposes after November 15, 2018 are exempt from the guideline cap, so the landlord can ask for more than 1.9%. The 90-day notice on Form N1 and the once-every-12-months rule still apply to exempt units. If your unit isn't exempt, an increase above the guideline needs Landlord and Tenant Board approval — ask to see it.",
  },
  {
    q: "The amount is within the limit, but the notice was short. Do I have to pay it?",
    a: "An increase with short or missing notice can be invalid even if the amount is right. In British Columbia the increase needs three full months' written notice on form RTB-7; in Ontario it needs 90 days' written notice on Form N1. Check the dates on the notice you received against those rules before you pay the higher rent.",
  },
  {
    q: "Can my landlord raise the rent twice in a year if each increase is small?",
    a: "No. In both British Columbia and Ontario, rent can go up only once every 12 months, whatever the amount. If your rent last went up less than 12 months ago, a new increase is too soon — even a small one.",
  },
];

export default function RentIncreaseByProvincePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <FaqSchema faqs={FAQS} />
      <h1 className="font-display text-4xl font-bold tracking-tight text-navy">
        Rent increases by province
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        The short answer: BC&apos;s rent increase limit is 2.3% in 2026 and
        2.2% in 2027, and Ontario&apos;s guideline is 2.1% in 2026 and 1.9%
        in 2027. Every year, each province publishes the most a landlord can raise the
        rent — and the limit that applies is the one for the year the increase
        takes effect, not the year the notice arrives. Both provinces covered
        here also limit increases to once every 12 months, and both require
        the increase on a specific form, with months of notice. Here are the
        rules for British Columbia and Ontario, with the maximums worked out
        in dollars.
      </p>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {/* BC */}
        <div className="rounded-2xl border border-line bg-white p-6 sm:p-7">
          <h2 className="font-display text-xl font-bold tracking-tight text-navy">
            British Columbia — capped, on form RTB-7
          </h2>
          <h3 className="mt-5 font-bold text-ink">The limits</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              {BC.rentCaps[2026]}% for increases taking effect in 2026.
            </li>
            <li>
              {BC.rentCaps[2027]}% for increases taking effect in 2027.
            </li>
            <li>Once every 12 months — never more often.</li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">The notice</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              {BC.rentNotice}, on the approved form ({BC.rentNoticeForm}).
            </li>
            <li>
              Count the three months from the notice date, not the day you
              read it.
            </li>
          </ul>
          <div className="mt-6 rounded-xl bg-accent-soft p-4">
            <h3 className="font-bold text-ink">
              In dollars: a {formatMoney(EXAMPLE_RENT)} rent
            </h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-ink/90">
              For 2027, the maximum increase is {BC.rentCaps[2027]}% —{" "}
              {formatMoney(BC_2027.increase)} a month, taking the rent to{" "}
              {formatMoney(BC_2027.newRent)} a month ({formatMoney(BC_2027.perYear)}{" "}
              more over a year). For 2026 the maximum was{" "}
              {formatMoney(BC_2026.increase)} a month, to{" "}
              {formatMoney(BC_2026.newRent)}.
            </p>
          </div>
          <h3 className="mt-6 font-bold text-ink">
            If the increase is above the cap, or the notice is short
          </h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              Don&apos;t just pay the extra — an increase that breaks the cap
              or the notice rule isn&apos;t lawful as served.
            </li>
            <li>
              Ask for the RTB-7 form and check the effective date and the
              percentage.
            </li>
            <li>
              You can dispute it at the Residential Tenancy Branch; keep the
              notice and your rent receipts.
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">Landlords</h3>
          <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
            Serve the increase on form RTB-7 with three full months&apos;
            written notice, stay within the published cap for the year the
            increase takes effect, and check when the rent last went up before
            serving a new one.
          </p>
          <p className="mt-5">
            <Link
              href="/calculator?province=BC"
              className="font-bold text-accent-dark underline underline-offset-2 hover:text-navy"
            >
              Check a BC increase in the calculator →
            </Link>
          </p>
          <p className="mt-2">
            <Link
              href="/bc-rent-increase-2027"
              className="font-bold text-accent-dark underline underline-offset-2 hover:text-navy"
            >
              BC rent increase 2027: the 2.2% limit →
            </Link>
          </p>
          <p className="mt-2">
            <Link
              href="/checker?situation=rent"
              className="font-bold text-accent-dark underline underline-offset-2 hover:text-navy"
            >
              Check your rights in the rights checker →
            </Link>
          </p>
        </div>

        {/* Ontario */}
        <div className="rounded-2xl border border-line bg-white p-6 sm:p-7">
          <h2 className="font-display text-xl font-bold tracking-tight text-navy">
            Ontario — the guideline, on form N1
          </h2>
          <h3 className="mt-5 font-bold text-ink">The guideline</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              {ON.rentCaps[2026]}% for increases taking effect in 2026.
            </li>
            <li>
              {ON.rentCaps[2027]}% for increases taking effect in 2027.
            </li>
            <li>Once every 12 months — never more often.</li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">The notice</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              {ON.rentNotice}, on {ON.rentNoticeForm}.
            </li>
            <li>
              An increase on the wrong form, or with fewer than 90 days, can
              be invalid even if the amount is right.
            </li>
          </ul>
          <div className="mt-6 rounded-xl bg-accent-soft p-4">
            <h3 className="font-bold text-ink">
              In dollars: a {formatMoney(EXAMPLE_RENT)} rent
            </h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-ink/90">
              For 2027, the maximum guideline increase is {ON.rentCaps[2027]}%
              — {formatMoney(ON_2027.increase)} a month, taking the rent to{" "}
              {formatMoney(ON_2027.newRent)} a month ({formatMoney(ON_2027.perYear)}{" "}
              more over a year). For 2026 the maximum was{" "}
              {formatMoney(ON_2026.increase)} a month, to{" "}
              {formatMoney(ON_2026.newRent)}.
            </p>
          </div>
          <h3 className="mt-6 font-bold text-ink">The big exception</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              Units first occupied for residential purposes after November 15,
              2018 are exempt from the percentage cap — the landlord can ask
              for more, but the 90-day notice and once-a-year rules still
              apply.
            </li>
            <li>
              For units that aren&apos;t exempt, an above-guideline increase
              needs Landlord and Tenant Board approval — ask to see it.
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">Landlords</h3>
          <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
            Serve the increase on Form N1 with 90 days&apos; written notice,
            and stay within the guideline unless the unit is exempt (first
            occupied after November 15, 2018) or you have Board approval for
            an above-guideline increase.
          </p>
          <p className="mt-5">
            <Link
              href="/calculator?province=ON"
              className="font-bold text-accent-dark underline underline-offset-2 hover:text-navy"
            >
              Check an Ontario increase in the calculator →
            </Link>
          </p>
          <p className="mt-2">
            <Link
              href="/ontario-rent-increase-2027"
              className="font-bold text-accent-dark underline underline-offset-2 hover:text-navy"
            >
              Ontario rent increase 2027: the 1.9% guideline →
            </Link>
          </p>
          <p className="mt-2">
            <Link
              href="/checker?situation=rent"
              className="font-bold text-accent-dark underline underline-offset-2 hover:text-navy"
            >
              Check your rights in the rights checker →
            </Link>
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold tracking-tight text-navy">
          Questions people ask
        </h2>
        <div className="mt-5 space-y-3">
          {FAQS.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-line bg-bg px-5 py-4"
            >
              <summary className="cursor-pointer list-none text-[15px] font-bold text-navy marker:hidden [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-4">
                  {f.q}
                  <span
                    aria-hidden
                    className="mt-0.5 shrink-0 text-muted transition-transform group-open:rotate-180"
                  >
                    ▾
                  </span>
                </span>
              </summary>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                {f.a}
              </p>
            </details>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">
          General information, not legal advice. Confirm your situation with
          the{" "}
          <a
            className="font-semibold text-navy underline underline-offset-2"
            href={PROVINCES.BC.tribunalUrl}
            target="_blank"
            rel="noreferrer"
          >
            BC Residential Tenancy Branch
          </a>{" "}
          or the{" "}
          <a
            className="font-semibold text-navy underline underline-offset-2"
            href={PROVINCES.ON.tribunalUrl}
            target="_blank"
            rel="noreferrer"
          >
            Ontario Landlord and Tenant Board
          </a>{" "}
          before acting.
        </p>
      </div>
    </div>
  );
}
