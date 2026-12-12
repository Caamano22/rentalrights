import Link from "next/link";

/** Server-rendered related guides/tools, so tool pages link back to the
 *  guides that explain them (and vice versa) without relying on JS. */
export function RelatedLinks({
  links,
}: {
  links: { href: string; label: string }[];
}) {
  return (
    <section className="mx-auto max-w-5xl px-4 pb-10 sm:px-6">
      <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
        <h2 className="font-display text-xl font-bold tracking-tight text-navy">
          Related guides and tools
        </h2>
        <ul className="mt-3 space-y-2 text-[15px]">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="font-bold text-accent-dark underline underline-offset-2 hover:text-navy"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
