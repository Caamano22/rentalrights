import { PROVINCES, type ProvinceId } from "./provinces";

/**
 * The Document Pack's letters (pure data + builders).
 *
 * What the homepage promises for $15: a repair request letter, a
 * response to an eviction notice, and a deposit return demand — with
 * province-specific wording. The free repair-request letter is sample
 * wording; these are the full versions, and the other two letters exist
 * only here.
 *
 * Every rule, deadline, form number and tribunal named below comes
 * from the verified situation data in lib/provinces.ts (checked
 * Dec 3–4, 2026) — the same facts the rights checker shows. Nothing
 * was added from memory: where the data file doesn't verify a detail
 * (for example a statute section number for repairs), the letters
 * state the duty and name the tribunal route instead. Like every
 * letter on this site, these are DRAFT WORDING — general information,
 * not legal advice.
 */

export type PackLetterId = "repair" | "eviction" | "deposit";

export interface PackLetterMeta {
  id: PackLetterId;
  title: string;
  blurb: string;
}

export const PACK_LETTERS: PackLetterMeta[] = [
  {
    id: "repair",
    title: "Repair request letter — full version",
    blurb:
      "The free generator's letter is sample wording. The pack version adds your province's repair duty, the tribunal application you can file if the repair isn't done, and the paper-trail wording that supports it.",
  },
  {
    id: "eviction",
    title: "Response to an eviction notice",
    blurb:
      "Only in the pack. A written response that puts your dispute on the record — with the dispute window for your notice type in BC, and the Board process in Ontario, where only the Landlord and Tenant Board can order an eviction.",
  },
  {
    id: "deposit",
    title: "Deposit return demand",
    blurb:
      "Only in the pack. For BC, a demand built on the 15-day rule that also gives your forwarding address in writing — the step that starts the clock. For Ontario, a demand for the return of any deposit the rules never allowed, plus the interest owed on a rent deposit.",
  },
];

/** Working notes shown beside each pack letter, per province. */
export interface PackLetterNotes {
  /** The deadline that matters for this letter in this province. */
  deadline: string;
  /** What to do next, from the checker's verified tenant actions. */
  nextSteps: string[];
}

export const PACK_NOTES: Record<
  PackLetterId,
  Record<ProvinceId, PackLetterNotes>
> = {
  repair: {
    BC: {
      deadline:
        "No fixed number of days — the rule is a reasonable time. The paper trail is what wins at the tribunal.",
      nextSteps: [
        "Put the problem in writing and keep a copy — this letter is that record.",
        "Keep photos, dates, and every message about the repair.",
        "If it still isn't fixed, apply to the Residential Tenancy Branch for a repair order or a rent reduction.",
        "Never stop paying rent to force a repair — in BC that can itself lead to an eviction notice.",
      ],
    },
    ON: {
      deadline:
        "Form T6 is the Board route for repairs and rent abatement in Ontario.",
      nextSteps: [
        "Report the problem in writing and keep a copy — this letter is that record.",
        "If it isn't fixed, Form T6 is the Landlord and Tenant Board application for a repair order or rent abatement.",
        "For urgent problems (no heat, no water, safety issues), contact your municipality's property-standards office as well.",
        "Never withhold rent — the Board application is the route instead.",
      ],
    },
  },
  eviction: {
    BC: {
      deadline:
        "5 days (10-day notice) · 10 days (1-month) · 21 days (3-month) · 30 days (4-month). Miss it and the notice stands.",
      nextSteps: [
        "Photograph the notice, front and back. Note the date you received it — the dispute clock runs from then.",
        "File for dispute resolution with the Residential Tenancy Branch inside the window for your notice type.",
        "If the reason is landlord's use, check they (or a close family member) actually move in — if not, compensation can apply.",
      ],
    },
    ON: {
      deadline:
        "The hearing date on the Board notice is the one that counts — don't miss it.",
      nextSteps: [
        "Check the form number and the termination date — and whether the landlord filed with the Board.",
        "For an N12, compensation of one month's rent is generally owed.",
        "Don't move out on the notice date alone — wait for a Board order, or get advice first.",
      ],
    },
  },
  deposit: {
    BC: {
      deadline:
        "15 days after move-out + your written forwarding address.",
      nextSteps: [
        "Send your forwarding address in writing — the 15-day clock doesn't start without it. This letter does it.",
        "If the 15 days pass with no return and no application, you can apply to the RTB — and the landlord can be ordered to pay double.",
      ],
    },
    ON: {
      deadline:
        "Last month's rent deposit only — no damage deposits in Ontario.",
      nextSteps: [
        "Check what you actually paid: anything labelled a “damage deposit” or “key deposit” above the cost of the key isn't allowed.",
        "If your last month's deposit wasn't applied or the interest wasn't paid, that's a Board (T1) application.",
      ],
    },
  },
};

/** Notice types offered in the eviction-response letter, per province. */
export const PACK_NOTICE_TYPES: Record<ProvinceId, string[]> = {
  BC: [
    "10-day notice for unpaid rent",
    "1-month notice for cause",
    "3-month notice for landlord's or purchaser's use",
    "4-month notice for demolition or major renovation",
    "Other — or I'm not sure",
  ],
  ON: [
    "N12 — landlord's own use",
    "N13 — demolition, conversion or repairs",
    "N5 — interference or damage",
    "N8 — persistent late rent",
    "Other — or I'm not sure",
  ],
};

export interface PackLetterFields {
  name: string;
  landlordName: string;
  address: string;
  /** repair: what's broken */
  issue: string;
  /** repair: when it was first reported */
  firstReported: string;
  /** eviction: the notice type, from PACK_NOTICE_TYPES */
  noticeType: string;
  /** eviction: date the notice was received */
  noticeReceived: string;
  /** eviction: the tenant's grounds, in their own words */
  response: string;
  /** deposit: the date the tenancy ended */
  tenancyEnd: string;
  /** deposit: what was paid as a deposit, e.g. "$1,000" */
  depositPaid: string;
  /** deposit (BC): forwarding address for the return */
  forwardingAddress: string;
  date?: Date;
}

function letterDate(f: PackLetterFields): string {
  return (f.date ?? new Date()).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function buildRepairLetter(
  f: PackLetterFields,
  province: ProvinceId,
): string {
  const name = f.name.trim() || "[Your name]";
  const ll = f.landlordName.trim() || "[Landlord]";
  const addr = f.address.trim() || "[Rental address]";
  const issue = f.issue.trim() || "[Describe the problem]";
  const when = f.firstReported.trim() || "[Date first reported]";
  const p = PROVINCES[province];

  const provinceParagraph =
    province === "BC"
      ? `Under British Columbia's Residential Tenancy Act, a landlord must keep the rental unit in a state of repair that complies with health and safety standards. If the repair is not arranged within a reasonable time, I will apply to the ${p.tribunal} for an order that the repair be made, or for a rent reduction. I will not be withholding rent in the meantime.`
      : `Under Ontario's Residential Tenancies Act, a landlord is responsible for maintaining the rental unit in a good state of repair. If the repair is not arranged within a reasonable time, I will apply to the ${p.tribunal} on Form T6 for an order that the repair be made, or for a rent abatement. I will not be withholding rent in the meantime.`;

  return (
    `${letterDate(f)}\n\n` +
    `${ll}\n` +
    `Re: Repair request — ${addr}\n\n` +
    `Dear ${ll},\n\n` +
    `I am writing to request repairs at the above address.\n\n` +
    `Problem: ${issue}\n` +
    `First reported: ${when}\n\n` +
    `Please arrange the repair within a reasonable time and let me know when it will be done.\n\n` +
    `${provinceParagraph}\n\n` +
    `I am keeping a copy of this letter, photographs of the problem, and a record of every message about it.\n\n` +
    `Thank you,\n${name}`
  );
}

function buildEvictionResponse(
  f: PackLetterFields,
  province: ProvinceId,
): string {
  const name = f.name.trim() || "[Your name]";
  const ll = f.landlordName.trim() || "[Landlord]";
  const addr = f.address.trim() || "[Rental address]";
  const notice = f.noticeType.trim() || "[Notice type]";
  const received = f.noticeReceived.trim() || "[Date received]";
  const grounds =
    f.response.trim() ||
    "[Say, in your own words, why the notice is wrong or disputed]";
  const p = PROVINCES[province];

  const provinceParagraph =
    province === "BC"
      ? `I am disputing this notice and will file (or have filed) for dispute resolution with the ${p.tribunal} within the window for this notice type — 5 days for a 10-day notice, 10 days for a 1-month notice, 21 days for a 3-month notice, 30 days for a 4-month notice, counted from the date I received it. Please take no further steps to end the tenancy until the ${p.tribunalShort} has decided. If the notice is for landlord's or purchaser's use, I note that compensation of usually one month's rent applies, and that the person named must actually move in.`
      : `In Ontario, only the ${p.tribunal} can order an eviction — a notice from a landlord starts that process, it does not end the tenancy. I do not agree to terminate my tenancy on the date in the notice, and I will attend the Board hearing and respond there. If the notice is an N12, I note that compensation of one month's rent is generally owed. Please direct any application to the Board in the usual way.`;

  return (
    `${letterDate(f)}\n\n` +
    `${ll}\n` +
    `Re: Response to eviction notice — ${addr}\n\n` +
    `Dear ${ll},\n\n` +
    `I received your notice (${notice}) on ${received}. I am writing to put my response on the record.\n\n` +
    `${grounds}\n\n` +
    `${provinceParagraph}\n\n` +
    `I am keeping a copy of the notice and of this letter, and I will continue to pay my rent as it comes due.\n\n` +
    `Thank you,\n${name}`
  );
}

function buildDepositDemand(
  f: PackLetterFields,
  province: ProvinceId,
): string {
  const name = f.name.trim() || "[Your name]";
  const ll = f.landlordName.trim() || "[Landlord]";
  const addr = f.address.trim() || "[Rental address]";
  const ended = f.tenancyEnd.trim() || "[Date the tenancy ended]";
  const paid = f.depositPaid.trim() || "[Amount paid]";
  const p = PROVINCES[province];

  if (province === "BC") {
    const forwarding =
      f.forwardingAddress.trim() || "[Your forwarding address]";
    return (
      `${letterDate(f)}\n\n` +
      `${ll}\n` +
      `Re: Return of deposit — ${addr}\n\n` +
      `Dear ${ll},\n\n` +
      `My tenancy at the above address ended on ${ended}. I paid a deposit of ${paid} at the start of the tenancy.\n\n` +
      `My forwarding address, in writing, is: ${forwarding}.\n\n` +
      `Under British Columbia's Residential Tenancy Act, the deposit must be returned — or an application made to the ${p.tribunal} to keep some of it — within 15 days of the tenancy ending and this forwarding address being provided. Please return the full deposit within that time. If it is not returned and no application is made, I will apply to the ${p.tribunalShort} myself, and I understand the ${p.tribunalShort} can order double the deposit to be paid.\n\n` +
      `Thank you,\n${name}`
    );
  }

  return (
    `${letterDate(f)}\n\n` +
    `${ll}\n` +
    `Re: Return of deposit — ${addr}\n\n` +
    `Dear ${ll},\n\n` +
    `My tenancy at the above address ended on ${ended}. At the start of the tenancy I paid ${paid}, described as a deposit.\n\n` +
    `Ontario does not allow a security or damage deposit. The only deposit permitted is a rent deposit of at most one month's rent, which must be applied to the final month of the tenancy, with interest payable to the tenant each year. To the extent the amount I paid was not a lawful rent deposit applied to my last month — or any interest on it remains unpaid — please return it within 14 days of this letter. If it is not returned, I will apply to the ${p.tribunal} on Form T1.\n\n` +
    `Thank you,\n${name}`
  );
}

/** Build one of the pack letters. Pure — runs in the browser. */
export function buildPackLetter(
  id: PackLetterId,
  province: ProvinceId,
  f: PackLetterFields,
): string {
  switch (id) {
    case "repair":
      return buildRepairLetter(f, province);
    case "eviction":
      return buildEvictionResponse(f, province);
    case "deposit":
      return buildDepositDemand(f, province);
  }
}
