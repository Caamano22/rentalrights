# rentalrights.ca

Plain-language tenancy tools for Canada — a tool, not a blog. Geddit
answers tenancy questions with articles; rentalrights.ca tells you what to
do, right now, for your province.

## The tools (all free, all client-side)

- **Rights checker** (`/checker`) — pick a province, a role (tenant or
  landlord) and one of six situations (rent increase, eviction notice,
  repairs, deposit, landlord entry, breaking a lease). The rule in plain
  language, the deadline that matters, and what to do today.
- **Rent-increase calculator** (`/calculator`) — current rent, proposed
  rent, year and notice given; checks the amount against the province's
  published limit. Works for tenants and landlords (role toggle).
- **Repair-request letter** (`/letter`) — fill in the blanks, get a dated
  letter with a copy button. Generated in the browser; nothing is sent or
  stored.
- **First-time renter checklist** (`/checklist`) — six checks before
  signing, with progress saved in the browser only.
- **Notice-letter generator** (`/notice-letter`) — for landlords ending
  a tenancy. Pick the reason, fill in the blanks, get draft wording for
  the right official form (BC: RTB-30, RTB-33, RTB-32L/32P, RTB-29;
  Ontario: N4, N12, N13, N5, N8), with the notice period and deadline.
  The two BC portal-only notices (RTB-32L/32P) produce a preparation
  sheet for the RTB web portal, not a notice — those notices can only be
  generated through the portal. The wording is a draft: a letter on its
  own is not a valid notice in either province.
- **Landlord move-in / move-out checklist** (`/landlord-checklist`) —
  twenty checks across move-in and move-out (inspection, deposit, keys,
  alarms), with progress saved in the browser only.
- **Condition inspection report** (`/inspection-report`) — move-in and
  move-out walkthrough document. Room-by-room condition ratings, meter
  readings, keys, smoke/CO alarms, signature lines for landlord and
  tenant. BC: required by law, official form RTB-27. Ontario: not
  required by law, no official form — recommended practice.

## Pricing (display only — no checkout yet)

Free tools above; **Document pack $15 one-time**; **Lease review $39
one-time**. The paid buttons show a "coming soon" notice (same pattern as
AskEmAll's UpgradeButton) — no payments are wired up. Stripe comes later
and can reuse the AskEmAll checkout work.

## Run it locally

```bash
npm install
npm run dev                  # http://localhost:3000
```

No API keys, no env vars, no database. `npm run build` must pass clean.

## How it works

- `app/page.tsx` — homepage: hero, tools, how it works, BC vs Ontario
  comparison, common-situations guide, FAQ, pricing.
- `app/checker/page.tsx`, `app/calculator/page.tsx`,
  `app/letter/page.tsx`, `app/checklist/page.tsx`,
  `app/notice-letter/page.tsx`, `app/landlord-checklist/page.tsx`,
  `app/inspection-report/page.tsx` — the seven tools.
- `lib/provinces.ts` — **the single source of truth for tenancy facts.**
  Every rule, cap, deadline and answer lives here, per province.
- `components/ProvincePicker.tsx` — shared province chips.
- `components/UpgradeButton.tsx` — paid-tier button with the honest
  "coming soon" notice.

## Adding a province

The site is built so a new province is a data change, not a rebuild:

1. In `lib/provinces.ts`, add the province to `PROVINCES` — copy an
   existing entry and fill in, from that province's official source:
   - `rentCaps` for 2026 and 2027 (the year the increase takes effect)
   - `rentNotice` (how much notice a rent increase needs) and
     `rentNoticeForm` (the form it must be on)
   - `rentFrequency` (how often rent can rise)
   - `depositRule` and `entryRule` (one line each, for the comparison table)
   - `tribunal`, `tribunalShort`, `tribunalUrl`
   - `situations` — all six (`rent`, `eviction`, `repairs`, `deposit`,
     `entry`, `lease`), each with: `intro`, `sections`, `deadline`,
     `tenantActions`, `landlordActions`. Write in plain language, and
     only state facts you verified — leave a field out rather than guess.
2. Remove the province from `COMING_SOON_PROVINCES` in the same file.
3. Add `"XX"` to the `ProvinceId` type. Rebuild and check the checker,
   calculator and comparison table render for it.

Québec goes last: it runs on civil law with a different tribunal and
French-language forms, so it needs the most verification work.

## Facts on the site (verified Dec 3, 2026)

- BC rent-increase limit: **2.3% in 2026, 2.2% in 2027**; once every 12
  months; **3 full months'** written notice on Form RTB-7. Source:
  gov.bc.ca; TRAC.
- Ontario guideline: **2.1% in 2026, 1.9% in 2027**; once every 12
  months; **90 days'** written notice on Form N1. Units first occupied
  after Nov 15, 2018 are exempt from the cap. Source: news.ontario.ca.
- BC eviction dispute windows: 10-day notice (unpaid rent) — 5 days;
  1-month (cause) — 10 days; 3-month (landlord's/purchaser's use) — 21
  days, usually 1 month's rent compensation; 4-month (demolition/major
  renovation) — 30 days. Source: TRAC (tenants.bc.ca).
- BC deposit: max half a month's rent (+ half a month pet); landlord has
  15 days after tenancy ends *and* receiving the forwarding address in
  writing to return it or apply to keep it.
- Ontario: no security deposit — last month's rent deposit only.

## Landlord-notice and inspection facts (verified Dec 4, 2026)

- BC 10-day notice for unpaid rent or utilities: **RTB-30** (not RTB-1),
  RTA s. 46; tenant has **5 days** to pay in full (cancels the notice)
  or dispute; effective date at least 10 days after receipt. For unpaid
  utilities, a 30-day written demand comes first. Source: gov.bc.ca
  (types of evictions).
- BC 1-month notice for cause: **RTB-33**, RTA s. 47; **10 days** to
  dispute; effective date at least one month after receipt, on the day
  before rent is due. Source: gov.bc.ca; RTB-33 form (2026/04).
- BC 3-month landlord's/purchaser's use: **RTB-32L / RTB-32P**, generated
  **only through the RTB web portal** since June 18, 2025 (landlord) and
  July 18, 2024 (purchaser) — no downloadable form; **21 days** to
  dispute; **1 month's rent** compensation; the named person must occupy
  for at least 12 months; not available in 5+ unit buildings (with the
  strata conditions). Source: gov.bc.ca (types of evictions).
- BC 4-month demolition/conversion: **RTB-29**, RTA s. 49(6); **30 days**
  to dispute; permits in hand first; **1 month's rent** compensation.
  Major renovations have **no notice form** — the landlord applies to
  the RTB for an order of possession. Source: gov.bc.ca.
- BC deemed receipt: in person same day; door/mailbox/email 3 days;
  mail 5 days. Source: RTB-33 form; RTA s. 90.
- Ontario N4 (non-payment): termination date at least **14 days** after
  service (7 days weekly/daily); only rent owed; paying in full by the
  termination date voids it; mail adds 5 days. Bill 60's 7-day change
  has **not** been proclaimed — 14 days stands. Source: LTB N4
  instructions (tribunalsontario.ca).
- Ontario N12 (own use): **60 days**, last day of a rental period or
  fixed term; 1-year good-faith occupancy; individual landlord only;
  **1 month's rent** compensation or an acceptable unit — except
  own-use N12s given on/after **Sept 21, 2026** with at least **120
  days'** notice need no compensation; purchaser N12s always require it.
  Source: LTB N12 instructions; Guideline 12.
- Ontario N13 (demolition/conversion/renovation): **120 days**, last day
  of a period or term; compensation **1 month's rent** (under 5 units)
  or **3 months' rent** (5+ units), or an acceptable unit; renovations
  carry a right of first refusal (tenant gives written notice before
  moving out; landlord gives completion updates and 60 days to move
  back, since Sept 21, 2026). Source: LTB N13 instructions.
- Ontario N5 (interference/damage/overcrowding): first notice **20
  days**, voidable by fixing within **7 days**; second notice within 6
  months **14 days**, cannot be voided. Source: LTB N5 instructions.
- Ontario N8 (persistent late rent): **60 days** (28 days weekly/daily),
  last day of a period or term; cannot end a fixed term early; persistent
  late = rent more than 7 days late at least 3 times in 6 months
  (O. Reg. 516/06, s. 8.1, since Sept 21, 2026). Source: LTB N8
  instructions.
- BC condition inspection: required at the start and end of a tenancy
  (RTA ss. 23, 35); landlord must offer at least two opportunities,
  8 a.m.–9 p.m., and give a signed copy within **7 days** (move-in) or
  **15 days** (move-out); official form **RTB-27**. Skipping it can cost
  the right to claim against the deposit. Source: TRAC.
- Ontario condition inspection: **not required** under the RTA, no
  official form; recommended — a signed, dated report with photos is
  strong evidence. Source: LTB Guide to the RTA.
- Smoke/CO alarms: BC — smoke alarms mandatory in every dwelling unit
  (BC Fire Code; RTB Policy Guideline 1: landlord installs, tests
  before move-in, maintains); CO alarms recommended in existing homes.
  Ontario — smoke alarms on every storey and outside sleeping areas; CO
  alarms on every storey and outside sleeping areas where there is a
  fuel-burning appliance, fireplace or attached garage (Fire Code, Jan 1,
  2026); landlord installs, maintains, tests at tenancy change, and gives
  the tenant the manufacturer's instructions. Source: ontario.ca (Fire
  safety guidebook); BC Fire Code summaries.

Every answer is labelled general information, not legal advice, and names
the RTB (BC) or LTB (Ontario) as the place to confirm. Caps change every
year — re-check the figures before each January.

## Design

Deep navy (`#1e3a5f`) + warm amber (`#d97706`) on a light neutral —
deliberately different from AskEmAll's terracotta/teal/cream and from
Geddit. Inter body, Source Serif 4 display headings. Logo: house +
checkmark, SVG (`app/icon.svg`, `components/Logo.tsx`). Restrained line
icons only — no emoji, no playful elements. This is a site people use in
a dispute; it has to feel serious and trustworthy.

## Deploy to Vercel

Same pattern as AskEmAll (see `~/workspace/askemall/README.md`):

1. Push this folder to a GitHub repo.
2. In Vercel: **Add New → Project → import the repo**. Framework: Next.js.
3. Set `NEXT_PUBLIC_SITE_URL` = `https://rentalrights.ca`.
4. Deploy. Then point `rentalrights.ca` at Vercel (add the domain in the
   Vercel project; Vercel shows the DNS records to add).

## Still needed before it can go live

- [ ] Vercel deploy + DNS for rentalrights.ca
- [ ] Stripe checkout for the $15 / $39 tiers (buttons show "coming soon")
- [ ] More provinces, verified one at a time (Alberta, Manitoba,
      Saskatchewan, Atlantic provinces, then Québec)
- [ ] Re-verify the caps each year (they change every January)
