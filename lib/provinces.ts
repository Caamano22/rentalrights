/**
 * Province data for rentalrights.ca.
 *
 * This is the single source of truth for tenancy facts on the site.
 * Adding a province later is a data change only: add one entry to
 * PROVINCES below (with its six situations) and remove it from
 * COMING_SOON. No component or page needs to change.
 *
 * Facts were verified Dec 3, 2026 (see README). Landlord-notice and
 * inspection facts were verified Dec 4, 2026 against the BC Residential
 * Tenancy Branch (gov.bc.ca), the Ontario Landlord and Tenant Board
 * (tribunalsontario.ca), and TRAC. Anything not verified is left out
 * rather than guessed. All content is general information, not legal
 * advice — the pages say so next to every answer.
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

/* ------------------------------------------------------------------ */
/* Landlord notice-letter generator (pure data + builder)              */
/*                                                                     */
/* Facts verified Dec 4, 2026 against the official sources named     */
/* in the README. Two corrections to what was first assumed:           */
/*  - The BC 10-day notice is RTB-30, not RTB-1.                     */
/*  - The BC 3-month landlord/purchaser notices are RTB-32L and       */
/*    RTB-32P, generated ONLY through the RTB web portal — there is    */
/*    no downloadable form, so the generator produces a preparation   */
/*    sheet for those two types, not a notice.                         */
/*  - BC major renovations have no notice form: the landlord applies   */
/*    to the RTB for an order of possession. RTB-29 is demolition /   */
/*    conversion (including caretaker use) only.                       */
/*                                                                     */
/* The letters below are DRAFT WORDING. A letter on its own is not a  */
/* valid notice in either province — the wording must be put on the    */
/* official RTB (BC) or LTB (Ontario) form. The page says so next to  */
/* every letter.                                                       */
/* ------------------------------------------------------------------ */

export type NoticeFieldType = "text" | "textarea" | "select" | "money" | "date";

export interface NoticeField {
  key: string;
  label: string;
  placeholder?: string;
  type: NoticeFieldType;
  options?: { value: string; label: string }[];
  /** Only shown when another field currently has this value. */
  showWhen?: { key: string; value: string };
}

export interface NoticeType {
  id: string;
  province: ProvinceId;
  /** Official form number, as printed on the form. */
  form: string;
  title: string;
  short: string;
  /** Plain-language notice period, e.g. "10 days". */
  noticePeriod: string;
  /** How long the tenant has to respond or dispute. */
  disputeWindow: string;
  /** Compensation owed to the tenant, if any. */
  compensation?: string;
  /** True when the official notice exists only through the RTB portal. */
  portalOnly?: boolean;
  guidance: string[];
  fields: NoticeField[];
}

export const NOTICE_TYPES: NoticeType[] = [
  {
    id: "bc-rtb30",
    province: "BC",
    form: "RTB-30",
    title: "Unpaid rent or utilities",
    short: "10-day notice. The tenant has 5 days to pay in full or dispute it.",
    noticePeriod: "10 days",
    disputeWindow: "5 days to pay in full or dispute",
    guidance: [
      "Use the official form: RTB-30, 10-Day Notice to End Tenancy for Unpaid Rent or Utilities. A letter on its own is not a valid notice — transfer this wording onto the form.",
      "The tenant has 5 days after receiving the notice to pay the full amount (which cancels the notice) or apply to the RTB to dispute it.",
      "The effective date must be at least 10 days after the tenant receives the notice.",
      "If the tenant pays nothing and files no dispute within 5 days, you can use the RTB's Direct Request process to ask for an order of possession without a hearing.",
      "For unpaid utilities, first give a 30-day written demand to pay. Only if the amount is still unpaid after 30 days can you serve the 10-day notice.",
      "When the tenant is treated as having received it: in person — the same day; posted on the door, left in the mailbox, or emailed — 3 days later; by mail — 5 days later. Count the notice period from the received date, not the day you sent it.",
    ],
    fields: [
      { key: "tenantName", label: "Tenant name(s)", placeholder: "Full name of every tenant on the agreement", type: "text" },
      { key: "address", label: "Rental address", placeholder: "Unit and street address, city", type: "text" },
      { key: "whatUnpaid", label: "What is unpaid?", type: "select", options: [
        { value: "Rent", label: "Rent" },
        { value: "Utilities", label: "Utilities" },
      ]},
      { key: "amountOwed", label: "Amount unpaid ($)", placeholder: "e.g. 1800", type: "money" },
      { key: "rentPeriod", label: "What period does the amount cover?", placeholder: "e.g. December 2026 rent, due December 1, 2026", type: "text" },
      { key: "servedDate", label: "Date the notice is served", type: "date" },
      { key: "effectiveDate", label: "Effective date — the date the tenancy ends", type: "date" },
      { key: "landlordName", label: "Landlord name", placeholder: "Your full name", type: "text" },
    ],
  },
  {
    id: "bc-rtb33",
    province: "BC",
    form: "RTB-33",
    title: "For cause",
    short: "1-month notice. Repeated late rent, disturbance, damage, breach of a material term, and more.",
    noticePeriod: "1 month",
    disputeWindow: "10 days to dispute",
    guidance: [
      "Use the official form: RTB-33, One Month Notice to End Tenancy for Cause. A letter on its own is not a valid notice — transfer this wording onto the form.",
      "The effective date must be at least one month after the tenant receives the notice, and on the day before rent is due (the last day of the rental period).",
      "The tenant has 10 days after receiving the notice to apply to the RTB to dispute it.",
      "State the grounds and describe the cause with dates and details — a vague notice can be cancelled at a hearing.",
      "When the tenant is treated as having received it: in person — the same day; posted on the door, left in the mailbox, or emailed — 3 days later; by mail — 5 days later.",
    ],
    fields: [
      { key: "tenantName", label: "Tenant name(s)", placeholder: "Full name of every tenant on the agreement", type: "text" },
      { key: "address", label: "Rental address", placeholder: "Unit and street address, city", type: "text" },
      { key: "reason", label: "Reason for the notice", type: "select", options: [
        { value: "repeatedly late paying rent", label: "Repeatedly late paying rent" },
        { value: "significant interference with or unreasonable disturbance of the landlord or others", label: "Significant interference or unreasonable disturbance" },
        { value: "damage to the rental unit or property that has not been repaired", label: "Damage not repaired" },
        { value: "breach of a material term of the tenancy agreement", label: "Breach of a material term of the tenancy agreement" },
        { value: "an unreasonable number of occupants in the unit", label: "Unreasonable number of occupants" },
        { value: "assigning or subletting the unit without written consent", label: "Sublet or assigned without written consent" },
        { value: "illegal activity", label: "Illegal activity" },
        { value: "the end of employment (live-in caretaker or manager)", label: "End of employment (live-in caretaker or manager)" },
      ]},
      { key: "details", label: "Details of the cause", placeholder: "What happened, when, who was involved — dates and specifics matter.", type: "textarea" },
      { key: "servedDate", label: "Date the notice is served", type: "date" },
      { key: "effectiveDate", label: "Effective date — the date the tenancy ends", type: "date" },
      { key: "landlordName", label: "Landlord name", placeholder: "Your full name", type: "text" },
    ],
  },
  {
    id: "bc-rtb32l",
    province: "BC",
    form: "RTB-32L",
    title: "Landlord's own use",
    short: "3-month notice, generated only through the RTB web portal. This tool prepares the details the portal asks for.",
    noticePeriod: "3 months",
    disputeWindow: "21 days to dispute",
    compensation: "One month's rent, payable on or before the effective date",
    portalOnly: true,
    guidance: [
      "You cannot use a downloaded form for this notice. Since June 18, 2025, the Three Month Notice for Landlord's Use of Property (RTB-32L) must be generated through the Residential Tenancy Branch's web portal. A notice on your own letterhead is not valid.",
      "The person named must move in and occupy the unit in good faith for at least 12 months, starting within a reasonable time after the effective date.",
      "One month's rent in compensation is owed, payable on or before the effective date. The tenant may take it off the last month's rent.",
      "You cannot use this notice if the unit is in a building with 5 or more rental units that is not strata-titled, or is strata-titled with 5 or more rental units owned by the same owner.",
      "The tenant has 21 days after receiving the notice to dispute it.",
      "Generate the notice before 9 p.m. if you generate it on the last day of a rental cycle and plan to serve it in person that day.",
      "The portal asks for birthdates (yours and the person moving in) for its own records — they do not appear on the generated notice.",
    ],
    fields: [
      { key: "tenantName", label: "Tenant name(s)", placeholder: "Full name of every tenant on the agreement", type: "text" },
      { key: "address", label: "Rental address", placeholder: "Unit and street address, city", type: "text" },
      { key: "occupantName", label: "Who will move in", placeholder: "Full name of the person moving in", type: "text" },
      { key: "occupantRelation", label: "Their relationship to you", type: "select", options: [
        { value: "the landlord", label: "Me (the landlord)" },
        { value: "the landlord's spouse", label: "My spouse" },
        { value: "the landlord's parent", label: "My parent" },
        { value: "the landlord's child", label: "My child" },
        { value: "the landlord's spouse's parent", label: "My spouse's parent" },
        { value: "the landlord's spouse's child", label: "My spouse's child" },
      ]},
      { key: "servedDate", label: "Date the notice will be served", type: "date" },
      { key: "effectiveDate", label: "Effective date — the date the tenancy ends", type: "date" },
      { key: "landlordName", label: "Landlord name", placeholder: "Your full name", type: "text" },
    ],
  },
  {
    id: "bc-rtb32p",
    province: "BC",
    form: "RTB-32P",
    title: "Purchaser's use",
    short: "3-month notice, generated only through the RTB web portal. This tool prepares the details the portal asks for.",
    noticePeriod: "3 months",
    disputeWindow: "21 days to dispute",
    compensation: "One month's rent, payable on or before the effective date",
    portalOnly: true,
    guidance: [
      "You cannot use a downloaded form for this notice. Since July 18, 2024, the Three Month Notice for Purchaser's Use of Property (RTB-32P) must be generated through the Residential Tenancy Branch's web portal. A notice on your own letterhead is not valid.",
      "The purchaser must have asked you in writing to end the tenancy, and all conditions of the sale must be satisfied.",
      "The purchaser or their close family member must move in and occupy the unit in good faith for at least 12 months, starting within a reasonable time after the effective date.",
      "One month's rent in compensation is owed, payable on or before the effective date. The tenant may take it off the last month's rent.",
      "The tenant has 21 days after receiving the notice to dispute it.",
      "Generate the notice before 9 p.m. if you generate it on the last day of a rental cycle and plan to serve it in person that day.",
      "The portal asks for birthdates (yours, the purchaser's, and the person moving in) for its own records — they do not appear on the generated notice.",
    ],
    fields: [
      { key: "tenantName", label: "Tenant name(s)", placeholder: "Full name of every tenant on the agreement", type: "text" },
      { key: "address", label: "Rental address", placeholder: "Unit and street address, city", type: "text" },
      { key: "purchaserName", label: "Purchaser name", placeholder: "Full name of the buyer", type: "text" },
      { key: "occupantName", label: "Who will move in", placeholder: "Full name of the person moving in", type: "text" },
      { key: "occupantRelation", label: "Their relationship to the purchaser", type: "select", options: [
        { value: "the purchaser", label: "The purchaser" },
        { value: "the purchaser's spouse", label: "The purchaser's spouse" },
        { value: "the purchaser's parent", label: "The purchaser's parent" },
        { value: "the purchaser's child", label: "The purchaser's child" },
        { value: "the purchaser's spouse's parent", label: "The purchaser's spouse's parent" },
        { value: "the purchaser's spouse's child", label: "The purchaser's spouse's child" },
      ]},
      { key: "servedDate", label: "Date the notice will be served", type: "date" },
      { key: "effectiveDate", label: "Effective date — the date the tenancy ends", type: "date" },
      { key: "landlordName", label: "Landlord name", placeholder: "Your full name", type: "text" },
    ],
  },
  {
    id: "bc-rtb29",
    province: "BC",
    form: "RTB-29",
    title: "Demolition or conversion",
    short: "4-month notice. Demolish the unit, convert it to strata, co-op or non-residential use, or for a caretaker.",
    noticePeriod: "4 months",
    disputeWindow: "30 days to dispute",
    compensation: "One month's rent",
    guidance: [
      "Use the official form: RTB-29, Four Month Notice to End Tenancy for Demolition or Conversion of a Rental Unit. A letter on its own is not a valid notice — transfer this wording onto the form.",
      "You must have all permits and approvals required by law before you serve the notice.",
      "The tenant has 30 days after receiving the notice to apply to the RTB to dispute it.",
      "One month's rent in compensation is owed.",
      "For major renovations that need the unit empty, there is no notice form — you apply to the RTB for an order of possession (Possession for Renovations). Do not use this notice for renovations.",
      "When the tenant is treated as having received it: in person — the same day; posted on the door, left in the mailbox, or emailed — 3 days later; by mail — 5 days later.",
    ],
    fields: [
      { key: "tenantName", label: "Tenant name(s)", placeholder: "Full name of every tenant on the agreement", type: "text" },
      { key: "address", label: "Rental address", placeholder: "Unit and street address, city", type: "text" },
      { key: "reason", label: "Reason for ending the tenancy", type: "select", options: [
        { value: "demolish the rental unit", label: "Demolish the rental unit" },
        { value: "convert the residential property to strata lots under the Strata Property Act", label: "Convert the property to strata lots" },
        { value: "convert the residential property into a not for profit housing cooperative under the Cooperative Association Act", label: "Convert the property to cooperative housing" },
        { value: "convert the rental unit to a non-residential use", label: "Convert the unit to a non-residential use" },
        { value: "convert the rental unit for use by a caretaker, manager or superintendent of the residential property", label: "Convert the unit for a caretaker, manager or superintendent" },
      ]},
      { key: "workDetails", label: "Planned work", placeholder: "What will be done, and why the unit must be empty.", type: "textarea" },
      { key: "permits", label: "Permits and approvals", type: "select", options: [
        { value: "obtained", label: "All permits and approvals required by law have been obtained" },
        { value: "none-required", label: "No permits or approvals are required by law for this work" },
      ]},
      { key: "permitDetails", label: "Permit details", placeholder: "Type, number, and who issued each permit", type: "text", showWhen: { key: "permits", value: "obtained" } },
      { key: "servedDate", label: "Date the notice is served", type: "date" },
      { key: "effectiveDate", label: "Effective date — the date the tenancy ends", type: "date" },
      { key: "landlordName", label: "Landlord name", placeholder: "Your full name", type: "text" },
    ],
  },
  {
    id: "on-n4",
    province: "ON",
    form: "N4",
    title: "Non-payment of rent",
    short: "Termination date at least 14 days after service. Paying in full by that date voids the notice.",
    noticePeriod: "14 days (monthly tenancy)",
    disputeWindow: "Pay in full by the termination date, or the landlord can apply to the Board",
    guidance: [
      "Use the official form: N4, Notice to End your Tenancy Early for Non-payment of Rent. Get the current form from the Landlord and Tenant Board — a letter on its own is not a valid notice.",
      "The termination date must be at least 14 days after you give the notice (7 days for a weekly or daily tenancy). Do not count the day you give it.",
      "List only rent owed — not NSF fees, utilities billed separately, or other charges.",
      "If the tenant pays everything owed by the termination date, the notice is void and the tenancy continues.",
      "If you mail the notice, add 5 days for delivery when you set the termination date. By courier, add 1 business day.",
      "If the tenant does not pay or move out, apply to the Board on Form L1.",
    ],
    fields: [
      { key: "tenantName", label: "Tenant name(s)", placeholder: "Full name of every tenant on the lease", type: "text" },
      { key: "address", label: "Rental address", placeholder: "Unit and street address, city", type: "text" },
      { key: "rentPeriods", label: "Rent owed — each period and amount", placeholder: "e.g. November 2026 — $1,800; December 2026 — $1,800", type: "textarea" },
      { key: "totalOwed", label: "Total rent owed ($)", placeholder: "e.g. 3600", type: "money" },
      { key: "servedDate", label: "Date the notice is given", type: "date" },
      { key: "terminationDate", label: "Termination date", type: "date" },
      { key: "landlordName", label: "Landlord name", placeholder: "Your full name", type: "text" },
    ],
  },
  {
    id: "on-n12",
    province: "ON",
    form: "N12",
    title: "Landlord's or purchaser's own use",
    short: "60 days' notice, ending on the last day of a rental period or fixed term. One month's rent compensation, with one exception.",
    noticePeriod: "60 days",
    disputeWindow: "Tenant can dispute at the Board hearing",
    compensation: "One month's rent (see the exception below)",
    guidance: [
      "Use the official form: N12, Notice to End your Tenancy Because the Landlord, a Purchaser or a Family Member Requires the Rental Unit. Get the current form from the Landlord and Tenant Board — a letter on its own is not a valid notice.",
      "The termination date must be at least 60 days after you give the notice, and on the last day of a rental period — or the last day of a fixed term.",
      "The person named must need the unit in good faith for residential occupation for at least one year.",
      "Only an individual landlord can give an N12 for own use — a corporation cannot.",
      "Compensation: one month's rent, or another rental unit the tenant accepts, paid by the termination date. Exception: for a landlord's-own-use N12 given on or after September 21, 2026, no compensation is owed if the termination date is at least 120 days after the notice is given. A purchaser's N12 always requires compensation.",
      "If you mail the notice, add 5 days for delivery; by courier, add 1 business day.",
      "Apply to the Board on Form L2. The person who will move in must file a declaration or affidavit with the application.",
    ],
    fields: [
      { key: "tenantName", label: "Tenant name(s)", placeholder: "Full name of every tenant on the lease", type: "text" },
      { key: "address", label: "Rental address", placeholder: "Unit and street address, city", type: "text" },
      { key: "reason", label: "Whose use is the unit needed for?", type: "select", options: [
        { value: "landlord's own use", label: "Landlord's own use" },
        { value: "purchaser's use", label: "Purchaser's use" },
      ]},
      { key: "occupantName", label: "Who will move in", placeholder: "Full name of the person moving in", type: "text" },
      { key: "occupantRelation", label: "Their relationship", type: "select", options: [
        { value: "the landlord", label: "Me (the landlord)" },
        { value: "the landlord's spouse", label: "My spouse" },
        { value: "the landlord's child", label: "My child" },
        { value: "the landlord's parent", label: "My parent" },
        { value: "the landlord's spouse's child", label: "My spouse's child" },
        { value: "the landlord's spouse's parent", label: "My spouse's parent" },
        { value: "a person who provides care services to the landlord or the landlord's family", label: "A person who provides care services to me or my family" },
        { value: "the purchaser", label: "The purchaser" },
        { value: "the purchaser's spouse", label: "The purchaser's spouse" },
        { value: "the purchaser's child", label: "The purchaser's child" },
        { value: "the purchaser's parent", label: "The purchaser's parent" },
        { value: "a person who provides care services to the purchaser or the purchaser's family", label: "A person who provides care services to the purchaser or their family" },
      ]},
      { key: "servedDate", label: "Date the notice is given", type: "date" },
      { key: "terminationDate", label: "Termination date", type: "date" },
      { key: "landlordName", label: "Landlord name", placeholder: "Your full name", type: "text" },
    ],
  },
  {
    id: "on-n13",
    province: "ON",
    form: "N13",
    title: "Demolition, conversion or major renovation",
    short: "120 days' notice, ending on the last day of a rental period or fixed term. Compensation depends on the size of the building.",
    noticePeriod: "120 days",
    disputeWindow: "Tenant can dispute at the Board hearing",
    compensation: "1 month's rent (under 5 units) or 3 months' rent (5+ units), or an acceptable unit",
    guidance: [
      "Use the official form: N13, Notice to End your Tenancy Because the Landlord Wants to Demolish the Rental Unit, Repair it or Convert it to Another Use. Get the current form from the Landlord and Tenant Board — a letter on its own is not a valid notice.",
      "The termination date must be at least 120 days after you give the notice, and on the last day of a rental period or fixed term.",
      "Compensation, paid by the termination date: demolition or conversion — 1 month's rent (fewer than 5 units in the complex) or 3 months' rent (5 or more units), or another rental unit the tenant accepts. The same amounts apply for renovations when the tenant does not return.",
      "For renovations, the tenant has a right of first refusal: if they tell you in writing before moving out that they want to return, you must tell them the estimated completion date, update them if it changes, and give them 60 days to move back in once the unit is ready.",
      "For renovations, the current N13 form asks for a report from a qualified professional stating the work needs the unit empty — check the form's instructions before serving.",
      "If you mail the notice, add 5 days for delivery; by courier, add 1 business day.",
      "Apply to the Board on Form L2.",
    ],
    fields: [
      { key: "tenantName", label: "Tenant name(s)", placeholder: "Full name of every tenant on the lease", type: "text" },
      { key: "address", label: "Rental address", placeholder: "Unit and street address, city", type: "text" },
      { key: "reason", label: "Reason for ending the tenancy", type: "select", options: [
        { value: "demolish the rental unit", label: "Demolish the rental unit" },
        { value: "convert the rental unit to a non-residential use", label: "Convert the unit to a non-residential use" },
        { value: "carry out repairs or renovations so extensive that the rental unit must be vacant", label: "Repairs or renovations so extensive the unit must be empty" },
      ]},
      { key: "workDetails", label: "Planned work", placeholder: "What will be done, and why the unit must be empty.", type: "textarea" },
      { key: "buildingSize", label: "Size of the residential complex", type: "select", options: [
        { value: "fewer than 5 units", label: "Fewer than 5 units in the complex" },
        { value: "5 or more units", label: "5 or more units in the complex" },
      ]},
      { key: "servedDate", label: "Date the notice is given", type: "date" },
      { key: "terminationDate", label: "Termination date", type: "date" },
      { key: "landlordName", label: "Landlord name", placeholder: "Your full name", type: "text" },
    ],
  },
  {
    id: "on-n5",
    province: "ON",
    form: "N5",
    title: "Interference, damage or overcrowding",
    short: "First notice: 20 days, and the tenant can void it by fixing the problem within 7 days. Second notice in 6 months: 14 days, cannot be voided.",
    noticePeriod: "20 days (first) / 14 days (second)",
    disputeWindow: "7 days to fix it and void a first notice",
    guidance: [
      "Use the official form: N5, Notice to End your Tenancy for Interfering with Others, Damage or Overcrowding. Get the current form from the Landlord and Tenant Board — a letter on its own is not a valid notice.",
      "First N5 in the past 6 months: the termination date must be at least 20 days after you give the notice. The tenant can void the notice by stopping the behaviour, repairing or paying for the damage, or reducing the occupants within 7 days.",
      "Second N5 in the past 6 months: the termination date must be at least 14 days after you give the notice, and the tenant cannot void it.",
      "Describe the problem with dates and details. For damage, say what was damaged and what it will cost to fix.",
      "If the behaviour continues after a first N5, you can apply to the Board on Form L2 starting on the 8th day.",
      "If you mail the notice, add 5 days for delivery; by courier, add 1 business day.",
    ],
    fields: [
      { key: "tenantName", label: "Tenant name(s)", placeholder: "Full name of every tenant on the lease", type: "text" },
      { key: "address", label: "Rental address", placeholder: "Unit and street address, city", type: "text" },
      { key: "reason", label: "Reason for the notice", type: "select", options: [
        { value: "substantial interference with the reasonable enjoyment of the residential complex", label: "Substantial interference with others" },
        { value: "wilful or negligent damage to the rental unit or the residential complex", label: "Damage to the unit or complex" },
        { value: "overcrowding — more people living in the unit than health, safety or property standards allow", label: "Overcrowding" },
      ]},
      { key: "details", label: "Details — what happened, when, who was involved", placeholder: "Dates, times, what was said or done, and any damage caused.", type: "textarea" },
      { key: "whichNotice", label: "Which N5 is this?", type: "select", options: [
        { value: "first", label: "First N5 in the past 6 months" },
        { value: "second", label: "Second N5 in the past 6 months" },
      ]},
      { key: "servedDate", label: "Date the notice is given", type: "date" },
      { key: "terminationDate", label: "Termination date", type: "date" },
      { key: "landlordName", label: "Landlord name", placeholder: "Your full name", type: "text" },
    ],
  },
  {
    id: "on-n8",
    province: "ON",
    form: "N8",
    title: "Persistent late rent",
    short: "60 days' notice, ending on the last day of a rental period or fixed term. It cannot end a fixed term early.",
    noticePeriod: "60 days (monthly)",
    disputeWindow: "Tenant can dispute at the Board hearing",
    guidance: [
      "Use the official form: N8, Notice to End your Tenancy at the End of the Term. Get the current form from the Landlord and Tenant Board — the N8 was replaced in September 2026, so an old saved copy will not be accepted.",
      "The termination date must be at least 60 days after you give the notice (28 days for a weekly or daily tenancy), and on the last day of a rental period — or the last day of a fixed term. An N8 cannot end a fixed term early.",
      "Persistent late payment means rent paid more than 7 days late at least 3 times in a 6-month period (Ontario Regulation 516/06, s. 8.1, since September 21, 2026).",
      "List every late payment: when rent was due, when it was paid, and the amount.",
      "Apply to the Board on Form L2 — you can file it as soon as you have given the notice, and no later than 30 days after the termination date.",
      "If you mail the notice, add 5 days for delivery; by courier, add 1 business day.",
    ],
    fields: [
      { key: "tenantName", label: "Tenant name(s)", placeholder: "Full name of every tenant on the lease", type: "text" },
      { key: "address", label: "Rental address", placeholder: "Unit and street address, city", type: "text" },
      { key: "latePayments", label: "Late payments — due date, date paid, amount", placeholder: "e.g. Rent due Oct 1, 2026, paid Oct 12, 2026 — $1,800; rent due Nov 1, 2026, paid Nov 15, 2026 — $1,800", type: "textarea" },
      { key: "servedDate", label: "Date the notice is given", type: "date" },
      { key: "terminationDate", label: "Termination date", type: "date" },
      { key: "landlordName", label: "Landlord name", placeholder: "Your full name", type: "text" },
    ],
  },
];

/** Format a date the user typed (YYYY-MM-DD from a date input, or free text). */
function formatNoticeDate(raw: string): string {
  const t = raw.trim();
  if (!t) return "[Date]";
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
  if (m) {
    const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    return d.toLocaleDateString("en-CA", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }
  return t;
}

function moneyValue(raw: string): string {
  const n = parseFloat(raw.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) && n > 0 ? formatMoney(n) : "[Amount]";
}

export interface NoticeLetterInput {
  typeId: string;
  values: Record<string, string>;
  date?: Date;
}

/**
 * Draft wording for a landlord's notice to end a tenancy. Pure function.
 * For portal-only types (RTB-32L / RTB-32P) it returns a preparation
 * sheet for the RTB portal instead of a notice — those notices can only
 * be generated through the portal.
 */
export function buildNoticeLetter(input: NoticeLetterInput): string {
  const type = NOTICE_TYPES.find((t) => t.id === input.typeId);
  if (!type) return "";
  const v = (key: string, fallback = "") =>
    (input.values[key] ?? "").trim() || fallback;
  const today = (input.date ?? new Date()).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const tenant = v("tenantName", "[Tenant name]");
  const address = v("address", "[Rental address]");
  const landlord = v("landlordName", "[Landlord name]");
  const served = formatNoticeDate(v("servedDate"));
  const end = formatNoticeDate(
    v("effectiveDate") || v("terminationDate"),
  );

  if (type.portalOnly) {
    const occupant = v("occupantName", "[Name of person moving in]");
    const relation = v("occupantRelation", "[Relationship]");
    const purchaser =
      type.id === "bc-rtb32p"
        ? `Purchaser: ${v("purchaserName", "[Purchaser name]")}\n`
        : "";
    return (
      `PREPARATION SHEET — ${type.form} (${type.title})\n` +
      `This is NOT the notice. A ${type.form} notice can only be generated through the Residential Tenancy Branch web portal (linked from the Province's types-of-evictions page). Have these details ready before you open the portal.\n\n` +
      `Landlord: ${landlord}\n` +
      `${purchaser}` +
      `Tenant(s): ${tenant}\n` +
      `Rental unit: ${address}\n` +
      `Person moving in: ${occupant} (${relation})\n` +
      `Date the notice will be served: ${served}\n` +
      `Effective date (tenancy ends): ${end}\n\n` +
      `Notice period: ${type.noticePeriod}. The tenant has ${type.disputeWindow}.\n` +
      `Compensation: ${type.compensation ?? "See the guidance on this page."}\n` +
      `The person named above must move in and occupy the unit in good faith for at least 12 months.\n\n` +
      `Prepared ${today}. General information, not legal advice.`
    );
  }

  const head =
    `${today}\n\n` +
    `To: ${tenant}\n` +
    `Re: Notice to end tenancy — ${address}\n\n` +
    `Dear ${tenant},\n\n`;

  const foot =
    `\n\nLandlord: ${landlord}\n` +
    `Date signed: ${served}\n\n` +
    `Draft wording for Form ${type.form}. Transfer this onto the official form — a letter on its own is not a valid notice. General information, not legal advice.`;

  switch (type.id) {
    case "bc-rtb30": {
      const what = v("whatUnpaid", "Rent");
      return (
        head +
        `This is a 10-day notice to end your tenancy for unpaid ${what.toLowerCase()} (RTB Form 30).\n\n` +
        `${what} unpaid: ${moneyValue(v("amountOwed"))} for ${v("rentPeriod", "[Rental period]")}.\n\n` +
        `You must move out of the rental unit by: ${end}.\n\n` +
        `If you pay the full amount owing within 5 days of receiving this notice, the notice has no effect and the tenancy continues. If you do not pay the full amount or apply to the Residential Tenancy Branch to dispute this notice within 5 days, the tenancy will end on the effective date above.` +
        foot
      );
    }
    case "bc-rtb33": {
      return (
        head +
        `This is a one-month notice to end your tenancy for cause (RTB Form 33).\n\n` +
        `Reason: ${v("reason", "[Reason]")}.\n\n` +
        `Details: ${v("details", "[Details of the cause]")}\n\n` +
        `You must move out of the rental unit by: ${end}. The effective date is at least one month after you receive this notice, on the day before rent is due.\n\n` +
        `You have 10 days after receiving this notice to apply to the Residential Tenancy Branch to dispute it. If you do not, the tenancy will end on the effective date above.` +
        foot
      );
    }
    case "bc-rtb29": {
      const permits =
        v("permits") === "obtained"
          ? `All permits and approvals required by law have been obtained. ${v("permitDetails", "")}`.trim()
          : "No permits or approvals are required by law for this work.";
      return (
        head +
        `This is a four-month notice to end your tenancy for demolition or conversion (RTB Form 29).\n\n` +
        `I am ending the tenancy because I am going to ${v("reason", "[Reason]")}.\n\n` +
        `Planned work: ${v("workDetails", "[Description of the work]")}\n\n` +
        `${permits}\n\n` +
        `You must move out of the rental unit by: ${end}.\n\n` +
        `You have 30 days after receiving this notice to apply to the Residential Tenancy Branch to dispute it. One month's rent in compensation is owed.` +
        foot
      );
    }
    case "on-n4": {
      return (
        head +
        `This is a notice to end your tenancy early for non-payment of rent (Form N4).\n\n` +
        `Rent owed:\n${v("rentPeriods", "[Rental periods and amounts]")}\n\n` +
        `Total rent owed: ${moneyValue(v("totalOwed"))}\n\n` +
        `Termination date: ${end}.\n\n` +
        `If you pay the total amount owed by the termination date, this notice is void and the tenancy continues. If you do not pay or move out by that date, I may apply to the Landlord and Tenant Board for an order to end the tenancy.` +
        foot
      );
    }
    case "on-n12": {
      return (
        head +
        `This is a notice to end your tenancy because the rental unit is required for ${v("reason", "[Reason]")} (Form N12).\n\n` +
        `The unit is required for residential occupation for at least one year by ${v("occupantName", "[Name of person moving in]")}, ${v("occupantRelation", "[Relationship]")}.\n\n` +
        `Termination date: ${end}. The termination date is at least 60 days after this notice is given, and on the last day of a rental period or fixed term.\n\n` +
        `Compensation of one month's rent, or another rental unit acceptable to you, will be paid by the termination date, unless the exception for a landlord's-own-use notice with at least 120 days' notice applies.` +
        foot
      );
    }
    case "on-n13": {
      const comp =
        v("buildingSize") === "5 or more units"
          ? "three months' rent"
          : "one month's rent";
      return (
        head +
        `This is a notice to end your tenancy because I intend to ${v("reason", "[Reason]")} (Form N13).\n\n` +
        `Planned work: ${v("workDetails", "[Description of the work]")}\n\n` +
        `Termination date: ${end}. The termination date is at least 120 days after this notice is given, and on the last day of a rental period or fixed term.\n\n` +
        `Compensation of ${comp}, or another rental unit acceptable to you, will be paid by the termination date. If this notice is for repairs or renovations and you tell me in writing before you move out that you want to return, you have a right of first refusal to move back in at the rent you would otherwise have paid.` +
        foot
      );
    }
    case "on-n5": {
      const first = v("whichNotice", "first") !== "second";
      return (
        head +
        `This is a notice to end your tenancy for ${v("reason", "[Reason]")} (Form N5).\n\n` +
        `Details: ${v("details", "[Details of the problem]")}\n\n` +
        `Termination date: ${end}.\n\n` +
        (first
          ? `This is the first N5 notice in the past 6 months. If you stop the behaviour, repair or pay for the damage, or reduce the number of occupants within 7 days of receiving this notice, the notice is void and the tenancy continues.`
          : `This is the second N5 notice in the past 6 months. It cannot be voided by correcting the problem.`) +
        foot
      );
    }
    case "on-n8": {
      return (
        head +
        `This is a notice to end your tenancy at the end of the term for persistent late payment of rent (Form N8).\n\n` +
        `Late payments:\n${v("latePayments", "[Due dates, dates paid, and amounts]")}\n\n` +
        `Termination date: ${end}. The termination date is at least 60 days after this notice is given, and on the last day of a rental period or fixed term.\n\n` +
        `I may apply to the Landlord and Tenant Board for an order to end the tenancy.` +
        foot
      );
    }
    default:
      return "";
  }
}

/* ------------------------------------------------------------------ */
/* Condition inspection report (pure data + builder)                   */
/*                                                                     */
/* BC: the landlord and tenant must inspect the unit together at the   */
/* start and end of the tenancy (RTA ss. 23, 35); the landlord must    */
/* offer at least two opportunities, 8 a.m.–9 p.m., and give the       */
/* tenant a signed copy — within 7 days (move-in) or 15 days           */
/* (move-out). Official form: RTB-27. Verified Dec 4, 2026 (TRAC).    */
/* Ontario: the RTA does not require a condition inspection report     */
/* and there is no official form; a signed, dated report with photos  */
/* is still strong evidence. Verified Dec 4, 2026.                     */
/* ------------------------------------------------------------------ */

export type InspectionKind = "move-in" | "move-out";

export interface InspectionRoomEntry {
  room: string;
  items: { label: string; rating: string }[];
  notes: string;
}

export interface InspectionReportFields {
  kind: InspectionKind;
  province: ProvinceId;
  landlordName: string;
  tenantName: string;
  address: string;
  inspectionDate: string;
  hydroReading: string;
  gasReading: string;
  waterReading: string;
  keys: string;
  smokeAlarm: string;
  coAlarm: string;
  rooms: InspectionRoomEntry[];
  date?: Date;
}

export const INSPECTION_RULES: Record<
  ProvinceId,
  { required: boolean; formName: string; note: string }
> = {
  BC: {
    required: true,
    formName: "RTB-27 Condition Inspection Report",
    note: "In British Columbia, the landlord and tenant must inspect the unit together at the start and end of the tenancy (Residential Tenancy Act, sections 23 and 35). The landlord must offer at least two opportunities to attend, between 8 a.m. and 9 p.m., and give the tenant a signed copy of the report — within 7 days for a move-in report and within 15 days for a move-out report. The official form is the RTB-27 Condition Inspection Report; this generator produces a record in the same format, for the filed copy use the official form.",
  },
  ON: {
    required: false,
    formName: "No official form",
    note: "In Ontario, the Residential Tenancies Act does not require a condition inspection report, and there is no official form. A signed, dated report with photos is still strong evidence if the condition of the unit is disputed later — for example, if damage is claimed at the Landlord and Tenant Board.",
  },
};

export function buildInspectionReport(f: InspectionReportFields): string {
  const prov = PROVINCES[f.province];
  const kind = f.kind === "move-in" ? "MOVE-IN" : "MOVE-OUT";
  const today = (f.date ?? new Date()).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const lines: string[] = [];
  lines.push(`CONDITION INSPECTION REPORT — ${kind}`);
  lines.push(`${prov.name}`);
  lines.push("");
  lines.push(`Rental unit: ${f.address.trim() || "[Rental address]"}`);
  lines.push(
    `Inspection date: ${formatNoticeDate(f.inspectionDate) || "[Date]"}`,
  );
  lines.push(`Landlord: ${f.landlordName.trim() || "[Landlord name]"}`);
  lines.push(`Tenant(s): ${f.tenantName.trim() || "[Tenant name(s)]"}`);
  lines.push("");
  lines.push("METER READINGS");
  lines.push(`Hydro: ${f.hydroReading.trim() || "—"}`);
  lines.push(`Gas: ${f.gasReading.trim() || "—"}`);
  lines.push(`Water: ${f.waterReading.trim() || "—"}`);
  lines.push("");
  lines.push(
    `Keys, fobs and remotes handed over: ${f.keys.trim() || "[Count and describe]"}`,
  );
  lines.push(
    `Smoke alarms: ${f.smokeAlarm.trim() || "[Tested and working?]"}`,
  );
  lines.push(
    `Carbon monoxide alarm: ${f.coAlarm.trim() || "[Tested and working, or not present]"}`,
  );
  lines.push("");
  lines.push("ROOM BY ROOM");
  for (const room of f.rooms) {
    lines.push("");
    lines.push(room.room);
    for (const item of room.items) {
      lines.push(`  ${item.label}: ${item.rating}`);
    }
    if (room.notes.trim()) {
      lines.push(`  Notes: ${room.notes.trim()}`);
    }
  }
  lines.push("");
  lines.push("AGREEMENT");
  lines.push(
    `We walked through the unit together on ${formatNoticeDate(f.inspectionDate) || "[Date]"} and agree this report describes its condition on that date. Photos taken during the inspection form part of this record.`,
  );
  lines.push("");
  lines.push("Landlord signature: ________________________   Date: __________");
  lines.push("Tenant signature:   ________________________   Date: __________");
  lines.push("");
  lines.push("Both parties should keep a signed copy of this report.");
  lines.push("");
  lines.push(INSPECTION_RULES[f.province].note);
  lines.push("");
  lines.push(`Prepared ${today}. General information, not legal advice.`);
  return lines.join("\n");
}
