import type { Metadata } from "next";
import { RelatedLinks } from "@/components/RelatedLinks";

// The checklist itself is a client component, so its metadata lives here.
export const metadata: Metadata = {
  alternates: { canonical: "/landlord-checklist" },
  title: "Landlord Move-In & Move-Out Checklist — BC & Ontario",
  description:
    "What BC and Ontario landlords should do at move-in and move-out: the condition inspection, photos, keys and alarms, the deposit rules, and the deadlines. Free. General information, not legal advice.",
};

export default function LandlordChecklistLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      {children}
      <RelatedLinks
        links={[
          { href: "/inspection-report", label: "Move-in & move-out inspection report" },
          { href: "/damage-deposit-rules", label: "Damage deposit rules in BC & Ontario" },
          { href: "/notice-letter", label: "Landlord notice letter generator" },
        ]}
      />
    </>
  );
}
