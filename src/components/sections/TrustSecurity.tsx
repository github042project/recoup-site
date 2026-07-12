import { Container, Eyebrow } from "@/components/ui/Container";
import { TrustIcon } from "@/components/graphics/TrustIcon";

const claims: {
  icon: "eye" | "lock" | "approve" | "unlink";
  title: string;
  body: string;
}[] = [
  {
    icon: "eye",
    title: "Read-only access, always",
    body: "Recoup can see transactions and balances well enough to spot a recurring charge. It has no technical ability to move, withdraw, or transfer a single dollar — that's not a policy we follow, it's a permission we were never given.",
  },
  {
    icon: "lock",
    title: "AES-256 encryption, TLS in transit",
    body: "The same encryption standard used by major banking apps, both for data at rest and while it's moving between systems. Your bank login itself never touches Recoup's servers — you authenticate through your bank's own screen.",
  },
  {
    icon: "approve",
    title: "Nothing happens without your yes",
    body: "Every cancellation, downgrade, or negotiation is shown to you first, line by line. You approve each one individually. Say keep, and Recoup leaves it exactly alone.",
  },
  {
    icon: "unlink",
    title: "Unlink in one tap",
    body: "Disconnect your accounts from account settings any time. Access ends immediately, and nothing about the connection persists on our side.",
  },
];

export function TrustSecurity() {
  return (
    <section id="trust" className="py-20 sm:py-28">
      <Container>
        <div className="max-w-xl">
          <Eyebrow>Trust &amp; security</Eyebrow>
          <h2 className="mt-4 font-display text-4xl leading-[1.08] text-ink sm:text-[2.75rem]">
            Skepticism is the right instinct. Here&rsquo;s the actual setup.
          </h2>
        </div>

        <dl className="mt-14 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2">
          {claims.map((claim) => (
            <div key={claim.title} className="flex gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-paper-light text-ledger">
                <TrustIcon name={claim.icon} />
              </span>
              <div>
                <dt className="font-display text-lg text-ink">
                  {claim.title}
                </dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-slate">
                  {claim.body}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
