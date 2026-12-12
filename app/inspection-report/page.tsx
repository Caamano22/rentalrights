import Link from "next/link";
import { RelatedLinks } from "@/components/RelatedLinks";
import type { Metadata } from "next";
import { InspectionReportTool } from "@/components/InspectionReportTool";
import { VideoPlayer } from "@/components/VideoPlayer";

export const metadata: Metadata = {
  alternates: { canonical: "/inspection-report" },
  title: "Move-In & Move-Out Inspection Report — BC & Ontario",
  description:
    "Move-in and move-out walkthrough report for British Columbia and Ontario. Rate every room, record meter readings, keys and alarms, and get a signed-ready report both parties keep. Free. General information, not legal advice.",
};

export default function InspectionReportPage() {
  return (
    <>
      <section className="mx-auto max-w-5xl px-4 pt-10 sm:px-6">
        <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
          <h2 className="font-display text-2xl font-bold tracking-tight text-navy">
            Watch: Do the walkthrough — or lose your deposit claim
          </h2>
          <div className="mx-auto mt-5 w-full max-w-[300px]">
            <VideoPlayer
              src="/videos/move-in-inspection.mp4"
              poster="/videos/move-in-inspection-poster.jpg"
              label="Video: New tenant moving in? Do the walkthrough"
            />
          </div>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
            In BC the move-in inspection is required — skip it and you may
            lose the right to claim against the damage deposit.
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
      <InspectionReportTool />
      <RelatedLinks
        links={[{ href: "/damage-deposit-rules", label: "Damage deposit rules in BC & Ontario" }, { href: "/landlord-checklist", label: "Landlord move-in & move-out checklist" }, { href: "/checklist", label: "First apartment checklist" }]}
      />
    </>
  );
}
