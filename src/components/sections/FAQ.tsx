import { Container, Eyebrow } from "@/components/ui/Container";
import { faqs } from "@/lib/data";

export function FAQ() {
  return (
    <section id="faq" className="py-20 sm:py-28">
      <Container>
        <div className="max-w-xl">
          <Eyebrow>Questions people actually ask</Eyebrow>
          <h2 className="mt-4 font-display text-4xl leading-[1.08] text-ink sm:text-[2.75rem]">
            Straight answers, not corporate hedging.
          </h2>
        </div>

        <div className="mt-12 border-t border-line">
          {faqs.map((item) => (
            <details key={item.q} className="group border-b border-line py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6">
                <span className="font-display text-lg text-ink">
                  {item.q}
                </span>
                <span
                  aria-hidden
                  className="shrink-0 font-numeral text-2xl leading-none text-slate transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-slate">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
