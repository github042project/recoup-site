import { Container, Eyebrow } from "@/components/ui/Container";
import { Money } from "@/components/ui/Money";

export function Pricing() {
  return (
    <section id="pricing" className="py-20 sm:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1fr] lg:gap-16">
          <div>
            <Eyebrow>Pricing</Eyebrow>
            <h2 className="mt-4 font-display text-4xl leading-[1.08] text-ink sm:text-[2.75rem]">
              We only win when you win.
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-slate">
              No monthly fee. No trial that quietly becomes a charge &mdash;
              that would be a little too on the nose for a company built to
              cancel those. Recoup makes money exactly once per fix, and
              only when that fix actually puts money back in your account.
            </p>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-slate">
              It&rsquo;s a single cut of one month&rsquo;s savings &mdash;
              not a percentage taken forever, not a recurring charge in
              disguise. Find nothing worth cutting, and you owe nothing.
            </p>
          </div>

          <div className="rounded-xl border border-ink bg-paper-light">
            <div className="border-b border-line px-6 py-4">
              <p className="font-numeral text-[11px] uppercase tracking-[0.16em] text-slate">
                Worked example &middot; one canceled subscription
              </p>
            </div>
            <div className="divide-y divide-line px-6">
              <div className="flex items-center justify-between py-4">
                <p className="text-ink">Savings Recoup found &amp; secured</p>
                <Money value={340} className="text-base text-ink" />
              </div>
              <div className="flex items-center justify-between py-4">
                <p className="text-ink">
                  Recoup&rsquo;s fee
                  <span className="block text-xs text-slate">
                    25% of one month&rsquo;s savings, charged once
                  </span>
                </p>
                <Money
                  value={-85}
                  signed
                  className="text-base text-stamp"
                />
              </div>
            </div>
            <div className="flex items-center justify-between border-t-2 border-ink px-6 py-5">
              <p className="font-display text-lg text-ink">You keep</p>
              <Money
                value={255}
                className="text-3xl font-semibold text-ledger"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
