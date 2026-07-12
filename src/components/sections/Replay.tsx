import { Container, Eyebrow } from "@/components/ui/Container";
import { CancellationReplay } from "@/components/ledger/CancellationReplay";

export function Replay() {
  return (
    <section className="border-y border-line bg-paper-dim/40 py-20 sm:py-28">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.9fr_1fr] lg:gap-16">
          <div>
            <Eyebrow>The part you never see</Eyebrow>
            <h2 className="mt-4 font-display text-4xl leading-[1.08] text-ink sm:text-[2.75rem]">
              Watch a cancellation actually happen.
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-slate">
              Retention scripts are written to outlast your patience. Our
              agent doesn&rsquo;t have patience to lose &mdash; it declines
              the counter-offers, cites the rules that apply, and doesn&rsquo;t
              hang up until there&rsquo;s a confirmation number.
            </p>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-slate">
              This replay is condensed from a real session. Every
              cancellation ends the same way: in writing, with a
              confirmation number you can see in your ledger.
            </p>
          </div>
          <CancellationReplay />
        </div>
      </Container>
    </section>
  );
}
