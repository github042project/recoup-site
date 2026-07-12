import { Container } from "@/components/ui/Container";

const links = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#trust", label: "Trust & security" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export function Nav() {
  return (
    <header className="border-b border-line/70">
      <Container className="flex items-center justify-between py-5">
        <a href="#top" className="flex items-center gap-2.5 font-display text-xl font-semibold tracking-tight text-ink">
          <svg
            aria-hidden
            viewBox="0 0 32 32"
            className="h-8 w-8 -rotate-6"
          >
            <circle cx="16" cy="16" r="14" fill="none" stroke="var(--color-stamp)" strokeWidth="2" strokeDasharray="3.5 2.5" />
            <circle cx="16" cy="16" r="10" fill="none" stroke="var(--color-stamp)" strokeWidth="1.2" />
            <text
              x="16"
              y="21"
              textAnchor="middle"
              fontSize="13"
              fontWeight="600"
              fill="var(--color-stamp)"
              style={{ fontFamily: "var(--font-display), Georgia, serif" }}
            >
              R
            </text>
          </svg>
          Recoup
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-slate transition hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="#pricing"
          className="rounded-full border border-ink px-4 py-2.5 text-sm font-medium text-ink transition hover:bg-ink hover:text-paper-light"
        >
          Get started
        </a>
      </Container>
    </header>
  );
}
