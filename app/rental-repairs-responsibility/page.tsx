import type { Metadata } from "next";
import Link from "next/link";
import { PROVINCES } from "@/lib/provinces";
import { VideoPlayer } from "@/components/VideoPlayer";

export const metadata: Metadata = {
  title:
    "Rental repairs in BC and Ontario: who is responsible, emergencies, and what to do if nothing happens — rentalrights.ca",
  description:
    "In BC and Ontario landlords are responsible for most repairs, normal wear and tear, and health and safety standards, while tenants handle basic upkeep and damage they, their guests, occupants or pets cause. How to request repairs in writing, how landlords should respond and document the work, BC's emergency-repair steps, Ontario's Form T6 and municipal property-standards routes, and why withholding rent is not the remedy. Free. General information, not legal advice.",
};

const FAQS: { q: string; a: string }[] = [
  {
    q: "Can I stop paying rent until the repair is done?",
    a: "Do not treat withholding rent as the remedy. In Ontario, the Landlord and Tenant Board says a tenant should not withhold any part of the rent without Board approval, and could face eviction for doing so. In British Columbia, the deduction the Residential Tenancy Branch describes is narrow: after the emergency-repair steps are followed, receipts and a written summary are sent, and the landlord still does not cover the cost. For regular repairs, use the tribunal route.",
  },
  {
    q: "The lease says the tenant pays for all repairs. Does that settle it?",
    a: "Not by itself. Both provinces put most repair and standards duties on the landlord, and tenant-caused damage on the tenant. In Ontario, a lease term that is inconsistent with the Residential Tenancies Act will not be enforced by the Landlord and Tenant Board. Read the clause against the provincial rule, and confirm your situation before paying or charging a bill.",
  },
  {
    q: "What if we disagree about whether it is wear and tear or damage?",
    a: "Evidence decides more than labels do: the move-in inspection, dated photos, the age of the item, messages, invoices and a tradesperson's notes. Normal wear and tear is the landlord's side in both provinces. Damage caused by the tenant, an occupant, a guest or, in British Columbia, a pet is the tenant's side. If you cannot agree, the tribunal can decide.",
  },
  {
    q: "How fast does a landlord have to act?",
    a: "Neither province gives one deadline for every repair. The request should allow a reasonable amount of time, and what is reasonable depends on urgency, safety and loss of use. A burst pipe or no heat is not the same as a cosmetic scuff. In British Columbia, only a Residential Tenancy Branch arbitrator can decide whether the time taken was reasonable in a dispute.",
  },
];

export default function RentalRepairsResponsibilityPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold tracking-tight text-navy">
        Rental repairs in BC and Ontario
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        The short version is similar in both provinces. Landlords look after
        most repairs, normal wear and tear, and health and safety standards.
        Tenants look after basic upkeep, report problems promptly, and pay
        for damage they cause. The hard parts are proving which side a
        problem falls on, giving a reasonable amount of time, and knowing
        what changes in an emergency. If something is broken now, start
        with the{" "}
        <Link
          href="/letter"
          className="font-semibold text-navy underline underline-offset-2"
        >
          repair-request letter generator
        </Link>{" "}
        or the{" "}
        <Link
          href="/checker?situation=repairs"
          className="font-semibold text-navy underline underline-offset-2"
        >
          rights checker
        </Link>
        .
      </p>

      <div className="mt-8 rounded-2xl border border-line bg-white p-5 sm:p-6">
        <h2 className="font-display text-2xl font-bold tracking-tight text-navy">
          Watch: Landlord ignoring that leak?
        </h2>
        <div className="mx-auto mt-5 w-full max-w-[300px]">
          <VideoPlayer
            src="/videos/repair-request.mp4"
            poster="/videos/repair-request-poster.jpg"
            label="Video: Landlord ignoring that leak? Put it in writing"
          />
        </div>
        <p className="mt-2 text-sm">
          <Link
            href="/videos"
            className="font-bold text-accent-dark underline underline-offset-2 hover:text-navy"
          >
            See all videos →
          </Link>
        </p>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {/* BC */}
        <div className="rounded-2xl border border-line bg-white p-6 sm:p-7">
          <h2 className="font-display text-xl font-bold tracking-tight text-navy">
            British Columbia — most repairs are the landlord&apos;s
          </h2>
          <h3 className="mt-5 font-bold text-ink">Who is responsible</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              Landlords are responsible for most repairs, including major
              heating and plumbing work, common areas, and normal wear and
              tear.
            </li>
            <li>
              That includes the basic features of a livable unit, such as
              heating, hot water, electricity, locks, walls, floors and
              ceilings, plus appliances and services listed in the tenancy
              agreement.
            </li>
            <li>
              Tenants handle basic upkeep and minor items such as light
              bulbs, keep the unit reasonably clean, and repair damage
              caused by people and pets living in or visiting the unit.
            </li>
            <li>
              Both sides share a duty to minimize loss. Report a leak early,
              move belongings out of harm&apos;s way, and arrange prompt or
              temporary protection while the full repair is organized.
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">Requesting a regular repair</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              Tenants must request repairs in writing, by email, letter or
              text message. Describe the problem, when it started, and how
              it affects use or safety.
            </li>
            <li>
              Allow a reasonable amount of time and keep a copy, with dated
              photos and every reply.
            </li>
            <li>
              A tenant who wants to do a regular repair and charge the
              landlord needs the landlord&apos;s written agreement first.
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">Emergencies</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              An emergency repair must be urgent, necessary for health or
              safety, and about a listed problem such as a major pipe or
              roof leak, blocked water or sewer pipes, the primary heating
              system, access locks, or the electrical system.
            </li>
            <li>
              Landlords must provide an emergency contact name and phone
              number. Tenants contact that person first.
            </li>
            <li>
              If there is no response, the tenant must make two attempts to
              phone the emergency contact and allow a reasonable amount of
              time before arranging the repair at a reasonable cost.
            </li>
            <li>
              Send all receipts and a written summary for reimbursement. If
              the landlord still does not cover the cost, the Residential
              Tenancy Branch says the tenant can deduct it from rent and
              should include a note explaining the deduction. The landlord
              may take over a repair already underway.
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">If the other side does not act</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              A tenant can apply for dispute resolution for a repair order
              and money for inconvenience. Poor or unsafe work can also be
              disputed, including a request to reduce rent for reduced use.
            </li>
            <li>
              If cost is the disagreement, the Branch&apos;s practical
              direction is to make the needed repair promptly, then have an
              arbitrator decide who should pay.
            </li>
            <li>
              A landlord who believes an emergency deduction was unnecessary,
              too costly, or caused by the tenant can request a monetary
              order.
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">Landlords</h3>
          <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
            Acknowledge the written request, inspect lawfully, give a realistic
            timeline, and keep quotes, invoices, photos and access notices.
            If you believe the tenant caused the damage, say why in writing
            and preserve the evidence instead of leaving a health, safety or
            usability problem unfixed while you argue about the bill.
          </p>
          <p className="mt-5">
            <Link
              href="/letter"
              className="font-bold text-accent-dark underline underline-offset-2 hover:text-navy"
            >
              Write the repair request →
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
            Ontario — good repair, Form T6, and property standards
          </h2>
          <h3 className="mt-5 font-bold text-ink">Who is responsible</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              Landlords must keep the rental property in a good state of
              repair, keep what they provide in working order, and obey
              health, safety, housing and maintenance standards.
            </li>
            <li>
              That duty applies even if the tenant knew about the problem
              when agreeing to rent the unit.
            </li>
            <li>
              Tenants must keep the unit ordinarily clean and repair or pay
              for damage caused by the tenant, a guest, or another person
              who lives in the unit, whether it was deliberate or careless.
            </li>
            <li>
              Tenants are not responsible for normal wear and tear, such as a
              carpet worn after years of normal use.
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">Requesting a regular repair</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              Ask the landlord in writing to fix the problem and keep a copy.
              Note the date it started, the effect on the unit, and any
              safety concern.
            </li>
            <li>
              Keep photos, work-order requests, letters, a log of
              conversations, and any municipal or provincial work orders.
            </li>
            <li>
              For entry to inspect or repair, the landlord generally needs
              24 hours&apos; written notice and a time between 8 a.m. and
              8 p.m. A genuine emergency is different.
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">Urgent problems and vital services</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              A landlord cannot shut off or interfere with vital services:
              heat from September 1 to June 15, electricity, fuel, or hot or
              cold water.
            </li>
            <li>
              Put an urgent problem in writing right away, and contact the
              municipality about property-standards enforcement as well as
              considering the Board. Ontario does not use British
              Columbia&apos;s two-phone-attempts emergency deduction process
              in the Board guidance covered here.
            </li>
            <li>
              Do not withhold rent on your own. The Board warns that a tenant
              could be evicted for withholding rent without Board approval.
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">If the other side does not act</h3>
          <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
            <li>
              If the landlord does not fix the problem within a reasonable
              time, the tenant can report it to local government, file Form
              T6, the Tenant Application about Maintenance, or do both.
            </li>
            <li>
              Form T6 remedies can include a rent abatement, an order that
              the landlord complete work by a specific date, authorization
              for tenant work with the landlord paying the cost, and
              out-of-pocket expenses.
            </li>
            <li>
              If the problem has already been fixed, Form T6 must be filed
              within one year of the date it was fixed. Current and former
              tenants can apply.
            </li>
            <li>
              If a tenant has not repaired damage they are responsible for,
              the landlord can apply to the Board. The Board can order the
              tenant to pay the repair cost or, in serious cases, evict.
            </li>
          </ul>
          <h3 className="mt-6 font-bold text-ink">Landlords</h3>
          <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
            Answer in writing, inspect with proper notice, schedule the work,
            and document delays that are outside your control. Keep the
            request, notices, photos, invoices and completion record together.
            For tenant-caused damage, identify the cause and cost with evidence
            rather than deducting from a rent deposit, which is only for the
            final rent period.
          </p>
          <p className="mt-5">
            <Link
              href="/checker?situation=repairs"
              className="font-bold text-accent-dark underline underline-offset-2 hover:text-navy"
            >
              Check a repair problem in the rights checker →
            </Link>
          </p>
          <p className="mt-2">
            <Link
              href="/landlord-entry-rules"
              className="font-bold text-accent-dark underline underline-offset-2 hover:text-navy"
            >
              Read the entry rules for repairs →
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
