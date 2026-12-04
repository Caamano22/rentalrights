import Link from "next/link";
import { Logo } from "./Logo";

const NAV = [
  { href: "/checker", label: "Rights checker" },
  { href: "/calculator", label: "Rent calculator" },
  { href: "/letter", label: "Repair letter" },
  { href: "/checklist", label: "Renter checklist" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" aria-label="rentalrights.ca — home">
          <Logo />
        </Link>
        <nav aria-label="Tools" className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 text-sm font-semibold text-ink/80 hover:bg-slate-100 hover:text-navy"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/#pricing"
          className="rounded-full bg-navy px-4 py-2 text-sm font-bold text-white hover:bg-navy-dark"
        >
          Pricing
        </Link>
      </div>
      <nav
        aria-label="Tools (mobile)"
        className="flex gap-1 overflow-x-auto border-t border-line px-4 py-2 md:hidden"
      >
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-semibold text-ink/80 hover:bg-slate-100"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
