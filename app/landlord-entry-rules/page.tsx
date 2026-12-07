import type { Metadata } from "next";
import Link from "next/link";
import { PROVINCES } from "@/lib/provinces";

export const metadata: Metadata = {
  title:
    "Landlord entry rules in BC and Ontario: notice, reasons, and what happens if they just walk in — rentalrights.ca",
  description:
    "In both BC and Ontario a landlord must give 24 hours' written notice before entering a rental unit. BC requires a reasonable time and a proper purpose; Ontario requires the reason, date and a time between 8 a.m. and 8 p.m. Emergencies are the exception in both provinces. What counts as a proper reason, when no notice is needed, and what tenants and landlords can do when the rules are broken. Free. General information, not legal advice.",
};

const BC = PROVINCES.BC;
const ON = PROVINCES.ON;

const FAQS: { q: string; a: string }[] = [
  {
    q: "My landlord says they can come in any time because they own the place. Is that true?",
    a: "No. Owning the property doesn't come with a right to walk in. In both British Columbia and Ontario, entry needs 24 hours' written notice, a proper purpose, and — in Ontario — a time between 8 a.m. and 8 p.m. The exceptions are a genuine emergency, or the tenant agreeing to the entry.",
  },
  {
    q: "Can a landlord enter while I'm not home?",
    a: "Yes, if the notice was done properly. Notice isn't a request for permission — a valid notice (24 hours, in writing, for a proper purpose, at a reasonable time) lets the landlord enter even if you're out. What you can insist on is that the notice itself follows the rules: in writing, with the date, time and reason.",
  },
  {
    q: "What counts as an emergency?",
    a: "Something that needs immediate action to protect people or the property — a fire, a burst pipe flooding the unit, a broken door that leaves the home unsecured. A repair that can wait until tomorrow isn't an emergency, and it doesn't skip the 24-hour notice rule.",
  },
  {
    q: "My landlord keeps entering without notice. What can I do?",
    a: "Start a log: date, time, who entered, and why they said they came. Put your objection in writing and keep a copy — that paper trail is your case. In British Columbia, repeated entries without notice can be disputed at the Residential Tenancy Branch. In Ontario, they can be raised with the Landlord and Tenant Board on Form T2.",
  },
];

export default function LandlordEntryRulesPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold tracking-tight text-navy">
        Landlord entry rules in BC and Ontario
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        A rented home is still the tenant&apos;s home. In both British
        Columbia and Ontario, a landlord who wants to come in needs 24
        hours&apos; written notice, a proper reason, and the right time of
        day — and the only real exception is a genuine emergency. Here are
        the entry rules for each province, what happens when a landlord just
        walks in, and what landlords need to do to stay on the right side of
        them. If entry is already a problem, the{" "}
        <Link
          href="/checker?situation=entry"
          className="font-semibold text-navy underline underline-offset-2"
        >
          rights checker
        </Link>{" "}
        walks through your situation.
      </p>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {/* BC */}
        <div className="rounded-2xl border border-line bg-white p-6 sm:p-7">
          <h2 className="font-display text-xl font-bold tracking-tight text-navy">
            British Columbia — 24 hours&apos; written notice, reasonable time
          </h2>
          <h3 className="mt-5 font-bold text-ink">The rule</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>The rule in one line: {BC.entryRule}.</li>
            <li>
              The notice must be in writing and state the date, time and
              reason for the entry.
            </li>
            <li>
              The entry has to be at a reasonable time — the notice rule
              exists so the tenant can plan around it.
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">Proper reasons to enter</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>To carry out repairs or maintenance.</li>
            <li>To inspect the unit&apos;s condition.</li>
            <li>To show the unit to prospective tenants or buyers.</li>
            <li>
              Curiosity, a drop-in chat, or checking up on the tenant
              isn&apos;t a proper purpose.
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">
            When no notice is needed
          </h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              A genuine emergency — the landlord can enter right away to deal
              with it.
            </li>
            <li>The tenant agrees to the entry.</li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">
            If the landlord just walks in
          </h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              Ask for the notice in writing, with the date, time and reason —
              every time.
            </li>
            <li>
              Keep a note of any entry without notice: the date, the time,
              and what happened.
            </li>
            <li>
              Repeated entries without notice can be disputed at the
              Residential Tenancy Branch.
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">Landlords</h3>
          <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
            Give 24 hours&apos; written notice stating the date, time and
            reason, and enter only at a reasonable time for a proper purpose
            — unless it&apos;s a genuine emergency or the tenant agrees. A
            proper notice protects you too: it&apos;s the record that the
            entry was lawful if it&apos;s ever questioned.
          </p>
          <p className="mt-5">
            <Link
              href="/checker?situation=entry"
              className="font-bold text-accent-dark underline underline-offset-2 hover:text-navy"
            >
              Check an entry problem in the rights checker →
            </Link>
          </p>
          <p className="mt-2">
            <Link
              href="/inspection-report"
              className="font-bold text-accent-dark underline underline-offset-2 hover:text-navy"
            >
              Build the condition inspection report →
            </Link>
          </p>
        </div>

        {/* Ontario */}
        <div className="rounded-2xl border border-line bg-white p-6 sm:p-7">
          <h2 className="font-display text-xl font-bold tracking-tight text-navy">
            Ontario — 24 hours&apos; written notice, 8 a.m. to 8 p.m.
          </h2>
          <h3 className="mt-5 font-bold text-ink">The rule</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>The rule in one line: {ON.entryRule}.</li>
            <li>
              The written notice must state the reason for the entry, the
              date, and a time of entry between 8 a.m. and 8 p.m.
            </li>
            <li>
              A text saying “coming by tomorrow” isn&apos;t enough if it
              doesn&apos;t cover those three things.
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">Proper reasons to enter</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>To carry out a repair or do work in the unit.</li>
            <li>To inspect the unit&apos;s condition.</li>
            <li>
              To show the unit to a prospective buyer, mortgagee or insurer.
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">
            When no notice is needed
          </h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              A genuine emergency — the landlord can enter right away to deal
              with it.
            </li>
            <li>The tenant consents to the entry at the time of entry.</li>
            <li>
              Once the tenancy is ending — a notice of termination has been
              given, or both sides agreed to end it — the landlord can show
              the unit to prospective tenants without the 24-hour written
              notice, between 8 a.m. and 8 p.m., as long as they inform the
              tenant or make a reasonable effort to inform them first.
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">
            If the landlord just walks in
          </h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              Ask for the notice in writing if it came by text or verbally.
            </li>
            <li>
              Keep a note of any entry without proper notice: the date, the
              time, and what happened.
            </li>
            <li>
              Repeated entries without proper notice can be raised with the
              Landlord and Tenant Board (Form T2).
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">Landlords</h3>
          <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
            Give 24 hours&apos; written notice stating the reason, date and
            time — with the time between 8 a.m. and 8 p.m. — and enter only
            as noticed, except in an emergency or with the tenant&apos;s
            agreement. For showings to prospective tenants after the tenancy
            is ending, you still have to inform the tenant or make a
            reasonable effort to, and stay within the same hours.
          </p>
          <p className="mt-5">
            <Link
              href="/checker?situation=entry"
              className="font-bold text-accent-dark underline underline-offset-2 hover:text-navy"
            >
              Check an entry problem in the rights checker →
            </Link>
          </p>
          <p className="mt-2">
            <Link
              href="/landlord-checklist"
              className="font-bold text-accent-dark underline underline-offset-2 hover:text-navy"
            >
              Run the landlord move-in / move-out checklist →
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
