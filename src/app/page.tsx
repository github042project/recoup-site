import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/ui/Container";
import { Dashboard } from "@/components/tracker/Dashboard";
import { FAQ } from "@/components/sections/FAQ";

export default function Home() {
  return (
    <div id="top">
      <Nav />
      <main>
        <section className="py-10 sm:py-14">
          <Container>
            <p className="font-numeral text-xs font-semibold uppercase tracking-[0.2em] text-stamp">
              Free &middot; no account &middot; stays in this browser
            </p>
            <h1 className="mt-4 max-w-2xl font-display text-4xl leading-[1.08] text-ink sm:text-5xl">
              Every subscription you&rsquo;re paying for, in one ledger.
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate">
              Add what you&rsquo;re paying for, watch the totals add up, and
              mark things canceled once you&rsquo;ve actually canceled them.
              No bank linking, no automated cancellations &mdash; just a
              clear, honest record you control.
            </p>
          </Container>
        </section>

        <section className="pb-20 sm:pb-28">
          <Container>
            <Dashboard />
          </Container>
        </section>

        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
