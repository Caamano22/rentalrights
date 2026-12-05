import Link from "next/link";
import type { Metadata } from "next";
import { ChecklistTool } from "@/components/ChecklistTool";
import { VideoPlayer } from "@/components/VideoPlayer";

export const metadata: Metadata = {
  title: "First-time renter checklist — rentalrights.ca",
  description:
    "Everything to check before you sign your first lease, in order — the deposit, the lease, and the move-in inspection. Free. General information, not legal advice.",
};

export default function ChecklistPage() {
  return (
    <>
      <section className="mx-auto max-w-5xl px-4 pt-10 sm:px-6">
        <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
          <h2 className="font-display text-2xl font-bold tracking-tight text-navy">
            Watch: First apartment? Check these 3 things first
          </h2>
          <div className="mx-auto mt-5 w-full max-w-[300px]">
            <VideoPlayer
              src="/videos/first-apartment.mp4"
              poster="/videos/first-apartment-poster.jpg"
              label="Video: First apartment? 3 things to check before you sign"
            />
          </div>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
            The deposit rules, the lease, and photos before you move in —
            the three things that protect you later.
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
      <ChecklistTool />
    </>
  );
}
