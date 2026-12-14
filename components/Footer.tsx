import { PROVINCES } from "@/lib/provinces";

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <p className="text-sm leading-relaxed text-muted">
          <strong className="text-ink">General information, not legal advice.</strong>{" "}
          rentalrights.ca gives plain-language information about residential
          tenancy rules in British Columbia and Ontario. Rules change, and
          exemptions apply. Confirm your own situation with the{" "}
          <a
            className="font-semibold text-navy underline underline-offset-2"
            href={PROVINCES.BC.tribunalUrl}
            target="_blank"
            rel="noreferrer"
          >
            BC Residential Tenancy Branch
          </a>{" "}
          or the{" "}
          <a
            className="font-semibold text-navy underline underline-offset-2"
            href={PROVINCES.ON.tribunalUrl}
            target="_blank"
            rel="noreferrer"
          >
            Ontario Landlord and Tenant Board
          </a>{" "}
          before acting. Figures shown are the published limits, checked
          December 3, 2026.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          rentalrights.ca is a tool, not a blog.{" "}
          <a
            className="font-semibold text-navy underline underline-offset-2"
            href="https://www.geddit.ca"
            target="_blank"
            rel="noreferrer"
          >
            Geddit (geddit.ca)
          </a>{" "}
          is the companion question-and-answer site — the tool gives the quick
          answer, Geddit has the deep answers.
        </p>
        <div className="mt-8 border-t border-line pt-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
            More from Caamo Labs
          </p>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            <li>
              <a className="font-semibold text-navy underline underline-offset-2" href="https://www.geddit.ca" target="_blank" rel="noreferrer">
                Geddit
              </a>
              <span className="block text-sm text-muted">Got a problem? Get a plan — everyday problems in BC, sorted step by step.</span>
            </li>
            <li>
              <a className="font-semibold text-navy underline underline-offset-2" href="https://www.askemall.com" target="_blank" rel="noreferrer">
                AskEmAll
              </a>
              <span className="block text-sm text-muted">One question, several AI answers side by side.</span>
            </li>
            <li>
              <a className="font-semibold text-navy underline underline-offset-2" href="https://www.stratarights.ca" target="_blank" rel="noreferrer">
                StrataRights
              </a>
              <span className="block text-sm text-muted">Strata and condo tools for BC and Ontario owners and councils.</span>
            </li>
            <li>
              <a className="font-semibold text-navy underline underline-offset-2" href="https://www.travelrights.ca" target="_blank" rel="noreferrer">
                TravelRights
              </a>
              <span className="block text-sm text-muted">Travel problems solved — flights, passports, cruises and rail.</span>
            </li>
          </ul>
        </div>
        <p className="mt-6 text-xs text-muted">
          RentalRights is a Caamo Labs project.
        </p>
        <p className="mt-2 text-xs text-muted">
          © 2026 rentalrights.ca — Know your rights. Know your next step.
        </p>
      </div>
    </footer>
  );
}
