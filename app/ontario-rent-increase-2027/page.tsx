import type { Metadata } from "next";
import { SeasonalRentGuide } from "@/components/SeasonalRentGuide";
import { PROVINCES } from "@/lib/provinces";

export const metadata: Metadata = {
  alternates: { canonical: "/ontario-rent-increase-2027" },
  title: "Ontario Rent Increase 2027: 1.9% Guideline & N1",
  description:
    "Ontario's 2027 rent increase guideline is 1.9%. The 90-day Form N1 notice, November 15, 2018 exemption, above-guideline increases and dollar examples.",
};

const RATE = PROVINCES.ON.rentCaps[2027];

const FAQS = [
  {
    q: "Is 1.9% the most every Ontario landlord can charge in 2027?",
    a: "No. It is the maximum for most tenants without Landlord and Tenant Board approval. Some units are exempt from the guideline, including many first occupied for residential purposes after November 15, 2018, and the Board can approve an above-guideline increase in some cases.",
  },
  {
    q: "Does an exempt unit still need 90 days' notice?",
    a: "Yes. The Landlord and Tenant Board says landlords of units first occupied for residential purposes after November 15, 2018 must still serve notice 90 days in advance on an approved form, and can only increase the rent once every 12 months. Form N2, rather than N1, is the form for a unit exempt from the rules limiting the amount.",
  },
  {
    q: "What if the notice or amount is improper?",
    a: "Ontario says a tenant can dispute it at the Landlord and Tenant Board within 12 months after the amount was first charged if the proper notice was not provided or the rent was raised by an improper amount. Keep the notice and rent records, and do not let that window drift by.",
  },
  {
    q: "Must I pay an above-guideline amount before the Board decides?",
    a: "Form N1 says that if an increase needs Board approval, the tenant is not required to pay more than the guideline increase until the order is issued. It also warns that the tenant may owe the landlord money once an order is issued.",
  },
];

export default function OntarioRentIncrease2027Page() {
  return (
    <SeasonalRentGuide
      title="Ontario rent increase 2027: the 1.9% guideline"
      intro="Ontario's rent increase guideline for 2027 is 1.9%, down from 2.1% in 2026. For most tenants, that is the most rent can go up without Landlord and Tenant Board approval. The exemptions matter, though, and so do the 90-day notice, the proper form and the 12-month timing rule."
      rate={RATE}
      rateLabel="For a unit covered by the guideline, a standard 2027 increase without Board approval can be no more than 1.9% of the current rent."
      calculatorHref="/calculator?province=ON"
      calculatorLabel="Check your own Ontario increase in the calculator"
      tribunalName="Ontario Landlord and Tenant Board"
      faqs={FAQS}
      sources={[
        {
          href: "https://www.ontario.ca/page/residential-rent-increases?utm",
          label: "Ontario.ca: Residential rent increases",
        },
        {
          href: "https://tribunalsontario.ca/documents/ltb/Brochures/Guide%20to%20RTA%20(English).html",
          label: "Landlord and Tenant Board: Guide to the Residential Tenancies Act",
        },
        {
          href: "https://tribunalsontario.ca/documents/ltb/Notices%20of%20Rent%20Increase%20&%20Instructions/N1.pdf",
          label: "Landlord and Tenant Board: Form N1, Notice of Rent Increase",
        },
      ]}
      sections={[
        {
          heading: "Timing and the 90-day notice",
          bullets: [
            "In most cases, at least 12 months must have passed since the last rent increase or the date the tenancy began.",
            "The landlord must give written notice in the proper form at least 90 days before the increase takes effect.",
            "Form N1 is the usual notice for a unit covered by the guideline. Form N2 is used where the unit is exempt from the rules limiting the amount, and Form N3 covers care homes.",
            "A guideline increase does not need Board approval, but it still needs the right timing, notice and form.",
          ],
        },
        {
          heading: "Units the guideline does not cover",
          paragraphs: [
            "Ontario lists new buildings, additions to existing buildings and most new basement apartments first occupied for residential purposes after November 15, 2018 as exempt from the guideline. It also lists rental units on turnover of a tenancy, community housing units, long-term care homes and commercial properties.",
          ],
          bullets: [
            "For a post-November 15, 2018 exempt unit, there is no guideline limit on the amount, but 90 days' notice and once every 12 months still apply.",
            "If exemption is disputed, the landlord may need records proving when the building, addition or new unit was first occupied or completed.",
            "Either side can contact the Landlord and Tenant Board to help determine whether a unit is exempt.",
          ],
        },
        {
          heading: "Above-guideline increases",
          paragraphs: [
            "A landlord can apply to the Landlord and Tenant Board for an increase above the guideline, often called an AGI. Approval is needed before charging more than the guideline for a covered unit.",
          ],
          bullets: [
            "Grounds described by the Board include a significant increase in municipal taxes and charges, major repairs or renovations that are capital expenditures, or operating costs for security services performed by people who are not the landlord's employees.",
            "Increases for capital expenditures or security services cannot be more than 3% above the guideline each year.",
            "Form N1 asks whether an above-guideline increase has already been approved by an order, or whether the landlord has applied and approval is still required.",
          ],
        },
        {
          heading: "Checking a notice, from either side",
          bullets: [
            "Confirm the effective date is in 2027, then compare the dollar increase with 1.9% of the current rent if the unit is covered.",
            "Count back at least 90 days from the effective date and check that at least 12 months have passed since the tenancy began or rent last increased.",
            "If more than 1.9% is claimed, identify the basis clearly: a guideline exemption, a Board order, or a pending above-guideline application.",
            "Ontario says an improper notice or amount can be disputed at the Board within 12 months after the amount was first charged.",
          ],
        },
      ]}
    />
  );
}
