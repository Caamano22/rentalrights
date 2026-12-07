import type { Metadata } from "next";
import Link from "next/link";
import { PROVINCES, formatMoney } from "@/lib/provinces";

export const metadata: Metadata = {
  title:
    "Damage deposits in BC and Ontario: what landlords can and can't charge — rentalrights.ca",
  description:
    "In BC a landlord can charge a security deposit of at most half a month's rent, plus up to half a month more as a pet deposit — $1,000 each on a $2,000 rent — and must return it within 15 days of the tenancy ending and getting your forwarding address in writing. In Ontario there is no damage deposit at all: only a last month's rent deposit, which must be applied to the final month, with interest owed each year. Plus the move-in inspection rules that decide deposit claims. Free. General information, not legal advice.",
};

const BC = PROVINCES.BC;
const ON = PROVINCES.ON;

/** Worked example: the most a landlord can hold on a $2,000/month rent. */
const EXAMPLE_RENT = 2000;

/** BC caps each deposit at half a month's rent. */
const HALF_MONTH = EXAMPLE_RENT / 2;

const FAQS: { q: string; a: string }[] = [
  {
    q: "My Ontario landlord asked for a damage deposit and a key deposit. Is that allowed?",
    a: "The damage deposit isn't — Ontario doesn't allow a security or damage deposit at all, only a last month's rent deposit. A key deposit is different only up to a point: anything labelled a “damage deposit” or “key deposit” above the cost of the key isn't allowed. Check what you actually paid before you sign.",
  },
  {
    q: "How much can a BC landlord hold in deposits, in total?",
    a: "Up to one month's rent across both deposits: a security deposit of at most half a month's rent, plus a pet deposit of up to half a month more if you have a pet. On a $2,000 rent that's $1,000 plus $1,000 — $2,000 in deposits at most. Anything beyond those two deposits, check the details for your province before paying it.",
  },
  {
    q: "When does a BC landlord have to give the deposit back?",
    a: "Within 15 days after the tenancy ends and you give the landlord your forwarding address in writing — that written address is what starts the 15-day clock. Instead of returning it, the landlord can apply to the Residential Tenancy Branch to keep some of it. If the 15 days pass with no return and no application, you can apply to the RTB — and the landlord can be ordered to pay double.",
  },
  {
    q: "We skipped the move-in inspection. Does it really matter?",
    a: "In BC, yes — a move-in inspection isn't optional there, and a landlord who skips it may lose the right to claim against the damage deposit at move-out. In Ontario an inspection isn't required, but do one anyway: it's the only proof of what the place looked like on day one. In both provinces, ordinary wear and tear is on the landlord and real damage is on the tenant — the signed report and photos are what separate the two.",
  },
];

export default function DamageDepositRulesPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold tracking-tight text-navy">
        Damage deposits in BC and Ontario
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        What a landlord can ask for at move-in is one of the biggest
        differences between the two provinces. British Columbia allows a
        security deposit and a pet deposit, each capped at half a
        month&apos;s rent. Ontario allows no damage deposit at all — only a
        last month&apos;s rent deposit. Here is what landlords can and
        can&apos;t charge in each province, what the maximums look like in
        dollars, and how the move-in inspection protects both sides when the
        tenancy ends. Renting your first place? The{" "}
        <Link
          href="/checklist"
          className="font-semibold text-navy underline underline-offset-2"
        >
          first-time renter checklist
        </Link>{" "}
        walks through the deposit before you sign.
      </p>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {/* BC */}
        <div className="rounded-2xl border border-line bg-white p-6 sm:p-7">
          <h2 className="font-display text-xl font-bold tracking-tight text-navy">
            British Columbia — half a month, plus a pet deposit
          </h2>
          <h3 className="mt-5 font-bold text-ink">What a landlord can charge</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>The rule in one line: {BC.depositRule}.</li>
            <li>
              A security deposit of at most half a month&apos;s rent.
            </li>
            <li>
              Plus a pet deposit of up to half a month&apos;s rent more, if
              you have a pet — a BC landlord can also say no to pets
              altogether.
            </li>
            <li>
              Anything beyond those two deposits — check the details for
              your province before paying it.
            </li>
          </ul>
          <div className="mt-6 rounded-xl bg-accent-soft p-4">
            <h3 className="font-bold text-ink">
              In dollars: a {formatMoney(EXAMPLE_RENT)} rent
            </h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-ink/90">
              The security deposit can be at most {formatMoney(HALF_MONTH)} —
              half the monthly rent. With a pet, the pet deposit can add
              another {formatMoney(HALF_MONTH)}, so the most a landlord can
              hold in deposits is {formatMoney(EXAMPLE_RENT)}: one
              month&apos;s rent in total.
            </p>
          </div>
          <h3 className="mt-6 font-bold text-ink">Getting it back</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              The landlord has 15 days after the tenancy ends and you give
              them your forwarding address in writing to return the deposit,
              or apply to the RTB to keep some of it.
            </li>
            <li>
              Send your forwarding address in writing — the 15-day clock
              doesn&apos;t start without it.
            </li>
            <li>
              If the 15 days pass with no return and no application, you can
              apply to the RTB — and the landlord can be ordered to pay
              double.
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">The move-in inspection</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              In BC, a move-in inspection isn&apos;t optional. Landlord and
              tenant walk through the unit together, note every scratch and
              scuff, and both sign the report.
            </li>
            <li>
              Skip it, and the landlord may lose the right to claim against
              the damage deposit when the tenant moves out.
            </li>
            <li>
              Ordinary wear and tear is on the landlord; real damage is on
              the tenant — but the claim needs proof: the move-in inspection
              report and photos.
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">Landlords</h3>
          <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
            Stay within the caps — half a month&apos;s rent for the security
            deposit, half a month more for a pet deposit. To keep any of it
            at move-out you need the tenant&apos;s written agreement to
            deduct, or an RTB order. And return the deposit within 15 days
            of the tenancy ending and receiving the forwarding address in
            writing, or apply to the RTB — missing the deadline can mean
            being ordered to pay double.
          </p>
          <p className="mt-5">
            <Link
              href="/checker?situation=deposit"
              className="font-bold text-accent-dark underline underline-offset-2 hover:text-navy"
            >
              Check a deposit problem in the rights checker →
            </Link>
          </p>
          <p className="mt-2">
            <Link
              href="/inspection-report"
              className="font-bold text-accent-dark underline underline-offset-2 hover:text-navy"
            >
              Build the move-in inspection report →
            </Link>
          </p>
        </div>

        {/* Ontario */}
        <div className="rounded-2xl border border-line bg-white p-6 sm:p-7">
          <h2 className="font-display text-xl font-bold tracking-tight text-navy">
            Ontario — no damage deposit at all
          </h2>
          <h3 className="mt-5 font-bold text-ink">What a landlord can charge</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              {ON.depositRule}: a rent deposit equal to one month&apos;s
              rent, collected at move-in and held for the final month.
            </li>
            <li>
              No security deposit, and no damage deposit — asking for one is
              not allowed, whatever it&apos;s called.
            </li>
            <li>
              A key deposit can&apos;t be more than the cost of the key:
              anything labelled a “damage deposit” or “key deposit” above
              the cost of the key isn&apos;t allowed.
            </li>
            <li>
              No pet deposit either — and a no-pets clause in an Ontario
              lease is void, so a landlord can&apos;t enforce one.
            </li>
          </ul>
          <div className="mt-6 rounded-xl bg-accent-soft p-4">
            <h3 className="font-bold text-ink">
              In dollars: a {formatMoney(EXAMPLE_RENT)} rent
            </h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-ink/90">
              The only deposit is the last month&apos;s rent deposit:{" "}
              {formatMoney(EXAMPLE_RENT)}, held and then applied to your
              final month. The most a landlord can charge as a damage or pet
              deposit is {formatMoney(0)} — if it&apos;s on the lease as an
              extra charge, it shouldn&apos;t be.
            </p>
          </div>
          <h3 className="mt-6 font-bold text-ink">How the rent deposit works</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              The landlord must hold the deposit and apply it to your final
              month&apos;s rent — it isn&apos;t a damage fund and can&apos;t
              be spent on repairs.
            </li>
            <li>
              Interest is owed to you on the deposit each year.
            </li>
            <li>
              If the deposit wasn&apos;t applied to your final month, or the
              interest wasn&apos;t paid, that&apos;s a Landlord and Tenant
              Board (T1) application.
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">The move-in inspection</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              An inspection isn&apos;t required in Ontario — but do one
              anyway. It&apos;s the only proof of what the place looked like
              on day one.
            </li>
            <li>
              There&apos;s no deposit to deduct damage from, so a landlord
              claiming for damage has to go through the Landlord and Tenant
              Board — and the claim still needs proof.
            </li>
            <li>
              Ordinary wear and tear is on the landlord in Ontario too; real
              damage is on the tenant, and the walkthrough record is what
              separates the two.
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">Landlords</h3>
          <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
            Collect only a last month&apos;s rent deposit — no damage or
            security deposit, and no pet deposit. Apply the deposit to the
            tenant&apos;s final month and pay the interest owed each year.
            For damage, there is no deposit to deduct from: claim through
            the Landlord and Tenant Board, with the move-in inspection and
            photos as your proof.
          </p>
          <p className="mt-5">
            <Link
              href="/checker?situation=deposit"
              className="font-bold text-accent-dark underline underline-offset-2 hover:text-navy"
            >
              Check a deposit problem in the rights checker →
            </Link>
          </p>
          <p className="mt-2">
            <Link
              href="/landlord-checklist"
              className="font-bold text-accent-dark underline underline-offset-2 hover:text-navy"
            >
              Run the move-in / move-out checklist →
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
