export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-5xl px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 text-xs font-numeral font-semibold uppercase tracking-[0.18em] text-slate">
      <span className="h-px w-8 bg-slate/50" aria-hidden />
      {children}
    </div>
  );
}
