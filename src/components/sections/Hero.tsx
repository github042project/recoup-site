import { Container } from "@/components/ui/Container";
import { LedgerDemo } from "@/components/ledger/LedgerDemo";

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-16 pt-10 sm:pb-24 sm:pt-14">
      {/* faint ledger-paper ruling behind the hero */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(180deg, transparent, transparent 31px, rgba(22,35,61,0.05) 31px, rgba(22,35,61,0.05) 32px)",
          maskImage: "linear-gradient(180deg, black 60%, transparent)",
          WebkitMaskImage: "linear-gradient(180deg, black 60%, transparent)",
        }}
      />
      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
          <div>
            <p className="font-numeral text-xs font-semibold uppercase tracking-[0.2em] text-stamp">
              No fee unless we save you money
            </p>
            <h1 className="mt-4 font-display text-[2.6rem] leading-[1.05] text-ink sm:text-6xl sm:leading-[1.03]">
              You&rsquo;re paying for things you forgot you signed up for.
              <span className="block text-ink-soft">We find them. We cancel them.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate">
              Recoup audits your accounts for every recurring charge, then
              negotiates, downgrades, or cancels the ones you don&rsquo;t
              need &mdash; including the ones companies make deliberately
              hard to quit. We only get paid a cut of what we actually save
              you.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#pricing"
                className="rounded-full bg-stamp px-6 py-3.5 text-sm font-semibold text-paper-light shadow-[0_10px_24px_-10px_rgba(179,55,43,0.55)] transition hover:bg-stamp-dark"
              >
                Find what I&rsquo;m wasting
              </a>
              <a
                href="#how-it-works"
                className="text-sm font-medium text-ink underline decoration-line underline-offset-4 transition hover:decoration-ink"
              >
                See how it works
              </a>
            </div>
            <p className="mt-6 font-numeral text-xs text-slate">
              Read-only bank access &middot; can&rsquo;t move your money &middot; cancel anytime
            </p>
          </div>

          <div>
            <LedgerDemo />
            <p className="mt-3 text-center text-xs text-slate sm:text-left">
              A real example, run on a fictional account &mdash; tap the button.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
