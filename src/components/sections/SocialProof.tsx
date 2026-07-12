import { Container, Eyebrow } from "@/components/ui/Container";
import { Money } from "@/components/ui/Money";
import { testimonials } from "@/lib/data";

export function SocialProof() {
  return (
    <section className="border-y border-line bg-paper-dim/40 py-20 sm:py-28">
      <Container>
        <Eyebrow>What people got back</Eyebrow>
        <h2 className="mt-4 max-w-xl font-display text-4xl leading-[1.08] text-ink sm:text-[2.75rem]">
          Real accounts. Real amounts. Names changed, receipts not.
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex h-full flex-col justify-between rounded-xl border border-line bg-paper-light p-6"
            >
              <blockquote className="text-[15px] leading-relaxed text-ink">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 border-t border-line pt-4">
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={t.avatar}
                    alt={`Portrait of ${t.name}`}
                    width={44}
                    height={44}
                    loading="lazy"
                    className="h-11 w-11 shrink-0 rounded-full border border-line object-cover saturate-[0.85]"
                  />
                  <div className="min-w-0">
                    <p className="font-medium text-ink">{t.name}</p>
                    <p className="truncate text-xs text-slate">{t.role}</p>
                  </div>
                </div>
                <p className="mt-3 font-numeral text-sm text-ledger">
                  <Money value={t.saved} decimals={0} /> reclaimed{" "}
                  <span className="text-slate">&middot; {t.period}</span>
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
