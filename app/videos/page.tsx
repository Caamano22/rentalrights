import Link from "next/link";
import type { Metadata } from "next";
import { VideoPlayer } from "@/components/VideoPlayer";

export const metadata: Metadata = {
  alternates: { canonical: "/videos" },
  title: "BC & Ontario Tenant and Landlord Rights Videos",
  description:
    "Short videos that explain your tenancy rights in plain language — BC and Ontario. Watch a rule in under a minute, then use the tool it points to. General information, not legal advice.",
};

const VIDEOS = [
  {
    slug: "tenant-damage-pets",
    title: "Tenant damage and pets: who pays?",
    description:
      "Ordinary wear and tear is on you, the landlord, in both provinces. Real damage is on the tenant — but you need proof: the move-in inspection and photos. In BC, you can claim against the damage or pet deposit, or apply to the RTB. In Ontario there's no damage deposit at all — you apply to the LTB. And pets? In BC you can say no, or charge a pet deposit. In Ontario, a no-pets clause is void — you can't enforce it.",
    duration: "0:44",
    src: "/videos/tenant-damage-pets.mp4",
    poster: "/videos/tenant-damage-pets-poster.jpg",
    ctaHref: "/checker",
    ctaLabel: "Check your situation",
  },
  {
    slug: "landlords-own-use",
    title: "Need your place back for yourself or family?",
    description:
      "In BC, ending a tenancy for landlord's use takes three months' notice, served through the RTB portal, and you owe your tenant one month's rent as compensation. In Ontario, it's the N12: 60 days' notice, and one month's compensation. Either way, it has to be genuine — you or your family must actually move in. Serve it wrong, and your tenant can dispute it and stay.",
    duration: "0:39",
    src: "/videos/landlords-own-use.mp4",
    poster: "/videos/landlords-own-use-poster.jpg",
    ctaHref: "/notice-letter",
    ctaLabel: "Generate your notice",
  },
  {
    slug: "raising-rent-landlord",
    title: "Raising the rent? Go over the limit and it doesn't count",
    description:
      "In BC, the maximum for 2026 is 2.3 percent — once every 12 months, with three full months' notice on the official RTB-7 form. In Ontario, the guideline is 2.1 percent, with 90 days' notice on an N1 — though newer units, first occupied after November 2018, are exempt from the cap. Ask for more than you're allowed, and your tenant can dispute it — and pay the old rent until you do it properly.",
    duration: "0:45",
    src: "/videos/raising-rent-landlord.mp4",
    poster: "/videos/raising-rent-landlord-poster.jpg",
    ctaHref: "/calculator",
    ctaLabel: "Check your number",
  },
  {
    slug: "first-apartment",
    title: "First apartment? 3 things to check before you sign",
    description:
      "One: the deposit. In BC, your landlord can ask for at most half a month's rent as a damage deposit. In Ontario, a damage deposit isn't allowed at all — just last month's rent. Two: get the lease in writing, and read what's included — heat, parking, laundry. Three: walk through the unit and take photos of every mark and scuff before you move a thing in. That's your proof when you move out.",
    duration: "0:37",
    src: "/videos/first-apartment.mp4",
    poster: "/videos/first-apartment-poster.jpg",
    ctaHref: "/checklist",
    ctaLabel: "Run the checklist",
  },
  {
    slug: "move-in-inspection",
    title: "New tenant moving in? Do the walkthrough",
    description:
      "In BC, a move-in inspection isn't optional. You and your tenant go through the unit together, note every scratch and scuff, and both sign the report. Skip it, and you may lose the right to claim against the damage deposit when they move out. In Ontario, an inspection isn't required — but do one anyway. It's the only proof of what the place looked like on day one.",
    duration: "0:34",
    src: "/videos/move-in-inspection.mp4",
    poster: "/videos/move-in-inspection-poster.jpg",
    ctaHref: "/inspection-report",
    ctaLabel: "Do the inspection report",
  },
  {
    slug: "repair-request",
    title: "Landlord ignoring that leak? Put it in writing",
    description:
      "In BC and Ontario, your landlord has to keep your place in good repair. Write down what's broken and when it started, ask for it to be fixed, and keep a copy with photos. If they still don't act, you can apply to the tenancy board — the RTB in BC, the LTB in Ontario — for an order that the repairs get done.",
    duration: "0:38",
    src: "/videos/repair-request.mp4",
    poster: "/videos/repair-request-poster.jpg",
    ctaHref: "/letter",
    ctaLabel: "Write the letter",
  },
  {
    slug: "unpaid-rent-notice",
    title: "Tenant hasn't paid the rent? Serve the right notice",
    description:
      "Don't change the locks — that can cost you the eviction. In BC, unpaid rent is a 10-day notice on Form RTB-30, and the tenant has 5 days to pay in full or dispute it. In Ontario it's a 14-day N4 notice, and paying in full voids it. A wrong form, wrong dates, or wrong service can make the notice invalid.",
    duration: "0:43",
    src: "/videos/unpaid-rent-notice.mp4",
    poster: "/videos/unpaid-rent-notice-poster.jpg",
    ctaHref: "/notice-letter",
    ctaLabel: "Build the notice",
  },
  {
    slug: "landlord-entry",
    title: "Can your landlord just walk in?",
    description:
      "In BC and Ontario, a landlord needs 24 hours' written notice and a proper reason to enter — repairs, showing the unit, or an inspection. The exception is a real emergency. If they walk in without notice, you can dispute it.",
    duration: "0:43",
    src: "/videos/landlord-entry.mp4",
    poster: "/videos/landlord-entry-poster.jpg",
    ctaHref: "/checker",
    ctaLabel: "Try the rights checker",
  },
  {
    slug: "bc-rent-increase-2026",
    title: "BC rent increases: 3 things to check before you pay",
    description:
      "In BC a rent increase is capped at 2.3% for 2026, can happen only once every 12 months, and needs 3 full months' notice on the RTB-7 form. If any of those is wrong, the increase isn't valid.",
    duration: "0:36",
    src: "/videos/bc-rent-increase-2026.mp4",
    poster: "/videos/bc-rent-increase-2026-poster.jpg",
    ctaHref: "/calculator",
    ctaLabel: "Try the rent-increase calculator",
  },
];

export default function VideosPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold tracking-tight text-navy">
        Videos
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        Short videos that explain your rights in plain language. New ones
        are added here first.
      </p>
      <div className="mt-8 grid gap-4">
        {VIDEOS.map((v) => (
          <article
            key={v.slug}
            className="rounded-2xl border border-line bg-white p-5 sm:p-6"
          >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <div className="mx-auto w-full max-w-[260px] shrink-0 sm:mx-0">
                <VideoPlayer
                  src={v.src}
                  poster={v.poster}
                  label={`Video: ${v.title}`}
                />
              </div>
              <div>
                <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-accent-dark">
                  {v.duration}
                </p>
                <h2 className="mt-2 text-xl font-bold text-navy">
                  {v.title}
                </h2>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">
                  {v.description}
                </p>
                <p className="mt-4 text-sm">
                  <Link
                    href={v.ctaHref}
                    className="font-bold text-accent-dark underline underline-offset-2 hover:text-navy"
                  >
                    {v.ctaLabel} →
                  </Link>
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted">
        General information only, not legal advice.
      </p>
    </div>
  );
}
