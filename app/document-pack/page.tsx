import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { BuyPackButton } from "@/components/BuyPackButton";
import { PackLetterTool } from "@/components/PackLetterTool";
import { getEntitlements } from "@/lib/entitlements";
import { PACK_LETTERS } from "@/lib/pack";

export const metadata: Metadata = {
  alternates: { canonical: "/document-pack" },
  title: "Tenant Letter Templates for BC & Ontario — $15 Pack",
  description:
    "Three tenant letters with province-specific wording for BC and Ontario — the full repair request letter, a response to an eviction notice, and a deposit return demand — each with the deadline that matters and the next steps. $15 one-time. General information, not legal advice.",
};

export default function DocumentPackPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold tracking-tight text-navy">
        The document pack
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        Three letters, written for your province: the full repair request
        letter, a response to an eviction notice, and a deposit return
        demand. Each one comes with the deadline that matters and the next
        steps if your landlord doesn&apos;t respond. One payment of $15 —
        no subscription.
      </p>
      <p className="mt-3 max-w-2xl text-muted">
        The repair letter in the free generator is sample wording. The
        pack versions carry the province-specific wording — the repair
        duty, the dispute window, the 15-day deposit rule in BC, the
        deposit limits in Ontario — drawn from the same verified rules as
        the rights checker. Every letter is draft wording you check
        against your own documents before sending.
      </p>

      <div className="mt-8 grid gap-4">
        {PACK_LETTERS.map((letter) => (
          <div
            key={letter.id}
            className="rounded-2xl border border-line bg-white p-6 sm:p-7"
          >
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2 className="font-display text-xl font-bold tracking-tight text-navy">
                {letter.title}
              </h2>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                  letter.id === "repair"
                    ? "bg-amber-100 text-amber-900"
                    : "bg-navy text-white"
                }`}
              >
                {letter.id === "repair"
                  ? "Full version — the free one is a sample"
                  : "Pack only — not in the free tools"}
              </span>
            </div>
            <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">
              {letter.blurb}
            </p>
          </div>
        ))}
      </div>

      <Suspense
        fallback={
          <div className="mt-8 rounded-2xl border border-line bg-white p-6 sm:p-7">
            <p className="text-[15px] text-muted">Checking the pack…</p>
          </div>
        }
      >
        <PackPanel />
      </Suspense>

      <p className="mt-8 max-w-2xl text-sm text-muted">
        Not sure yet? The sample repair letter is free in the{" "}
        <Link
          href="/letter"
          className="font-bold text-accent-dark underline underline-offset-2 hover:text-navy"
        >
          letter generator
        </Link>{" "}
        — the pack adds the full wording and the other two letters.
        General information, not legal advice.
      </p>
    </div>
  );
}

/**
 * The buy / owned panel. Reads the signed entitlement cookie on the
 * server (Cache Components: runtime data, so it sits behind the
 * Suspense boundary above) and renders the letter generator ONLY for
 * visitors who own the pack — the unlock is checked here, server-side,
 * never in the browser.
 */
async function PackPanel() {
  const ent = await getEntitlements();

  if (ent.pack) {
    return (
      <div className="mt-8">
        <div className="rounded-2xl border-2 border-navy bg-white p-6 sm:p-7">
          <h2 className="font-display text-xl font-bold tracking-tight text-navy">
            You own the document pack
          </h2>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">
            It&apos;s unlocked on this browser. Pick your province and a
            letter below — the wording, deadlines and next steps adjust to
            both. Nothing you type is sent or stored anywhere.
          </p>
        </div>
        <PackLetterTool />
      </div>
    );
  }

  return (
    <div className="mt-8 grid gap-4 lg:grid-cols-2">
      <div className="rounded-2xl border border-line bg-white p-6 sm:p-7">
        <h2 className="font-display text-xl font-bold tracking-tight text-navy">
          Who it&apos;s for
        </h2>
        <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-muted">
          <li className="border-t border-line pt-2">
            A tenant whose repair request needs the full wording — the
            duty, the tribunal route, and the paper trail spelled out.
          </li>
          <li className="border-t border-line pt-2">
            A tenant holding an eviction notice, where the dispute window
            is days long and missing it means the notice stands.
          </li>
          <li className="border-t border-line pt-2">
            Anyone in BC or Ontario — the wording, deadlines and tribunals
            are province-specific: RTB in BC, the Landlord and Tenant
            Board in Ontario.
          </li>
        </ul>
      </div>

      <div className="rounded-2xl border-2 border-navy bg-bg p-6 sm:p-7">
        <h2 className="font-display text-xl font-bold tracking-tight text-navy">
          Get the pack
        </h2>
        <p className="mt-2">
          <span className="font-display text-4xl font-bold text-navy">
            $15
          </span>{" "}
          <span className="text-sm text-muted">one-time</span>
        </p>
        <ul className="mt-4 space-y-2 text-sm text-muted">
          <li className="border-t border-line pt-2">
            Repair request letter — full province-specific version
          </li>
          <li className="border-t border-line pt-2">
            Response to an eviction notice (BC &amp; Ontario)
          </li>
          <li className="border-t border-line pt-2">
            Deposit return demand (BC &amp; Ontario)
          </li>
          <li className="border-t border-line pt-2">
            The deadline and next steps for every letter
          </li>
        </ul>
        <div className="mt-5">
          <BuyPackButton>Get the document pack</BuyPackButton>
        </div>
        <p className="mt-4 text-sm text-muted">
          General information, not legal advice. If your dispute is worth
          real money, a lawyer&apos;s hour costs less than a lost deposit.
        </p>
      </div>
    </div>
  );
}
