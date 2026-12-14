import type { Metadata } from "next";
import Link from "next/link";
import { HeroPicker } from "@/components/HeroPicker";
import { UpgradeButton } from "@/components/UpgradeButton";
import {
  IconCalculator,
  IconChecklist,
  IconEviction,
  IconLease,
  IconLetter,
  IconPlay,
  IconShield,
  SituationIcon,
} from "@/components/icons";
import { PROVINCES, SITUATIONS } from "@/lib/provinces";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: "BC & Ontario Tenant and Landlord Rights | RentalRights",
};

const TOOLS = [
  {
    href: "/checker",
    icon: <IconShield className="h-6 w-6" />,
    title: "Rights checker",
    body: "Pick your province and your situation. Get the rule in plain language, the deadline that matters, and what to do today.",
  },
  {
    href: "/calculator",
    icon: <IconCalculator className="h-6 w-6" />,
    title: "Rent-increase calculator",
    body: "Enter the current rent and the proposed increase. It checks the amount against your province's published limit — for tenants and landlords.",
  },
  {
    href: "/notice-letter",
    icon: <IconEviction className="h-6 w-6" />,
    title: "Notice-letter generator",
    body: "Landlords: draft an end-of-tenancy notice with the right form number, dates and deadlines — unpaid rent, cause, own use, demolition and more.",
  },
  {
    href: "/letter",
    icon: <IconLetter className="h-6 w-6" />,
    title: "Repair-request letter",
    body: "Fill in the blanks. Get a dated letter you can send your landlord — the paper trail matters if this ever reaches the tribunal.",
  },
  {
    href: "/landlord-checklist",
    icon: <IconChecklist className="h-6 w-6" />,
    title: "Landlord move-in / move-out checklist",
    body: "Everything to do when a tenant moves in and out — inspections, deposits, keys and alarms, in order.",
  },
  {
    href: "/inspection-report",
    icon: <IconLease className="h-6 w-6" />,
    title: "Condition inspection report",
    body: "The move-in and move-out walkthrough, room by room. Rate every item, record meters, keys and alarms, and both sides sign it.",
  },
  {
    href: "/checklist",
    icon: <IconChecklist className="h-6 w-6" />,
    title: "First-time renter checklist",
    body: "Everything to check before you sign, in order — from viewing the unit to keeping your records in writing.",
  },
  {
    href: "/videos",
    icon: <IconPlay className="h-6 w-6" />,
    title: "Videos",
    body: "Short explainers on renters' and landlords' rights — watch a rule in under a minute, then use the tool it points to.",
  },
];

const HOW_IT_WORKS = [
  {
    n: "01",
    title: "Pick your province",
    body: "British Columbia or Ontario for now. Every province works the same way, and the rest of Canada is being added.",
  },
  {
    n: "02",
    title: "Pick your situation",
    body: "Rent, eviction, repairs, deposit, entry, or breaking a lease — the six situations that come up most.",
  },
  {
    n: "03",
    title: "Get your rights and your next step",
    body: "The rule in plain language, the deadline that matters, and what to do today. Free, no account, no sign-up.",
  },
];

const COMPARISON: { label: string; bc: string; on: string }[] = [
  {
    label: "Rent-increase limit, 2026",
    bc: "2.3%",
    on: "2.1%",
  },
  {
    label: "Rent-increase limit, 2027",
    bc: "2.2%",
    on: "1.9%",
  },
  {
    label: "How often rent can rise",
    bc: "Once every 12 months",
    on: "Once every 12 months",
  },
  {
    label: "Notice for a rent increase",
    bc: "3 full months' written notice",
    on: "90 days' written notice",
  },
  {
    label: "Rent-increase form",
    bc: "RTB-7",
    on: "Form N1",
  },
  {
    label: "Security deposit",
    bc: "Max half a month's rent (plus up to half a month as a pet deposit)",
    on: "No security deposit — last month's rent deposit only",
  },
  {
    label: "Landlord entry",
    bc: "24 hours' written notice, at a reasonable time",
    on: "24 hours' written notice, 8 a.m.–8 p.m.",
  },
  {
    label: "Shortest eviction-dispute window",
    bc: "5 days (10-day notice for unpaid rent)",
    on: "The hearing date on the Board notice",
  },
  {
    label: "Tribunal",
    bc: "Residential Tenancy Branch (RTB)",
    on: "Landlord and Tenant Board (LTB)",
  },
];

const FAQ: { q: string; a: string }[] = [
  {
    q: "How much can my landlord raise my rent?",
    a: "In British Columbia the limit is 2.3% in 2026 (2.2% in 2027). In Ontario the guideline is 2.1% in 2026 (1.9% in 2027). In both provinces rent can go up only once every 12 months. In Ontario, units first occupied for residential purposes after November 15, 2018 are exempt from the percentage cap — but the notice and once-a-year rules still apply.",
  },
  {
    q: "How much notice does a rent increase need?",
    a: "In British Columbia, three full months' written notice on the approved form (RTB-7). In Ontario, 90 days' written notice on Form N1. An increase with short or missing notice can be invalid even if the amount is right.",
  },
  {
    q: "Can my landlord evict me without going to a tribunal?",
    a: "In Ontario, no — only the Landlord and Tenant Board can evict you. A landlord's notice is the start of a process, not the end of it. In British Columbia, an eviction notice starts a short dispute clock: 5 days for a 10-day notice, 10 days for a 1-month notice, 21 days for a 3-month notice, and 30 days for a 4-month notice. Miss the window and the notice stands.",
  },
  {
    q: "Can I stop paying rent if my landlord won't do repairs?",
    a: "No. In British Columbia, stopping rent to force a repair can itself lead to an eviction notice — apply to the Residential Tenancy Branch for a repair order or a rent reduction instead. In Ontario, apply to the Landlord and Tenant Board (Form T6) for a repair order or rent abatement. In both provinces, put the problem in writing first and keep a copy.",
  },
  {
    q: "How much can a landlord ask for as a deposit?",
    a: "In British Columbia, a security deposit of at most half a month's rent (plus up to half a month more as a pet deposit). In Ontario there is no security deposit at all — only a last month's rent deposit, which the landlord must hold and apply to your final month.",
  },
  {
    q: "How much notice must a landlord give before entering my home?",
    a: "In both provinces, 24 hours' written notice — in Ontario it must state the reason, date and time, between 8 a.m. and 8 p.m. The exception in both provinces is a genuine emergency, or if you agree to the entry.",
  },
];

const GUIDES = [
  {
    href: "/rent-increase-by-province",
    title: "Rent increases by province",
    body: "The 2026 and 2027 limits for BC and Ontario, the notice each province requires — RTB-7 with three full months in BC, Form N1 with 90 days in Ontario — and what the maximum increase looks like in dollars on a $2,000 rent.",
  },
  {
    href: "/bc-rent-increase-2027",
    title: "BC rent increase 2027: the 2.2% limit",
    body: "British Columbia's 2027 rent increase limit is 2.2% for residential tenancies — three full months' notice on form RTB-7, once every 12 months, no rounding up — with dollar examples and the additional-increase process, for tenants checking a notice and landlords preparing one.",
  },
  {
    href: "/ontario-rent-increase-2027",
    title: "Ontario rent increase 2027: the 1.9% guideline",
    body: "Ontario's 2027 rent increase guideline is 1.9% for most tenants without Landlord and Tenant Board approval — 90 days' notice on Form N1, Form N2 for exempt units, the November 15, 2018 exemption and above-guideline increases — with dollar examples.",
  },
  {
    href: "/damage-deposit-rules",
    title: "Damage deposits in BC and Ontario",
    body: "What landlords can and can't charge at move-in — in BC a security deposit of at most half a month's rent plus up to half a month more as a pet deposit, in Ontario no damage deposit at all, just a last month's rent deposit — and how the move-in inspection decides claims when the tenancy ends.",
  },
  {
    href: "/landlord-entry-rules",
    title: "Landlord entry rules in BC and Ontario",
    body: "When a landlord can come in and when they can't — 24 hours' written notice in both provinces, a reasonable time in BC and 8 a.m. to 8 p.m. in Ontario, emergencies excepted — and what happens when a landlord just walks in.",
  },
  {
    href: "/tenant-not-paying-rent",
    title: "When a tenant stops paying rent",
    body: "The unpaid-rent notice process for landlords, step by step — BC's 10-day notice (RTB-30) with its 5-day window to pay or dispute, Ontario's Form N4 with a termination date at least 14 days out — plus the mistakes that void a notice.",
  },
  {
    href: "/rental-repairs-responsibility",
    title: "Rental repairs in BC and Ontario",
    body: "Who is responsible for what — most repairs and normal wear and tear on the landlord, basic upkeep and tenant-caused damage on the tenant — plus written requests, BC's emergency-repair steps, Ontario's Form T6, and what each side can do if the other does not act.",
  },
];

const PRICING = [
  {
    name: "Free",
    price: "$0",
    per: "",
    hot: false,
    features: [
      "Rights checker",
      "Rent-increase calculator",
      "Repair-request letter",
      "First-time renter checklist",
      "Notice-letter generator",
      "Landlord move-in / move-out checklist",
      "Condition inspection report",
    ],
    cta: null as string | null,
    href: null as string | null,
  },
  {
    name: "Document pack",
    price: "$15",
    per: "one-time",
    hot: true,
    features: [
      "Repair request letter",
      "Response to an eviction notice",
      "Deposit return demand",
      "Province-specific wording",
    ],
    cta: "Get the document pack",
    href: "/document-pack",
  },
  {
    name: "Lease review",
    price: "$39",
    per: "one-time",
    hot: false,
    features: [
      "A human reads your lease",
      "Flags the risky clauses",
      "Plain-language summary",
      "48-hour turnaround",
    ],
    cta: "Get a lease review",
    href: null as string | null,
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-line bg-white">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
          <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-accent-dark">
            Tenancy tools for British Columbia &amp; Ontario
          </p>
          <h1 className="mt-4 max-w-2xl font-display text-5xl font-bold leading-[1.08] tracking-tight text-navy sm:text-6xl">
            Know your rights. Know your next step.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            rentalrights.ca turns tenancy rules into plain language and
            practical next steps — for tenants checking a notice, and
            landlords serving one correctly. Free to use. No account, no
            sign-up.
          </p>
          <div className="mt-8">
            <HeroPicker />
          </div>
          <p className="mt-6 text-sm text-muted">
            General information, not legal advice. Figures are the published
            limits, checked December 3, 2026 — confirm your situation with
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
            </a>
            .
          </p>
        </div>
      </section>

      {/* Tools */}
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <h2 className="font-display text-3xl font-bold tracking-tight text-navy">
          The tools
        </h2>
        <p className="mt-2 max-w-2xl text-muted">
          Eight free tools and videos — for tenants, for landlords, and for
          both sides together. Each one answers a question people actually
          ask when they&apos;re already in a dispute.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {TOOLS.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className="group rounded-2xl border border-line bg-white p-6 transition-colors hover:border-navy"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-soft text-navy">
                {t.icon}
              </span>
              <h3 className="mt-4 text-lg font-bold text-navy group-hover:underline">
                {t.title}
              </h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
                {t.body}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-line bg-white">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
          <h2 className="font-display text-3xl font-bold tracking-tight text-navy">
            How it works
          </h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-3">
            {HOW_IT_WORKS.map((s) => (
              <div key={s.n}>
                <p className="font-display text-4xl font-bold text-accent">
                  {s.n}
                </p>
                <h3 className="mt-3 text-lg font-bold text-navy">{s.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BC vs Ontario comparison */}
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <h2 className="font-display text-3xl font-bold tracking-tight text-navy">
          British Columbia vs Ontario
        </h2>
        <p className="mt-2 max-w-2xl text-muted">
          The same situations, different rules. The figures below are the
          published limits, checked December 3, 2026.
        </p>
        <div className="mt-8 overflow-x-auto rounded-2xl border border-line bg-white">
          <table className="w-full min-w-[560px] text-left text-[15px]">
            <thead>
              <tr className="border-b border-line bg-navy-soft/60">
                <th scope="col" className="px-5 py-3.5 font-bold text-navy">
                  Rule
                </th>
                <th scope="col" className="px-5 py-3.5 font-bold text-navy">
                  British Columbia
                </th>
                <th scope="col" className="px-5 py-3.5 font-bold text-navy">
                  Ontario
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map((row) => (
                <tr key={row.label} className="border-b border-line last:border-0">
                  <th
                    scope="row"
                    className="px-5 py-3.5 align-top font-semibold text-ink"
                  >
                    {row.label}
                  </th>
                  <td className="px-5 py-3.5 align-top text-muted">{row.bc}</td>
                  <td className="px-5 py-3.5 align-top text-muted">{row.on}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-muted">
          More provinces are coming. The tools are built so a new province is
          a data file, not a rebuild.
        </p>
      </section>

      {/* Common situations */}
      <section className="border-y border-line bg-white">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
          <h2 className="font-display text-3xl font-bold tracking-tight text-navy">
            Common situations
          </h2>
          <p className="mt-2 max-w-2xl text-muted">
            Start with what&apos;s happening. Each one opens the rights
            checker with the rule, the deadline, and what to do today.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SITUATIONS.map((s) => (
              <Link
                key={s.id}
                href={`/checker?situation=${s.id}`}
                className="group rounded-2xl border border-line bg-bg p-5 transition-colors hover:border-navy hover:bg-white"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy-soft text-navy">
                  <SituationIcon name={s.id} className="h-5 w-5" />
                </span>
                <h3 className="mt-3 font-bold text-navy group-hover:underline">
                  {s.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {s.short}
                </p>
                <span className="mt-3 inline-block text-sm font-bold text-accent-dark">
                  Check your rights →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <h2 className="font-display text-3xl font-bold tracking-tight text-navy">
          Frequently asked questions
        </h2>
        <p className="mt-2 max-w-2xl text-muted">
          Plain answers to the questions that come up most. General
          information, not legal advice.
        </p>
        <div className="mt-8 space-y-3">
          {FAQ.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-line bg-white px-5 py-4"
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
      </section>

      {/* Guides */}
      <section className="border-t border-line bg-white">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
          <h2 className="font-display text-3xl font-bold tracking-tight text-navy">
            Guides
          </h2>
          <p className="mt-2 max-w-2xl text-muted">
            Longer reads on the questions people search for — the same rules
            as the tools, with the detail. General information, not legal
            advice.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {GUIDES.map((g) => (
              <Link
                key={g.href}
                href={g.href}
                className="group rounded-2xl border border-line bg-bg p-6 transition-colors hover:border-navy hover:bg-white"
              >
                <h3 className="text-lg font-bold text-navy group-hover:underline">
                  {g.title}
                </h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
                  {g.body}
                </p>
                <span className="mt-3 inline-block text-sm font-bold text-accent-dark">
                  Read the guide →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-t border-line bg-white">
        <div className="mx-auto max-w-5xl scroll-mt-20 px-4 py-14 sm:px-6">
          <h2 className="font-display text-3xl font-bold tracking-tight text-navy">
            What it costs
          </h2>
          <p className="mt-2 max-w-2xl text-muted">
            The tools are free. The documents are the paid part.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {PRICING.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-2xl border bg-bg p-6 ${
                  tier.hot ? "border-2 border-navy" : "border-line"
                }`}
              >
                <h3 className="text-lg font-bold text-navy">{tier.name}</h3>
                <p className="mt-2">
                  <span className="font-display text-4xl font-bold text-navy">
                    {tier.price}
                  </span>{" "}
                  {tier.per && (
                    <span className="text-sm text-muted">{tier.per}</span>
                  )}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-muted">
                  {tier.features.map((f) => (
                    <li key={f} className="border-t border-line pt-2">
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-5">
                  {tier.cta && tier.href ? (
                    <Link
                      href={tier.href}
                      className="inline-block rounded-full bg-navy px-5 py-2.5 text-sm font-bold text-white hover:bg-navy-dark"
                    >
                      {tier.cta}
                    </Link>
                  ) : tier.cta ? (
                    <UpgradeButton>{tier.cta}</UpgradeButton>
                  ) : (
                    <Link
                      href="/checker"
                      className="inline-block rounded-full bg-navy px-5 py-2.5 text-sm font-bold text-white hover:bg-navy-dark"
                    >
                      Start free
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted">
            The document pack checks out through Stripe — one payment,
            and the letters unlock in this browser. The lease review is
            still coming soon — it shows a notice instead of a payment
            form, and nothing is charged for it today. Looking for deeper
            answers?{" "}
            <a
              className="font-semibold text-navy underline underline-offset-2"
              href="https://www.geddit.ca"
              target="_blank"
              rel="noreferrer"
            >
              Geddit (geddit.ca)
            </a>{" "}
            is the companion question-and-answer site.
          </p>
        </div>
      </section>
    </div>
  );
}
