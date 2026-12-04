"use client";

import { useState } from "react";

/**
 * Paid-tier button. Payments are NOT wired up yet — no Stripe account —
 * so clicking shows an honest "coming soon" notice instead of a fake
 * checkout. Same pattern as AskEmAll's UpgradeButton.
 */
export function UpgradeButton({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [showNotice, setShowNotice] = useState(false);
  return (
    <span className="block">
      <button
        type="button"
        onClick={() => setShowNotice(true)}
        className={`cursor-pointer rounded-full bg-navy px-5 py-2.5 text-sm font-bold text-white hover:bg-navy-dark ${className}`}
      >
        {children}
      </button>
      {showNotice && (
        <span className="mt-2 block rounded-lg bg-amber-50 px-3 py-2 text-[13px] leading-snug text-amber-900">
          Checkout is coming soon — payments aren&apos;t wired up yet (Stripe
          is still to be connected). Nothing has been charged.
        </span>
      )}
    </span>
  );
}
