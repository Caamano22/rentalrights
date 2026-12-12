import type { Metadata } from "next";
import { SeasonalRentGuide } from "@/components/SeasonalRentGuide";
import { PROVINCES } from "@/lib/provinces";

export const metadata: Metadata = {
  alternates: { canonical: "/bc-rent-increase-2027" },
  title: "BC Rent Increase 2027: 2.2% Limit & RTB-7 Rules",
  description:
    "BC's 2027 rent increase limit is 2.2% for residential tenancies. Three full months' notice on form RTB-7, once every 12 months, examples and additional increases.",
};

const RATE = PROVINCES.BC.rentCaps[2027];

const FAQS = [
  {
    q: "Does the 2.2% limit apply if I received the notice in 2026?",
    a: "Use the limit for the year the increase takes effect. The Province says the 2027 maximum takes effect January 1, 2027, and landlords need at least three months' notice, so a January 2027 increase will normally have been served in 2026.",
  },
  {
    q: "Can a landlord catch up an increase they skipped last year?",
    a: "No. The Residential Tenancy Branch says landlords can only apply the current year's increase, even if they skipped the previous year or took only part of that year's allowable amount.",
  },
  {
    q: "What if the RTB-7 rounds the amount up?",
    a: "Rent cannot increase more than the annual limit, and the Residential Tenancy Branch says landlords cannot round up when calculating the allowable increase. Check the exact dollar amount on the notice against the current rent.",
  },
  {
    q: "Do I have to agree to an increase above 2.2%?",
    a: "No. A landlord may ask a tenant to voluntarily agree in writing, but the tenant does not have to agree. Otherwise, an increase above the annual limit needs the applicable Residential Tenancy Branch additional rent increase process.",
  },
];

export default function BcRentIncrease2027Page() {
  return (
    <SeasonalRentGuide
      title="BC rent increase 2027: the 2.2% limit"
      intro="For residential tenancies in British Columbia, the 2027 rent increase limit is 2.2%, down from 2.3% in 2026. The percentage is only one part of a lawful increase. The timing, three full months' notice and form RTB-7 matter just as much, for tenants checking a notice and landlords preparing one."
      rate={RATE}
      rateLabel="A standard 2027 increase can be no more than 2.2% of the current rent, and landlords cannot round up."
      calculatorHref="/calculator?province=BC"
      calculatorLabel="Check your own BC increase in the calculator"
      tribunalName="BC Residential Tenancy Branch"
      faqs={FAQS}
      sources={[
        {
          href: "https://www2.gov.bc.ca/gov/content/housing-tenancy/residential-tenancies/rent-rtb/rent-increases",
          label: "Province of BC: Rent increases",
        },
        {
          href: "https://archive.news.gov.bc.ca/releases/news_releases_2024-2028/2026HMA0085-000982.htm",
          label: "Province of BC: 2027 annual allowable rent increase",
        },
        {
          href: "https://www2.gov.bc.ca/gov/content/housing-tenancy/residential-tenancies/rent-rtb/rent-increase-costs-expenses",
          label: "Province of BC: Rent increases to offset growing costs and expenses",
        },
      ]}
      sections={[
        {
          heading: "When the 2027 limit applies",
          bullets: [
            "The 2027 maximum takes effect January 1, 2027. Match the notice to the date the higher rent starts, not simply the date it was handed over.",
            "Rent can be increased once every 12 months. At least 12 months must have passed since the rent was set at the start of the tenancy or last legally increased.",
            "That 12-month rule still applies after a new landlord, or a new tenant through a sublet or assignment.",
            "There is no carry-over for a skipped year or an unused part of a previous year's limit.",
          ],
        },
        {
          heading: "Notice and form RTB-7",
          bullets: [
            "The landlord must give at least three full months' written notice.",
            "The notice must be on the Notice of Rent Increase, form RTB-7.",
            "It must state the exact dollar amount of the increase and the date the increase goes into effect.",
            "Tenants must pay a lawful increase. Landlords reduce disputes by checking the last increase date and arithmetic before serving the form.",
          ],
        },
        {
          heading: "If the amount or notice is wrong",
          paragraphs: [
            "The Residential Tenancy Branch says tenants do not have to pay an increase that is higher than the amount allowed by law, or one where proper notice was not given.",
          ],
          bullets: [
            "Raise the concern with the landlord first and keep the notice, tenancy agreement and rent records.",
            "If communication does not resolve it, a tenant can apply for dispute resolution.",
            "If an amount above the legal increase was already paid, the Branch says the overpayment can be deducted from future rent, with the reason explained to the landlord in writing.",
          ],
        },
        {
          heading: "Increases above 2.2%",
          paragraphs: [
            "A higher increase is not something a standard RTB-7 can simply declare. The landlord needs the tenant's voluntary written agreement or must apply to the Residential Tenancy Branch for an Additional Rent Increase for Expenses or for Capital Expenditures.",
          ],
          bullets: [
            "A voluntary agreement must clearly show the exact dollar amount, effective date, any conditions and the tenant's signature. The tenant does not have to agree.",
            "Eligible capital work generally must be completed, incurred within the 18 months before applying, and not expected to be needed again for at least five years.",
            "For capital expenditures, the Branch describes a maximum additional increase of 3% per phase, alongside the annual increase, with any excess potentially rolled over for up to three phases.",
            "Tenants can participate in the additional rent increase process if they disagree.",
          ],
        },
      ]}
    />
  );
}
