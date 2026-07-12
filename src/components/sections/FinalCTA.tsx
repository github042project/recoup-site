import { Container } from "@/components/ui/Container";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-paper-light sm:py-28">
      {/* oversized watermark stamp */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 top-1/2 hidden -translate-y-1/2 rotate-[-12deg] select-none rounded-[10px_18px_12px_20px] border-4 border-paper-light/[0.07] px-8 py-3 font-display text-6xl font-semibold uppercase tracking-[0.18em] text-paper-light/[0.07] lg:block"
      >
        Reclaimed
      </div>
      <Container className="relative flex flex-col items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-lg">
          <h2 className="font-display text-4xl leading-[1.08] sm:text-5xl">
            Go find out what you&rsquo;re actually paying for.
          </h2>
          <p className="mt-4 text-lg text-paper-light/70">
            Two minutes to link an account. No fee unless something comes
            back to you.
          </p>
        </div>
        <a
          href="#run-audit"
          className="shrink-0 rounded-full bg-stamp px-7 py-4 text-base font-semibold text-paper-light shadow-[0_10px_28px_-8px_rgba(179,55,43,0.6)] transition hover:bg-stamp-dark"
        >
          Run my audit
        </a>
      </Container>
    </section>
  );
}
