import Link from "next/link";
import type { Metadata } from "next";
import { LetterTool } from "@/components/LetterTool";
import { VideoPlayer } from "@/components/VideoPlayer";

export const metadata: Metadata = {
  title: "Repair-request letter — rentalrights.ca",
  description:
    "Write a dated repair-request letter to your landlord — what's broken, when you reported it, and the paper trail if it reaches the tribunal. Free. General information, not legal advice.",
};

export default function LetterPage() {
  return (
    <>
      <section className="mx-auto max-w-5xl px-4 pt-10 sm:px-6">
        <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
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
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
            A text message isn&apos;t enough — put the repair request in
            writing, keep a copy, and take photos.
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
      <LetterTool />
    </>
  );
}
