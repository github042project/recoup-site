import { Container } from "@/components/ui/Container";

const columns = [
  {
    title: "Product",
    links: [
      { label: "How it works", href: "#how-it-works" },
      { label: "Pricing", href: "#pricing" },
      { label: "Trust & security", href: "#trust" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Press", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms of service", href: "#" },
      { label: "Privacy policy", href: "#" },
      { label: "Data & security", href: "#trust" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line py-14">
      <Container>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <p className="font-display text-xl font-semibold text-ink">
              Recoup
            </p>
            <p className="mt-3 max-w-[22ch] text-sm text-slate">
              We find the subscriptions you forgot, and we don&rsquo;t get
              paid unless canceling them saves you money.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <p className="font-numeral text-xs uppercase tracking-[0.16em] text-slate">
                {col.title}
              </p>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-ink/80 transition hover:text-ink"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs text-slate sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Recoup. All rights reserved.</p>
          <p>Recoup Financial Technologies, Inc. is not a bank.</p>
        </div>
      </Container>
    </footer>
  );
}
