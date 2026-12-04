import { Suspense } from "react";
import type { Metadata } from "next";
import { CalculatorTool } from "@/components/CalculatorTool";
import type { ProvinceId } from "@/lib/provinces";

export const metadata: Metadata = {
  title: "Rent-increase calculator — rentalrights.ca",
  description:
    "Enter your rent and what your landlord is asking. It checks the amount against your province's published rent-increase limit and whether the notice was long enough. Free. General information, not legal advice.",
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
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
          <p className="text-muted">Loading the calculator…</p>
        </div>
      }
    >
      <CalculatorLoader searchParams={searchParams} />
    </Suspense>
  );
}
