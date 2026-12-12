import { Suspense } from "react";
import Link from "next/link";
import { RelatedLinks } from "@/components/RelatedLinks";
import type { Metadata } from "next";
import { CheckerTool } from "@/components/CheckerTool";
import { VideoPlayer } from "@/components/VideoPlayer";
import {
  SITUATIONS,
  type ProvinceId,
  type SituationId,
} from "@/lib/provinces";

export const metadata: Metadata = {
  alternates: { canonical: "/checker" },
  title: "Tenant & Landlord Rights Checker — BC & Ontario",
  description:
    "Pick your province and situation — rent increase, eviction notice, repairs, deposit, landlord entry, or breaking a lease — and get the rule in plain language, the deadline that matters, and what to do today. Free. General information, not legal advice.",
};

function isSituation(v: string | undefined): v is SituationId {
  return !!v && SITUATIONS.some((s) => s.id === v);
}

function isProvince(v: string | undefined): v is ProvinceId {
  return v === "BC" || v === "ON";
}

async function CheckerLoader({
  searchParams,
}: {
  searchParams: Promise<{ province?: string; situation?: string }>;
}) {
  const params = await searchParams;
  return (
    <CheckerTool
      initialProvince={isProvince(params.province) ? params.province : "BC"}
      initialSituation={
        isSituation(params.situation) ? params.situation : "rent"
      }
    />
  );
}

export default function CheckerPage({
  searchParams,
}: {
  searchParams: Promise<{ province?: string; situation?: string }>;
}) {
  return (
    <>
      <section className="mx-auto max-w-5xl px-4 pt-10 sm:px-6">
        <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
          <h2 className="font-display text-2xl font-bold tracking-tight text-navy">
            Watch: Can your landlord just walk in?
          </h2>
          <div className="mx-auto mt-5 w-full max-w-[300px]">
            <VideoPlayer
              src="/videos/landlord-entry.mp4"
              poster="/videos/landlord-entry-poster.jpg"
              label="Video: Can your landlord just walk in?"
            />
          </div>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
            In BC and Ontario your landlord needs 24 hours&apos; written
            notice — except in a real emergency.
          </p>
          <p className="mt-2 text-sm">
            <Link
              href="/videos"
              className="font-bold text-accent-dark underline underline-offset-2 hover:text-navy"
            >
              See all videos →
            </Link>
          </p>
        </div>
      </section>
      <Suspense
        fallback={
          <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
            <p className="text-muted">Loading the rights checker…</p>
          </div>
        }
      >
        <CheckerLoader searchParams={searchParams} />
      </Suspense>
      <section className="mx-auto max-w-5xl px-4 pb-10 sm:px-6">
        <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
          <h2 className="font-display text-2xl font-bold tracking-tight text-navy">
            Landlords: watch — damage, wear and tear, and pets
          </h2>
          <div className="mx-auto mt-5 w-full max-w-[300px]">
            <VideoPlayer
              src="/videos/tenant-damage-pets.mp4"
              poster="/videos/tenant-damage-pets-poster.jpg"
              label="Video: Tenant damage and pets — who pays?"
            />
          </div>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
            Wear and tear is your cost. Real damage is the tenant&apos;s —
            if you have the inspection and photos to prove it.
          </p>
          <p className="mt-2 text-sm">
            <Link
              href="/videos"
              className="font-bold text-accent-dark underline underline-offset-2 hover:text-navy"
            >
              See all videos →
            </Link>
          </p>
        </div>
      </section>
      <RelatedLinks
        links={[{ href: "/rent-increase-by-province", label: "BC rent increase limit 2026 & Ontario guideline" }, { href: "/damage-deposit-rules", label: "Damage deposit rules in BC & Ontario" }, { href: "/landlord-entry-rules", label: "How much notice must a landlord give to enter?" }, { href: "/tenant-not-paying-rent", label: "Tenant not paying rent: the notice process" }]}
      />
    </>
  );
}
