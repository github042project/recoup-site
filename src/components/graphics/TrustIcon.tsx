type TrustIconProps = {
  name: "eye" | "lock" | "approve" | "unlink";
};

/** Small stroke icons for the Trust & Security claims. */
export function TrustIcon({ name }: TrustIconProps) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-5 w-5",
    "aria-hidden": true as const,
  };

  switch (name) {
    case "eye":
      return (
        <svg {...common}>
          <path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case "lock":
      return (
        <svg {...common}>
          <rect x="5" y="10.5" width="14" height="9.5" rx="2" />
          <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
          <path d="M12 14.5v2" />
        </svg>
      );
    case "approve":
      return (
        <svg {...common}>
          <path d="M4 5.5h10M4 10h7M4 14.5h5" />
          <path d="M13.5 15.5l2.5 2.5 4.5-5" />
        </svg>
      );
    case "unlink":
      return (
        <svg {...common}>
          <path d="M9 6.5L7.5 5a3.5 3.5 0 0 0-5 5L4 11.5" />
          <path d="M15 17.5l1.5 1.5a3.5 3.5 0 0 0 5-5L20 12.5" />
          <path d="M8.5 8.5l-2-2M15.5 15.5l2 2" opacity="0" />
          <path d="M14 4l-1 3M20 10l-3 1M4 14l3-1M10 20l1-3" />
        </svg>
      );
  }
}
