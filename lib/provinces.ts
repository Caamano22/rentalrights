/**
 * Province data for rentalrights.ca.
 *
 * This is the single source of truth for tenancy facts on the site.
 * Adding a province later is a data change only: add one entry to
 * PROVINCES below (with its six situations) and remove it from
 * COMING_SOON. No component or page needs to change.
 *
 * Facts were verified Dec 3, 2026 (see README). Anything not verified
 * is left out rather than guessed. All content is general information,
 * not legal advice — the pages say so next to every answer.
 */

export type ProvinceId = "BC" | "ON";
export type Role = "tenant" | "landlord";
export type SituationId =
  | "rent"
  | "eviction"
  | "repairs"
  | "deposit"
  | "entry"
  | "lease";

export interface SituationContent {
  /** Short plain-language summary used on cards and the homepage guide. */
  short: string;
  /** The rule, in plain language. */
  intro: string[];
  /** Headed lists of detail (heading + bullet items). */
  sections: { heading: string; items: string[] }[];
  /** The deadline that matters, shown highlighted. */
  deadline: string;
  /** Action steps for the tenant. */
  tenantActions: string[];
  /** Action steps for the landlord — the same rules, from the other side. */
  landlordActions: string[];
}

export interface Province {
  id: ProvinceId;
  name: string;
  /** Rent-increase cap (%) by the year the increase takes effect. */
  rentCaps: { 2026: number; 2027: number };
  /** How much notice a rent increase needs. */
  rentNotice: string;
  /** The form the rent-increase notice must be on. */
  rentNoticeForm: string;
  /** How often rent can go up. */
  rentFrequency: string;
  /** One-line deposit rule for the comparison table. */
  depositRule: string;
  /** One-line entry rule for the comparison table. */
  entryRule: string;
  /** The tribunal to confirm with. */
  tribunal: string;
  tribunalShort: string;
  tribunalUrl: string;
  situations: Record<SituationId, SituationContent>;
}

export const SITUATIONS: {
  id: SituationId;
  title: string;
  short: string;
}[] = [
  {
    id: "rent",
    title: "My rent went up",
    short: "Is the increase legal? How much notice was needed, and what is the most it can go up?",
  },
  {
    id: "eviction",
    title: "I got an eviction notice",
    short: "What kind is it, how long do I have to dispute it, and do I have to leave?",
  },
  {
    id: "repairs",
    title: "Something's broken, they won't fix it",
    short: "What to put in writing, how long to wait, and what never to do.",
  },
  {
    id: "deposit",
    title: "My deposit wasn't returned",
    short: "How long the landlord has, and how to get it back.",
  },
  {
    id: "entry",
    title: "Landlord entering without notice",
    short: "When they can come in, and when they can't.",
  },
  {
    id: "lease",
    title: "I need to break my lease early",
    short: "Your options, and what it can cost.",
  },
];

export const PROVINCES: Record<ProvinceId, Province> = {
  BC: {
    id: "BC",
    name: "British Columbia",
    rentCaps: { 2026: 2.3, 2027: 2.2 },
    rentNotice: "3 full months' written notice",
    rentNoticeForm: "RTB-7",
    rentFrequency: "Once every 12 months",
    depositRule: "Max half a month's rent (plus up to half a month as a pet deposit)",
    entryRule: "24 hours' written notice, at a reasonable time",
    tribunal: "Residential Tenancy Branch",
    tribunalShort: "RTB",
    tribunalUrl:
      "https://www2.gov.bc.ca/gov/content/housing-tenancy/residential-tenancies",
    situations: {
      rent: {
        short: SITUATIONS[0].short,
        intro: [
          "Your landlord can raise the rent once every 12 months, by no more than the published limit for the year the increase takes effect: 2.3% in 2026 (2.2% in 2027). They must give you three full months' written notice on the approved form (RTB-7).",
        ],
        sections: [
          {
            heading: "If the increase is above the cap, or the notice is short",
            items: [
              "Don't just pay the extra — an increase that breaks the cap or the notice rule isn't lawful as served.",
              "Ask for the RTB-7 form and check the effective date and the percentage.",
              "You can dispute it at the Residential Tenancy Branch; keep the notice and your rent receipts.",
            ],
          },
        ],
        deadline:
          "The increase needs 3 full months' notice — count from the notice date, not the day you read it.",
        tenantActions: [
          "Use the rent-increase calculator to check the exact dollar amount.",
          "Check when your rent last went up — if it was less than 12 months ago, this increase is too soon.",
        ],
        landlordActions: [
          "Serve the increase on Form RTB-7 with three full months' written notice.",
          "Stay within the published cap for the year the increase takes effect, and only once every 12 months.",
          "Check when the rent last went up before serving a new increase.",
        ],
      },
      eviction: {
        short: SITUATIONS[1].short,
        intro: [
          "An eviction notice is only valid if it's on the right form, for a valid reason — and the clock to dispute it is short. Don't just leave; check the type first.",
        ],
        sections: [
          {
            heading: "The main types (BC)",
            items: [
              "10-day notice, unpaid rent — you have 5 days to pay the full amount or dispute it.",
              "1-month notice, for cause (for example repeated late rent, damage, disturbance) — 10 days to dispute.",
              "3-month notice, landlord's or purchaser's use — 21 days to dispute; usually 1 month's rent compensation.",
              "4-month notice, demolition or major renovation — 30 days to dispute.",
            ],
          },
        ],
        deadline:
          "5 days (10-day notice) · 10 days (1-month) · 21 days (3-month) · 30 days (4-month). Miss it and the notice stands.",
        tenantActions: [
          "Photograph the notice, front and back. Note the date you received it — the dispute clock runs from then.",
          "If the reason is landlord's use, check they (or a close family member) actually move in — if not, compensation can apply.",
        ],
        landlordActions: [
          "Use the correct form for the reason, and respect the dispute window for that notice type.",
          "For landlord's or purchaser's use, compensation of usually 1 month's rent applies — and the named person must actually move in.",
        ],
      },
      repairs: {
        short: SITUATIONS[2].short,
        intro: [
          "Your landlord must keep the unit in a state of repair that complies with health and safety standards. Put the problem in writing (email counts), describe it clearly, and give a reasonable time to fix it — the document generator writes that letter for you.",
        ],
        sections: [
          {
            heading: "What never to do",
            items: [
              "Don't stop paying rent to force a repair — in BC that can itself lead to an eviction notice.",
              "For emergency repairs, the rules let you arrange the repair yourself in limited circumstances — check the RTB's emergency-repair steps first and keep every receipt.",
            ],
          },
          {
            heading: "If they still won't fix it",
            items: [
              "Apply to the Residential Tenancy Branch for a repair order or a rent reduction.",
              "Keep photos, dates, and every message — that paper trail is your case.",
            ],
          },
        ],
        deadline:
          "Keep a copy of everything. The paper trail is what wins at the tribunal.",
        tenantActions: [
          "Put the problem in writing and keep a copy — use the repair-request letter generator.",
          "Keep photos, dates, and every message about the repair.",
        ],
        landlordActions: [
          "Respond to a written repair request and fix the problem within a reasonable time.",
          "Keep records of what was done, when, and by whom.",
        ],
      },
      deposit: {
        short: SITUATIONS[3].short,
        intro: [
          "Security deposit: max half a month's rent (plus up to half a month more as a pet deposit). Your landlord has 15 days after the tenancy ends and you give them your forwarding address in writing to return it or apply to the RTB to keep some of it.",
        ],
        sections: [],
        deadline:
          "15 days after move-out + your written forwarding address.",
        tenantActions: [
          "Send your forwarding address in writing — the 15-day clock doesn't start without it.",
          "If the 15 days pass with no return and no application, you can apply to the RTB — and the landlord can be ordered to pay double.",
        ],
        landlordActions: [
          "Return the deposit within 15 days of the tenancy ending and receiving the forwarding address in writing — or apply to the RTB to keep some of it.",
          "Missing the deadline can mean being ordered to pay double the deposit.",
        ],
      },
      entry: {
        short: SITUATIONS[4].short,
        intro: [
          "Your landlord can enter only with 24 hours' written notice, at a reasonable time, for a proper purpose (repairs, showing the unit, inspection) — unless it's a genuine emergency, or you agree.",
        ],
        sections: [],
        deadline:
          "24 hours' written notice, reasonable time — except in a real emergency.",
        tenantActions: [
          "Ask for the notice in writing, with the date, time and reason.",
          "Keep a note of any entry without notice — repeated entries without notice can be disputed at the RTB.",
        ],
        landlordActions: [
          "Give 24 hours' written notice stating the date, time and reason.",
          "Enter only at a reasonable time for a proper purpose, unless it's a genuine emergency or the tenant agrees.",
        ],
      },
      lease: {
        short: SITUATIONS[5].short,
        intro: [
          "Breaking a fixed-term lease early usually means you're responsible for rent until the landlord finds a new tenant — but the landlord must make reasonable efforts to re-rent, and can't just sit on an empty unit and bill you.",
        ],
        sections: [
          {
            heading: "Your options",
            items: [
              "Assign or sublet (with the landlord's consent, which can't be unreasonably withheld) — the cleanest exit.",
              "Negotiate a buyout — offer one month's rent to end it cleanly, in writing.",
              "Check the lease — a break-lease fee clause may or may not be enforceable; get it checked before you pay it.",
            ],
          },
        ],
        deadline:
          "Get any agreement to end the tenancy in writing, signed by both sides.",
        tenantActions: [
          "Ask about assigning or subletting in writing.",
          "Negotiate any buyout in writing, and get a break-fee clause checked before you pay it.",
        ],
        landlordActions: [
          "Make reasonable efforts to re-rent the unit — you can't leave it empty and bill the former tenant.",
          "Don't unreasonably withhold consent to an assignment or sublet.",
        ],
      },
    },
  },
  ON: {
    id: "ON",
    name: "Ontario",
    rentCaps: { 2026: 2.1, 2027: 1.9 },
    rentNotice: "90 days' written notice",
    rentNoticeForm: "Form N1",
    rentFrequency: "Once every 12 months",
    depositRule: "No security deposit — last month's rent deposit only",
    entryRule: "24 hours' written notice, 8 a.m.–8 p.m.",
    tribunal: "Landlord and Tenant Board",
    tribunalShort: "LTB",
    tribunalUrl: "https://tribunalsontario.ca/ltb/",
    situations: {
      rent: {
        short: SITUATIONS[0].short,
        intro: [
          "For most units, your landlord can raise the rent once every 12 months, by no more than the guideline for the year it takes effect: 2.1% in 2026 (1.9% in 2027). They must give 90 days' written notice on Form N1.",
        ],
        sections: [
          {
            heading: "The big exception",
            items: [
              "Units first occupied for residential purposes after November 15, 2018 are exempt from the percentage cap — the landlord can ask for more, but the 90-day notice and once-a-year rules still apply.",
            ],
          },
          {
            heading: "If it looks wrong",
            items: [
              "Check the form is an N1 and the math matches the guideline.",
              "Above-guideline increases need Landlord and Tenant Board approval — ask to see it.",
            ],
          },
        ],
        deadline: "90 days' written notice, on Form N1.",
        tenantActions: [
          "Check the form is an N1 and the percentage matches the guideline for the year.",
          "If the unit was first occupied after November 15, 2018, the cap doesn't apply — but the 90-day notice and once-a-year rules still do.",
        ],
        landlordActions: [
          "Serve the increase on Form N1 with 90 days' written notice.",
          "Stay within the guideline unless the unit is exempt (first occupied after November 15, 2018) or you have Board approval for an above-guideline increase.",
        ],
      },
      eviction: {
        short: SITUATIONS[1].short,
        intro: [
          "In Ontario only the Landlord and Tenant Board can evict you — a notice from your landlord is the start of a process, not the end of it. The form number matters: N12 (landlord's own use), N13 (demolition/renovation), N5 (interference/damage), N8 (persistent late rent).",
        ],
        sections: [],
        deadline:
          "The hearing date on the Board notice is the one that counts — don't miss it.",
        tenantActions: [
          "Check the form number and the termination date — and whether the landlord filed with the Board.",
          "For an N12, compensation of one month's rent is generally owed.",
          "Don't move out on the notice date alone — wait for a Board order, or get advice first.",
        ],
        landlordActions: [
          "Serve the correct form for the reason, and file with the Board — only the Board can order an eviction.",
          "For an N12, one month's rent compensation is generally owed to the tenant.",
        ],
      },
      repairs: {
        short: SITUATIONS[2].short,
        intro: [
          "Your landlord must maintain the unit in a good state of repair. Report the problem in writing, keep a copy, and give them a reasonable time to fix it.",
        ],
        sections: [
          {
            heading: "What never to do",
            items: [
              "Don't withhold rent — apply to the Landlord and Tenant Board (Form T6) for a repair order or rent abatement instead.",
              "For urgent problems (no heat, no water, safety issues), contact your municipality's property-standards office as well.",
            ],
          },
        ],
        deadline:
          "Form T6 is the Board route for repairs and rent abatement in Ontario.",
        tenantActions: [
          "Report the problem in writing and keep a copy — use the repair-request letter generator.",
          "If it isn't fixed, Form T6 is the Landlord and Tenant Board application for a repair order or rent abatement.",
        ],
        landlordActions: [
          "Maintain the unit in a good state of repair and respond to written repair requests within a reasonable time.",
        ],
      },
      deposit: {
        short: SITUATIONS[3].short,
        intro: [
          "Ontario doesn't allow a security deposit at all — only a last month's rent deposit, which your landlord must hold and apply to your final month, with interest owed to you each year.",
        ],
        sections: [],
        deadline:
          "Last month's rent deposit only — no damage deposits in Ontario.",
        tenantActions: [
          "Check what you actually paid: anything labelled a “damage deposit” or “key deposit” above the cost of the key isn't allowed.",
          "If your last month's deposit wasn't applied or the interest wasn't paid, that's a Board (T1) application.",
        ],
        landlordActions: [
          "Collect only a last month's rent deposit — no damage or security deposit.",
          "Apply it to the tenant's final month and pay the interest owed each year.",
        ],
      },
      entry: {
        short: SITUATIONS[4].short,
        intro: [
          "Your landlord must give 24 hours' written notice stating the reason, date and time (between 8 a.m. and 8 p.m.), except in an emergency or if you agree to the entry.",
        ],
        sections: [],
        deadline:
          "24 hours' written notice, 8 a.m.–8 p.m. — except in a real emergency.",
        tenantActions: [
          "Ask for the notice in writing if it came by text or verbally.",
          "Repeated entries without proper notice can be raised with the Board (Form T2).",
        ],
        landlordActions: [
          "Give 24 hours' written notice stating the reason, date and time (8 a.m.–8 p.m.).",
          "Enter only as noticed, except in an emergency or with the tenant's agreement.",
        ],
      },
      lease: {
        short: SITUATIONS[5].short,
        intro: [
          "In Ontario you're generally responsible for rent to the end of the fixed term, but you can ask to assign the lease to someone else — and if the landlord refuses assignment outright, you can give 30 days' notice to end the tenancy.",
        ],
        sections: [
          {
            heading: "Your options",
            items: [
              "Ask to assign in writing; a blanket refusal opens the 30-day exit.",
              "Negotiate a mutual termination (Form N11) — signed by both sides, clean and final.",
            ],
          },
        ],
        deadline:
          "A refused assignment is your exit in Ontario — get the refusal in writing.",
        tenantActions: [
          "Ask to assign in writing — a blanket refusal lets you end the tenancy with 30 days' notice.",
          "Or negotiate a mutual termination (Form N11), signed by both sides.",
        ],
        landlordActions: [
          "Respond to an assignment request — a blanket refusal lets the tenant end the tenancy with 30 days' notice.",
          "A mutual termination (Form N11) signed by both sides ends the tenancy cleanly.",
        ],
      },
    },
  },
};

/** Provinces not yet covered. The picker shows them as "coming soon". */
export const COMING_SOON_PROVINCES = [
  "Alberta",
  "Saskatchewan",
  "Manitoba",
  "Québec",
  "Nova Scotia",
  "New Brunswick",
  "Newfoundland and Labrador",
  "Prince Edward Island",
  "Yukon",
  "Northwest Territories",
  "Nunavut",
] as const;

export const PROVINCE_IDS: ProvinceId[] = ["BC", "ON"];

/** How to add a province (see README): copy one entry in PROVINCES,
 *  fill in its caps, notice, forms, tribunal and six situations from
 *  that province's official source, then remove it from COMING_SOON. */

export function formatMoney(n: number): string {
  return new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
  }).format(n);
}

/* ------------------------------------------------------------------ */
/* Rent-increase calculator (pure function — unit-testable)            */
/* ------------------------------------------------------------------ */

export type NoticeGiven = "ok" | "short" | "none";

export interface IncreaseInput {
  province: ProvinceId;
  currentRent: number;
  proposedRent: number;
  year: 2026 | 2027;
  notice: NoticeGiven;
}

export interface IncreaseResult {
  cap: number;
  maxRent: number;
  pct: number;
  overPerMonth: number;
  overPerYear: number;
  /** True only when the amount is within the cap AND full notice was given. */
  lawful: boolean;
  noticeOk: boolean;
}

export function checkIncrease(input: IncreaseInput): IncreaseResult {
  const cap = PROVINCES[input.province].rentCaps[input.year];
  const maxRent = input.currentRent * (1 + cap / 100);
  const pct =
    input.currentRent > 0
      ? ((input.proposedRent - input.currentRent) / input.currentRent) * 100
      : 0;
  const overPerMonth = Math.max(0, input.proposedRent - maxRent);
  const noticeOk = input.notice === "ok";
  return {
    cap,
    maxRent,
    pct,
    overPerMonth,
    overPerYear: overPerMonth * 12,
    lawful: input.proposedRent <= maxRent + 0.005 && noticeOk,
    noticeOk,
  };
}

/* ------------------------------------------------------------------ */
/* Repair-request letter (pure function — unit-testable)               */
/* ------------------------------------------------------------------ */

export interface LetterFields {
  name: string;
  landlordName: string;
  address: string;
  issue: string;
  firstReported: string;
  date?: Date;
}

export function buildLetter(f: LetterFields): string {
  const name = f.name.trim() || "[Your name]";
  const ll = f.landlordName.trim() || "[Landlord]";
  const addr = f.address.trim() || "[Rental address]";
  const issue = f.issue.trim() || "[Describe the problem]";
  const when = f.firstReported.trim() || "[Date first reported]";
  const today = (f.date ?? new Date()).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  return (
    `${today}\n\n` +
    `${ll}\n` +
    `Re: Repair request — ${addr}\n\n` +
    `Dear ${ll},\n\n` +
    `I am writing to request repairs at the above address.\n\n` +
    `Problem: ${issue}\n` +
    `First reported: ${when}\n\n` +
    `Please arrange the repair within a reasonable time and let me know when it will be done. I am keeping a copy of this letter and photos of the problem.\n\n` +
    `Thank you,\n${name}`
  );
}
