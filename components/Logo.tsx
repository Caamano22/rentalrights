/**
 * rentalrights.ca logo — a house with a checkmark.
 * Navy square, white house, amber check. Used in the header and as
 * app/icon.svg (same artwork, different file).
 */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label="rentalrights.ca logo"
    >
      <rect width="64" height="64" rx="14" fill="#1e3a5f" />
      <path d="M14 34 L32 15 L50 34 V52 a2 2 0 0 1 -2 2 H16 a2 2 0 0 1 -2-2 Z" fill="#ffffff" />
      <path
        d="M24 45 l6 6 12-13"
        fill="none"
        stroke="#d97706"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-9 w-9 shrink-0" />
      <span className="font-display text-[22px] font-bold leading-none tracking-tight text-navy">
        rental<span className="text-accent">rights</span>
        <span className="text-muted">.ca</span>
      </span>
    </span>
  );
}
