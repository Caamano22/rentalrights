import Link from "next/link";
import { FaqSchema } from "@/components/FaqSchema";
import { formatMoney } from "@/lib/provinces";

export type GuideSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

/** Shared layout for the year-specific rent-increase guides. All legal
 *  content stays in the page files, next to its official sources. */
export function SeasonalRentGuide({
  title,
  intro,
  rate,
  rateLabel,
  sections,
  faqs,
  calculatorHref,
  calculatorLabel,
  sources,
  tribunalName,
}: {
  title: string;
  intro: string;
  rate: number;
  rateLabel: string;
  sections: GuideSection[];
  faqs: { q: string; a: string }[];
  calculatorHref: string;
  calculatorLabel: string;
  sources: { href: string; label: string }[];
  tribunalName: string;
}) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <FaqSchema faqs={faqs} />
      <h1 className="font-display text-4xl font-bold tracking-tight text-navy">
        {title}
      </h1>
      <p className="mt-2 max-w-2xl text-muted">{intro}</p>

      <div className="mt-8 rounded-2xl border border-line bg-white p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold tracking-tight text-navy">
          What {rate}% looks like in dollars
        </h2>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">
          {rateLabel} These are arithmetic examples only, before checking
          whether the notice, timing and form are right.
        </p>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left text-[15px]">
            <thead>
              <tr className="border-b border-line text-navy">
                <th className="py-2 pr-4 font-bold">Current rent</th>
                <th className="py-2 pr-4 font-bold">Maximum increase</th>
                <th className="py-2 font-bold">New rent</th>
              </tr>
            </thead>
            <tbody>
              {[1500, 2000, 2500].map((rent) => {
                const increase = (rent * rate) / 100;
                return (
                  <tr key={rent} className="border-b border-line/60">
                    <td className="py-2.5 pr-4">{formatMoney(rent)}</td>
                    <td className="py-2.5 pr-4">
                      {formatMoney(increase)} a month
                    </td>
                    <td className="py-2.5 font-bold text-navy">
                      {formatMoney(rent + increase)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-5">
          <Link
            href={calculatorHref}
            className="font-bold text-accent-dark underline underline-offset-2 hover:text-navy"
          >
            {calculatorLabel} →
          </Link>
        </p>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {sections.map((s) => (
          <section
            key={s.heading}
            className="rounded-2xl border border-line bg-white p-6 sm:p-7"
          >
            <h2 className="font-display text-xl font-bold tracking-tight text-navy">
              {s.heading}
            </h2>
            {s.paragraphs?.map((p) => (
              <p
                key={p}
                className="mt-3 text-[15px] leading-relaxed text-ink/90"
              >
                {p}
              </p>
            ))}
            {s.bullets && (
              <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-ink/90">
                {s.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold tracking-tight text-navy">
          Questions people ask
        </h2>
        <div className="mt-5 space-y-3">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-line bg-bg px-5 py-4"
            >
              <summary className="cursor-pointer list-none text-[15px] font-bold text-navy marker:hidden [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-4">
                  {f.q}
                  <span
                    aria-hidden
                    className="mt-0.5 shrink-0 text-muted transition-transform group-open:rotate-180"
                  >
                    ▾
                  </span>
                </span>
              </summary>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                {f.a}
              </p>
            </details>
          ))}
        </div>

        <h2 className="mt-8 font-display text-xl font-bold tracking-tight text-navy">
          Related guides and tools
        </h2>
        <ul className="mt-3 space-y-2 text-[15px]">
          <li>
            <Link
              href="/rent-increase-by-province"
              className="font-bold text-accent-dark underline underline-offset-2 hover:text-navy"
            >
              Compare BC and Ontario rent increases
            </Link>
          </li>
          <li>
            <Link
              href="/checker?situation=rent"
              className="font-bold text-accent-dark underline underline-offset-2 hover:text-navy"
            >
              Check your situation in the rights checker
            </Link>
          </li>
          <li>
            <Link
              href="/document-pack"
              className="font-bold text-accent-dark underline underline-offset-2 hover:text-navy"
            >
              The $15 document pack for common tenant letters
            </Link>
          </li>
        </ul>

        <h2 className="mt-8 font-display text-xl font-bold tracking-tight text-navy">
          Official sources
        </h2>
        <ul className="mt-3 space-y-2 text-[15px]">
          {sources.map((s) => (
            <li key={s.href}>
              <a
                className="font-semibold text-navy underline underline-offset-2"
                href={s.href}
                target="_blank"
                rel="noreferrer"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted">
          General information, not legal advice. Confirm your situation with
          the {tribunalName} before acting.
        </p>
      </div>
    </div>
  );
}
