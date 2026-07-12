import { Container } from "@/components/ui/Container";

/**
 * Full-width editorial photo band with a navy duotone treatment so the
 * photograph reads as part of the brand system rather than dropped-in stock.
 */
export function PhotoBand() {
  return (
    <section className="relative overflow-hidden bg-ink">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1800&q=60"
        alt="A hand signing a stack of paperwork with a fountain pen"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-90 grayscale"
      />
      <div aria-hidden className="absolute inset-0 bg-ink/85 mix-blend-multiply" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-ink/40" />
      <Container className="relative py-24 sm:py-32">
        <p className="max-w-2xl font-display text-3xl leading-[1.15] text-paper-light sm:text-4xl">
          You&rsquo;ve signed enough fine print.{" "}
          <span className="text-gold">We read it on the way out.</span>
        </p>
        <p className="mt-5 font-numeral text-xs uppercase tracking-[0.18em] text-paper-light/60">
          Every retention script, survived so you don&rsquo;t have to
        </p>
      </Container>
    </section>
  );
}
