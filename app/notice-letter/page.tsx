import Link from "next/link";
import { RelatedLinks } from "@/components/RelatedLinks";
import type { Metadata } from "next";
import { NoticeLetterTool } from "@/components/NoticeLetterTool";
import { VideoPlayer } from "@/components/VideoPlayer";

export const metadata: Metadata = {
  alternates: { canonical: "/notice-letter" },
  title: "Landlord Notice Letter Generator — BC & Ontario",
  description:
    "For landlords ending a tenancy in British Columbia or Ontario. Pick the reason, fill in the blanks, and get the wording for the right official form — with the notice period and the deadline that matters. Free. General information, not legal advice.",
};

export default function NoticeLetterPage() {
  return (
    <>
      <section className="mx-auto max-w-5xl px-4 pt-10 sm:px-6">
        <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
          <h2 className="font-display text-2xl font-bold tracking-tight text-navy">
            Watch: Tenant hasn&apos;t paid the rent?
          </h2>
          <div className="mx-auto mt-5 w-full max-w-[300px]">
            <VideoPlayer
              src="/videos/unpaid-rent-notice.mp4"
              poster="/videos/unpaid-rent-notice-poster.jpg"
              label="Video: Tenant hasn't paid the rent? Serve the right notice"
            />
          </div>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
            In BC it&apos;s a 10-day RTB-30 notice; in Ontario a 14-day N4.
            Get the form or the dates wrong and the notice is invalid.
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
      <NoticeLetterTool />
      <section className="mx-auto max-w-5xl px-4 pb-10 sm:px-6">
        <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
          <h2 className="font-display text-2xl font-bold tracking-tight text-navy">
            Landlords: watch — getting your place back for family
          </h2>
          <div className="mx-auto mt-5 w-full max-w-[300px]">
            <VideoPlayer
              src="/videos/landlords-own-use.mp4"
              poster="/videos/landlords-own-use-poster.jpg"
              label="Video: Need your place back for yourself or family?"
            />
          </div>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
            Three months&apos; notice in BC, 60 days on Ontario&apos;s N12 —
            and one month&apos;s rent as compensation either way. It has to
            be genuine.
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
        links={[{ href: "/tenant-not-paying-rent", label: "Tenant not paying rent: the notice process" }, { href: "/rent-increase-by-province", label: "Rent increase limits and notice" }, { href: "/landlord-checklist", label: "Landlord move-in & move-out checklist" }]}
      />
    </>
  );
}
