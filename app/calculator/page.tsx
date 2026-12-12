import { Suspense } from "react";
import Link from "next/link";
import { RelatedLinks } from "@/components/RelatedLinks";
import type { Metadata } from "next";
import { CalculatorTool } from "@/components/CalculatorTool";
import { VideoPlayer } from "@/components/VideoPlayer";
import type { ProvinceId } from "@/lib/provinces";

export const metadata: Metadata = {
  alternates: { canonical: "/calculator" },
  title: "BC & Ontario Rent Increase Calculator 2026",
  description:
    "Check a rent increase against the limit — BC 2.3% in 2026, Ontario's guideline 2.1% — as a tenant checking a notice or a landlord setting the amount. Free.",
};

async function CalculatorLoader({
  searchParams,
}: {
  searchParams: Promise<{ province?: string }>;
}) {
  const params = await searchParams;
  const initialProvince: ProvinceId =
    params.province === "ON" ? "ON" : "BC";
  return <CalculatorTool initialProvince={initialProvince} />;
}

export default function CalculatorPage({
  searchParams,
}: {
  searchParams: Promise<{ province?: string }>;
}) {
  return (
    <>
      <section className="mx-auto max-w-5xl px-4 pt-10 sm:px-6">
        <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
          <h2 className="font-display text-2xl font-bold tracking-tight text-navy">
            Watch: BC rent increases in 36 seconds
          </h2>
          <div className="mx-auto mt-5 w-full max-w-[300px]">
            <VideoPlayer
              src="/videos/bc-rent-increase-2026.mp4"
              poster="/videos/bc-rent-increase-2026-poster.jpg"
              label="Video: BC rent increases — 3 things to check before you pay"
            />
          </div>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
            Three things to check before you pay a rent increase in BC — the
            amount, the timing, and the notice.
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
            <p className="text-muted">Loading the calculator…</p>
          </div>
        }
      >
        <CalculatorLoader searchParams={searchParams} />
      </Suspense>
      <section className="mx-auto max-w-5xl px-4 pb-10 sm:px-6">
        <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
          <h2 className="font-display text-2xl font-bold tracking-tight text-navy">
            Landlords: watch — raising the rent the legal way
          </h2>
          <div className="mx-auto mt-5 w-full max-w-[300px]">
            <VideoPlayer
              src="/videos/raising-rent-landlord.mp4"
              poster="/videos/raising-rent-landlord-poster.jpg"
              label="Video: Raising the rent on your tenant? Go over the legal limit and the increase doesn't count"
            />
          </div>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
            Over the cap or short on notice, and the increase doesn&apos;t
            count — your tenant can dispute it and pay the old rent.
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
        links={[{ href: "/rent-increase-by-province", label: "BC rent increase limit 2026 & Ontario guideline" }, { href: "/checker", label: "Tenant & landlord rights checker" }, { href: "/notice-letter", label: "Landlord notice letter generator" }]}
      />
    </>
  );
}
