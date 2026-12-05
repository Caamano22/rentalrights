"use client";

import { useEffect, useMemo, useState } from "react";
import { ProvincePicker } from "@/components/ProvincePicker";
import {
  INSPECTION_RULES,
  PROVINCES,
  buildInspectionReport,
  type InspectionKind,
  type InspectionRoomEntry,
  type ProvinceId,
} from "@/lib/provinces";

const RATINGS = ["Good", "Fair", "Poor", "Needs repair"];

const ROOMS: { id: string; title: string; items: string[] }[] = [
  {
    id: "entry",
    title: "Entry / hall",
    items: ["Walls", "Floors", "Door and lock", "Light fixtures", "Closet"],
  },
  {
    id: "living",
    title: "Living room",
    items: [
      "Walls",
      "Floors",
      "Windows and screens",
      "Light fixtures",
      "Blinds or curtains",
    ],
  },
  {
    id: "kitchen",
    title: "Kitchen",
    items: [
      "Walls",
      "Floors",
      "Counters",
      "Cabinets",
      "Sink and taps",
      "Stove and oven",
      "Fridge",
      "Hood fan",
      "Dishwasher",
    ],
  },
  {
    id: "bedroom",
    title: "Bedroom(s)",
    items: [
      "Walls",
      "Floors",
      "Windows and screens",
      "Closet",
      "Door and lock",
      "Light fixtures",
    ],
  },
  {
    id: "bathroom",
    title: "Bathroom(s)",
    items: [
      "Walls and tiles",
      "Floor",
      "Toilet",
      "Tub / shower",
      "Sink and taps",
      "Exhaust fan",
      "Mirror and vanity",
    ],
  },
  {
    id: "other",
    title: "Other areas (garage, balcony, storage, laundry)",
    items: ["Walls and floors", "Windows and doors", "Fixtures and appliances"],
  },
];

const ALARM_OPTIONS = [
  "Tested and working",
  "Not working — needs repair",
  "Not present",
];

const CO_ALARM_OPTIONS = [
  ...ALARM_OPTIONS,
  "Not applicable — no gas appliance, fireplace or attached garage",
];

type RoomState = Record<string, { items: Record<string, string>; notes: string }>;

function emptyRooms(): RoomState {
  const out: RoomState = {};
  for (const room of ROOMS) {
    out[room.id] = { items: {}, notes: "" };
  }
  return out;
}

/**
 * Move-in / move-out condition inspection report generator. Fill in the
 * blanks, rate every item room by room, and get a signed-ready report
 * with a live preview. Nothing is sent or stored — the report is
 * generated in your browser.
 */
export function InspectionReportTool() {
  const [kind, setKind] = useState<InspectionKind>("move-in");
  const [province, setProvince] = useState<ProvinceId>("BC");
  const [landlordName, setLandlordName] = useState("");
  const [tenantName, setTenantName] = useState("");
  const [address, setAddress] = useState("");
  const [inspectionDate, setInspectionDate] = useState("");
  const [hydroReading, setHydroReading] = useState("");
  const [gasReading, setGasReading] = useState("");
  const [waterReading, setWaterReading] = useState("");
  const [keys, setKeys] = useState("");
  const [smokeAlarm, setSmokeAlarm] = useState("");
  const [coAlarm, setCoAlarm] = useState("");
  const [rooms, setRooms] = useState<RoomState>(emptyRooms);
  const [copied, setCopied] = useState(false);
  // The report is dated "today" — read the date on mount only, so the
  // page can prerender without an unstable value.
  const [today, setToday] = useState<Date | null>(null);
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    setToday(new Date());
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  const prov = PROVINCES[province];
  const rules = INSPECTION_RULES[province];

  function setRating(roomId: string, item: string, rating: string) {
    setRooms((r) => ({
      ...r,
      [roomId]: {
        ...r[roomId],
        items: { ...r[roomId].items, [item]: rating },
      },
    }));
  }

  function setNotes(roomId: string, notes: string) {
    setRooms((r) => ({
      ...r,
      [roomId]: { ...r[roomId], notes },
    }));
  }

  const report = useMemo(() => {
    if (!today) return "";
    const entries: InspectionRoomEntry[] = ROOMS.map((room) => ({
      room: room.title,
      items: room.items.map((item) => ({
        label: item,
        rating: rooms[room.id]?.items[item] || "Not noted",
      })),
      notes: rooms[room.id]?.notes ?? "",
    }));
    return buildInspectionReport({
      kind,
      province,
      landlordName,
      tenantName,
      address,
      inspectionDate,
      hydroReading,
      gasReading,
      waterReading,
      keys,
      smokeAlarm,
      coAlarm,
      rooms: entries,
      date: today,
    });
  }, [
    kind,
    province,
    landlordName,
    tenantName,
    address,
    inspectionDate,
    hydroReading,
    gasReading,
    waterReading,
    keys,
    smokeAlarm,
    coAlarm,
    rooms,
    today,
  ]);

  async function copyReport() {
    try {
      await navigator.clipboard.writeText(report);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-line px-4 py-2.5 text-base";

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-bold tracking-tight text-navy">
        Condition inspection report
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        The walkthrough record for move-in and move-out. Fill it in
        together, rate every item, and both sides sign it — it is the
        document that settles what was already damaged and what is new.
        Nothing you type is sent or stored anywhere; the report is
        generated in your browser.
      </p>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
          <div>
            <span className="mb-2 block text-[13px] font-bold text-muted">
              Move-in or move-out?
            </span>
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Inspection type"
            >
              {(["move-in", "move-out"] as InspectionKind[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setKind(k)}
                  aria-pressed={kind === k}
                  className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold capitalize transition-colors ${
                    kind === k
                      ? "border-navy bg-navy text-white"
                      : "border-line bg-white text-ink hover:border-navy"
                  }`}
                >
                  {k === "move-in" ? "Move-in inspection" : "Move-out inspection"}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <ProvincePicker
              value={province}
              onChange={setProvince}
              label="Where is the rental unit?"
            />
          </div>

          <div className="mt-6 space-y-4">
            <div>
              <label htmlFor="i-ll" className="mb-1.5 block text-[13px] font-bold text-muted">
                Landlord name
              </label>
              <input
                id="i-ll"
                type="text"
                value={landlordName}
                onChange={(e) => setLandlordName(e.target.value)}
                placeholder="Your full name"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="i-tn" className="mb-1.5 block text-[13px] font-bold text-muted">
                Tenant name(s)
              </label>
              <input
                id="i-tn"
                type="text"
                value={tenantName}
                onChange={(e) => setTenantName(e.target.value)}
                placeholder="Full name of every tenant on the agreement"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="i-addr" className="mb-1.5 block text-[13px] font-bold text-muted">
                Rental address
              </label>
              <input
                id="i-addr"
                type="text"
                autoComplete="street-address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Unit and street address, city, province"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="i-date" className="mb-1.5 block text-[13px] font-bold text-muted">
                Inspection date
              </label>
              <input
                id="i-date"
                type="date"
                value={inspectionDate}
                onChange={(e) => setInspectionDate(e.target.value)}
                className={inputClass}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="i-hydro" className="mb-1.5 block text-[13px] font-bold text-muted">
                  Hydro reading
                </label>
                <input
                  id="i-hydro"
                  type="text"
                  value={hydroReading}
                  onChange={(e) => setHydroReading(e.target.value)}
                  placeholder="e.g. 48210"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="i-gas" className="mb-1.5 block text-[13px] font-bold text-muted">
                  Gas reading
                </label>
                <input
                  id="i-gas"
                  type="text"
                  value={gasReading}
                  onChange={(e) => setGasReading(e.target.value)}
                  placeholder="e.g. 1190"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="i-water" className="mb-1.5 block text-[13px] font-bold text-muted">
                  Water reading
                </label>
                <input
                  id="i-water"
                  type="text"
                  value={waterReading}
                  onChange={(e) => setWaterReading(e.target.value)}
                  placeholder="e.g. 0344"
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label htmlFor="i-keys" className="mb-1.5 block text-[13px] font-bold text-muted">
                Keys, fobs and remotes handed over
              </label>
              <input
                id="i-keys"
                type="text"
                value={keys}
                onChange={(e) => setKeys(e.target.value)}
                placeholder="e.g. 2 door keys, 1 fob, 1 garage remote"
                className={inputClass}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="i-smoke" className="mb-1.5 block text-[13px] font-bold text-muted">
                  Smoke alarms
                </label>
                <select
                  id="i-smoke"
                  value={smokeAlarm}
                  onChange={(e) => setSmokeAlarm(e.target.value)}
                  className={`${inputClass} bg-white`}
                >
                  <option value="">Choose…</option>
                  {ALARM_OPTIONS.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="i-co" className="mb-1.5 block text-[13px] font-bold text-muted">
                  Carbon monoxide alarm
                </label>
                <select
                  id="i-co"
                  value={coAlarm}
                  onChange={(e) => setCoAlarm(e.target.value)}
                  className={`${inputClass} bg-white`}
                >
                  <option value="">Choose…</option>
                  {CO_ALARM_OPTIONS.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-6">
            <h2 className="text-[13px] font-bold uppercase tracking-[0.1em] text-muted">
              Room by room — rate every item
            </h2>
            {ROOMS.map((room) => (
              <div key={room.id}>
                <h3 className="text-[15px] font-bold text-navy">
                  {room.title}
                </h3>
                <div className="mt-2 space-y-2">
                  {room.items.map((item) => (
                    <div
                      key={item}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line px-3 py-2"
                    >
                      <span className="text-sm font-semibold text-ink">
                        {item}
                      </span>
                      <select
                        aria-label={`${room.title} — ${item} condition`}
                        value={rooms[room.id]?.items[item] ?? ""}
                        onChange={(e) =>
                          setRating(room.id, item, e.target.value)
                        }
                        className="rounded-lg border border-line bg-white px-2.5 py-1.5 text-sm"
                      >
                        <option value="">Choose condition…</option>
                        {RATINGS.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
                <textarea
                  aria-label={`${room.title} — notes on existing damage`}
                  value={rooms[room.id]?.notes ?? ""}
                  onChange={(e) => setNotes(room.id, e.target.value)}
                  placeholder="Notes on existing damage — what, where, how big."
                  rows={2}
                  className={`${inputClass} mt-2 resize-y`}
                />
              </div>
            ))}
          </div>

          <p className="mt-5 text-sm text-muted">
            Take dated photos of every room and of any damage you note, and
            attach them to the signed report. General information, not legal
            advice.
          </p>
        </div>

        <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
          <h2 className="text-[13px] font-bold uppercase tracking-[0.1em] text-muted">
            Your report
          </h2>
          <pre className="mt-3 min-h-64 overflow-x-auto whitespace-pre-wrap rounded-xl border border-line bg-bg p-4 font-sans text-sm leading-relaxed text-ink">
            {report || "Fill in the form — your report will appear here."}
          </pre>
          <button
            type="button"
            onClick={copyReport}
            className="mt-4 cursor-pointer rounded-full border border-navy/30 bg-white px-5 py-2.5 text-sm font-bold text-navy hover:border-navy"
          >
            {copied ? "Copied to clipboard" : "Copy report"}
          </button>
          <p className="mt-3 text-sm text-muted">
            Print two copies and sign both — one for the landlord, one for
            the tenant. If anything is disputed later, the signed report
            with dated photos is the record the tribunal looks at.
          </p>
        </div>
      </div>

      <div className="mt-5 rounded-2xl border border-line bg-white p-5 sm:p-6">
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-navy-soft px-3 py-1.5 text-[13px] font-bold text-navy">
            {prov.name}
          </span>
          <span className="rounded-full bg-navy-soft px-3 py-1.5 text-[13px] font-bold text-navy">
            {rules.required ? "Inspection required by law" : "Inspection not required by law"}
          </span>
          <span className="rounded-full bg-navy-soft px-3 py-1.5 text-[13px] font-bold text-navy">
            Official form: {rules.formName}
          </span>
        </div>
        <p className="mt-4 text-[15px] leading-relaxed text-ink/90">
          {rules.note}
        </p>
        <p className="mt-4 text-sm text-muted">
          Confirm your situation with the{" "}
          <a
            className="font-semibold text-navy underline underline-offset-2"
            href={prov.tribunalUrl}
            target="_blank"
            rel="noreferrer"
          >
            {prov.tribunal} ({prov.tribunalShort})
          </a>{" "}
          before acting. General information, not legal advice.
        </p>
      </div>
    </div>
  );
}
