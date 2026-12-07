import type { Metadata } from "next";
import Link from "next/link";
import { PROVINCES } from "@/lib/provinces";

export const metadata: Metadata = {
  title:
    "When a tenant stops paying rent: the notice process in BC and Ontario — rentalrights.ca",
  description:
    "In BC, unpaid rent means a 10-day notice on form RTB-30 — the tenant has 5 days to pay in full, which cancels the notice, or dispute it, and the landlord can then use the RTB's Direct Request process. In Ontario it means a Form N4 with a termination date at least 14 days out — paying everything owed by that date voids the notice, and only the Landlord and Tenant Board can evict. The timelines, step by step, and the mistakes that void a notice. Free. General information, not legal advice.",
};

const FAQS: { q: string; a: string }[] = [
  {
    q: "The tenant paid part of the rent. Does the notice still stand?",
    a: "Yes. In British Columbia, the 10-day notice is cancelled only by paying the full amount within the 5 days. In Ontario, the N4 is void only if the tenant pays everything owed by the termination date. A part payment reduces what's owed — it doesn't stop the process.",
  },
  {
    q: "Can I write my own notice letter instead of using the official form?",
    a: "No. In British Columbia the notice has to be on form RTB-30, and in Ontario it has to be the Board's Form N4 — a letter on its own is not a valid notice in either province. Our notice-letter generator prepares the wording and the details, ready to transfer onto the official form.",
  },
  {
    q: "The tenant didn't pay and didn't respond. What happens next?",
    a: "In British Columbia, if the tenant pays nothing and files no dispute within the 5 days, you can use the Residential Tenancy Branch's Direct Request process to ask for an order of possession without a hearing. In Ontario, you apply to the Landlord and Tenant Board on Form L1 — and only the Board can order an eviction, after a hearing.",
  },
  {
    q: "The rent is late every month, but it always arrives eventually. Is there anything for that?",
    a: "Yes — persistent late payment has its own route. In British Columbia it's a ground for a 1-month notice for cause (form RTB-33). In Ontario it's Form N8: 60 days' notice ending on the last day of a rental period or fixed term, and it can't end a fixed term early. In both provinces, keep a record of every late payment — the dates are the evidence.",
  },
];

export default function TenantNotPayingRentPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold tracking-tight text-navy">
        When a tenant stops paying rent
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        Unpaid rent has a set process in both provinces, and it starts with
        one official notice — not a text, not a letter of your own. Done
        properly, the notice gives the tenant a short window to pay and save
        the tenancy, and gives the landlord a clear next step if they
        don&apos;t. Here is the process for British Columbia and Ontario,
        the timelines that matter, and the mistakes that void a notice and
        send you back to the start. The{" "}
        <Link
          href="/notice-letter"
          className="font-semibold text-navy underline underline-offset-2"
        >
          notice-letter generator
        </Link>{" "}
        prepares the wording for both notices.
      </p>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {/* BC */}
        <div className="rounded-2xl border border-line bg-white p-6 sm:p-7">
          <h2 className="font-display text-xl font-bold tracking-tight text-navy">
            British Columbia — the 10-day notice (RTB-30)
          </h2>
          <h3 className="mt-5 font-bold text-ink">The notice</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              Use the official form: RTB-30, 10-Day Notice to End Tenancy for
              Unpaid Rent or Utilities. A letter on its own is not a valid
              notice.
            </li>
            <li>
              The effective date — the day the tenancy ends — must be at
              least 10 days after the tenant receives the notice.
            </li>
            <li>
              When the tenant is treated as having received it: in person,
              the same day; posted on the door, left in the mailbox, or
              emailed, 3 days later; by mail, 5 days later. Count the 10
              days from the received date, not the day you sent it.
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">After the notice</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              The tenant has 5 days after receiving the notice to pay the
              full amount — which cancels the notice — or apply to the RTB
              to dispute it.
            </li>
            <li>
              If the tenant pays nothing and files no dispute within the 5
              days, you can use the RTB&apos;s Direct Request process to ask
              for an order of possession without a hearing.
            </li>
            <li>
              Unpaid utilities have an extra step first: give a 30-day
              written demand to pay, and only serve the 10-day notice if the
              amount is still unpaid after 30 days.
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">
            Mistakes that void the notice
          </h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              Writing your own letter instead of using form RTB-30.
            </li>
            <li>
              Counting the 10 days from the day you served the notice
              instead of the day the tenant is treated as receiving it —
              the effective date comes too early and the notice can fail.
            </li>
            <li>
              Serving a 10-day notice for unpaid utilities without the
              30-day written demand first.
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">Tenants</h3>
          <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
            The 5 days are your window: pay the full amount and the notice
            is cancelled, or dispute it at the RTB if the amount is wrong.
            Don&apos;t ignore the notice — if the 5 days pass with no
            payment and no dispute, the landlord can ask for an order of
            possession without a hearing.
          </p>
          <p className="mt-5">
            <Link
              href="/notice-letter"
              className="font-bold text-accent-dark underline underline-offset-2 hover:text-navy"
            >
              Prepare the RTB-30 wording in the notice-letter generator →
            </Link>
          </p>
          <p className="mt-2">
            <Link
              href="/checker?situation=eviction"
              className="font-bold text-accent-dark underline underline-offset-2 hover:text-navy"
            >
              Check an eviction notice in the rights checker →
            </Link>
          </p>
        </div>

        {/* Ontario */}
        <div className="rounded-2xl border border-line bg-white p-6 sm:p-7">
          <h2 className="font-display text-xl font-bold tracking-tight text-navy">
            Ontario — the N4 notice
          </h2>
          <h3 className="mt-5 font-bold text-ink">The notice</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              Use the official form: N4, Notice to End your Tenancy Early
              for Non-payment of Rent, from the Landlord and Tenant Board.
              A letter on its own is not a valid notice.
            </li>
            <li>
              The termination date must be at least 14 days after you give
              the notice — 7 days for a weekly or daily tenancy. Don&apos;t
              count the day you give it.
            </li>
            <li>
              Delivery time counts: if you mail the notice, add 5 days when
              you set the termination date; by courier, add 1 business day.
            </li>
            <li>
              List only rent owed — not NSF fees, utilities billed
              separately, or other charges.
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">After the notice</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              If the tenant pays everything owed by the termination date,
              the notice is void and the tenancy continues.
            </li>
            <li>
              If the tenant doesn&apos;t pay and doesn&apos;t move out,
              apply to the Board on Form L1.
            </li>
            <li>
              Only the Landlord and Tenant Board can evict — the notice is
              the start of that process, not the end of it.
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">
            Mistakes that void the notice
          </h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              A termination date that&apos;s too early — counting the day
              you gave the notice, or forgetting the extra days for mail or
              courier delivery.
            </li>
            <li>
              Including charges that aren&apos;t rent — NSF fees, separately
              billed utilities, or other amounts. The N4 is for rent only.
            </li>
            <li>
              Using your own letter, or an old copy of the form, instead of
              the Board&apos;s current N4.
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">Tenants</h3>
          <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
            Paying everything owed by the termination date voids the notice
            and the tenancy continues. And don&apos;t move out on the
            termination date alone — only the Board can order an eviction,
            and there&apos;s a hearing first.
          </p>
          <p className="mt-5">
            <Link
              href="/notice-letter"
              className="font-bold text-accent-dark underline underline-offset-2 hover:text-navy"
            >
              Prepare the N4 wording in the notice-letter generator →
            </Link>
          </p>
          <p className="mt-2">
            <Link
              href="/checker?situation=eviction"
              className="font-bold text-accent-dark underline underline-offset-2 hover:text-navy"
            >
              Check an eviction notice in the rights checker →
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
