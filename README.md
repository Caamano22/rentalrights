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
  published limit.
- **Repair-request letter** (`/letter`) — fill in the blanks, get a dated
  letter with a copy button. Generated in the browser; nothing is sent or
  stored.
- **First-time renter checklist** (`/checklist`) — six checks before
  signing, with progress saved in the browser only.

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
  `app/letter/page.tsx`, `app/checklist/page.tsx` — the four tools.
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
