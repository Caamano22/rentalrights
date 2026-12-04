import { Suspense } from "react";
import type { Metadata } from "next";
import { CheckerTool } from "@/components/CheckerTool";
import {
  SITUATIONS,
  type ProvinceId,
  type SituationId,
} from "@/lib/provinces";

export const metadata: Metadata = {
  title: "Rights checker — rentalrights.ca",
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
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
          <p className="text-muted">Loading the rights checker…</p>
        </div>
      }
    >
      <CheckerLoader searchParams={searchParams} />
    </Suspense>
  );
}
