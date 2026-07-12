import { Container, Eyebrow } from "@/components/ui/Container";
import { Money } from "@/components/ui/Money";
import { LeakChart } from "@/components/graphics/LeakChart";
import { problemItems } from "@/lib/data";

const monthlyTotal = problemItems.reduce((sum, item) => sum + item.amount, 0);

export function Problem() {
  return (
    <section className="bg-ink py-20 text-paper-light sm:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1fr] lg:gap-16">
          <div>
            <Eyebrow>
              <span className="text-paper-light/60">The problem</span>
            </Eyebrow>
            <h2 className="mt-4 font-display text-4xl leading-[1.08] sm:text-[2.75rem]">
              This isn&rsquo;t a rounding error. It&rsquo;s a second rent
              payment.
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-paper-light/70">
              The average household is running 11+ active subscriptions and
              spending over $200 a month on them &mdash; and most people,
              when asked to guess their own total, come in low. Not because
              they&rsquo;re careless. Because the charges are designed to be
              forgettable.
            </p>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-paper-light/50">
              Free trials that quietly convert. Annual renewals that hit
              once and vanish from memory. Family plans nobody re-checked
              since the divorce, the move, the gym you meant to cancel in
              January. None of it shows up until you go looking, line by
              line.
            </p>
            <LeakChart className="mt-8 max-w-md" />
          </div>

          <div className="rounded-xl border border-paper-light/15 bg-paper-light/[0.04] backdrop-blur-sm">
            <div className="border-b border-paper-light/15 px-5 py-4 sm:px-6">
              <p className="font-numeral text-[11px] uppercase tracking-[0.16em] text-paper-light/50">
                One real audit &middot; four line items nobody remembered
              </p>
            </div>
            <ul>
              {problemItems.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-4 border-b border-paper-light/10 px-5 py-4 last:border-b-0 sm:px-6"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-paper-light">
                      {item.merchant}
                    </p>
                    <p className="truncate text-xs text-paper-light/50">
                      {item.note}
                    </p>
                  </div>
                  <Money
                    value={item.amount}
                    className="shrink-0 text-sm text-paper-light/80"
                  />
                </li>
              ))}
            </ul>
            <div className="flex items-center justify-between px-5 py-4 sm:px-6">
              <p className="font-numeral text-xs uppercase tracking-[0.16em] text-paper-light/50">
                Monthly total
              </p>
              <Money
                value={monthlyTotal}
                className="text-xl font-semibold text-gold"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
