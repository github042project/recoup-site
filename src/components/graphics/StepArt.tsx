type StepArtProps = {
  variant: "link" | "audit" | "keep";
  className?: string;
};

/**
 * Hand-drawn-feel line illustrations for the How It Works steps.
 * Stroke-based, brand palette only, no external assets.
 */
export function StepArt({ variant, className = "" }: StepArtProps) {
  const common = {
    className: `h-auto w-full max-w-[180px] ${className}`,
    viewBox: "0 0 180 120",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": true as const,
  };

  if (variant === "link") {
    return (
      <svg {...common}>
        {/* bank card */}
        <rect x="14" y="30" width="76" height="50" rx="8" stroke="var(--color-ink)" strokeWidth="2.5" fill="var(--color-paper-light)" />
        <rect x="14" y="42" width="76" height="10" fill="var(--color-ink)" />
        <rect x="22" y="62" width="26" height="6" rx="3" fill="var(--color-paper-dim)" stroke="var(--color-slate)" strokeWidth="1" />
        <circle cx="76" cy="66" r="6" stroke="var(--color-gold)" strokeWidth="2" />
        {/* chain links */}
        <path d="M96 55 h14" stroke="var(--color-ledger)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="1 6" />
        {/* recoup node */}
        <circle cx="138" cy="55" r="24" stroke="var(--color-ink)" strokeWidth="2.5" fill="var(--color-paper-light)" />
        <circle cx="138" cy="55" r="17" stroke="var(--color-stamp)" strokeWidth="1.5" strokeDasharray="4 3" />
        <path d="M130 55 l6 6 l12 -13" stroke="var(--color-ledger)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        {/* read-only tag */}
        <rect x="112" y="86" width="52" height="16" rx="8" stroke="var(--color-slate)" strokeWidth="1.5" fill="var(--color-paper-light)" />
        <text x="138" y="97" textAnchor="middle" fontSize="8" fontFamily="var(--font-numeral)" fill="var(--color-slate)" letterSpacing="0.5">READ-ONLY</text>
      </svg>
    );
  }

  if (variant === "audit") {
    return (
      <svg {...common}>
        {/* statement sheet */}
        <rect x="30" y="12" width="90" height="96" rx="6" stroke="var(--color-ink)" strokeWidth="2.5" fill="var(--color-paper-light)" />
        <path d="M42 30 h50" stroke="var(--color-slate)" strokeWidth="2" strokeLinecap="round" />
        <path d="M42 46 h40" stroke="var(--color-slate)" strokeWidth="2" strokeLinecap="round" />
        {/* struck line */}
        <path d="M42 62 h56" stroke="var(--color-slate)" strokeWidth="2" strokeLinecap="round" />
        <path d="M38 62 h64" stroke="var(--color-stamp)" strokeWidth="2.5" strokeLinecap="round" transform="rotate(-2 70 62)" />
        <path d="M42 78 h46" stroke="var(--color-slate)" strokeWidth="2" strokeLinecap="round" />
        <path d="M42 94 h30" stroke="var(--color-slate)" strokeWidth="2" strokeLinecap="round" />
        {/* magnifier */}
        <circle cx="124" cy="66" r="22" stroke="var(--color-ink)" strokeWidth="3" fill="var(--color-paper)" fillOpacity="0.55" />
        <path d="M140 82 l16 16" stroke="var(--color-ink)" strokeWidth="4" strokeLinecap="round" />
        <path d="M114 66 h20" stroke="var(--color-stamp)" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }

  // keep
  return (
    <svg {...common}>
      {/* jar */}
      <path d="M62 38 h56 v56 a10 10 0 0 1 -10 10 h-36 a10 10 0 0 1 -10 -10 z" stroke="var(--color-ink)" strokeWidth="2.5" fill="var(--color-paper-light)" />
      <rect x="56" y="28" width="68" height="10" rx="4" stroke="var(--color-ink)" strokeWidth="2.5" fill="var(--color-paper-dim)" />
      {/* coins inside */}
      <ellipse cx="90" cy="88" rx="20" ry="6" stroke="var(--color-gold)" strokeWidth="2" fill="none" />
      <ellipse cx="90" cy="79" rx="20" ry="6" stroke="var(--color-gold)" strokeWidth="2" fill="var(--color-paper-light)" />
      <ellipse cx="90" cy="70" rx="20" ry="6" stroke="var(--color-gold)" strokeWidth="2" fill="var(--color-paper-light)" />
      {/* falling coin */}
      <circle cx="90" cy="14" r="9" stroke="var(--color-ledger)" strokeWidth="2.5" fill="var(--color-paper-light)" />
      <text x="90" y="18" textAnchor="middle" fontSize="10" fontFamily="var(--font-numeral)" fill="var(--color-ledger)">$</text>
      {/* motion dashes */}
      <path d="M90 26 v6 M90 36 v4" stroke="var(--color-ledger)" strokeWidth="2" strokeLinecap="round" />
      {/* sparkles */}
      <path d="M46 52 l3 3 m0 -3 l-3 3" stroke="var(--color-gold)" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M134 60 l3 3 m0 -3 l-3 3" stroke="var(--color-gold)" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
