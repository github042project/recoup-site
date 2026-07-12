import { Container, Eyebrow } from "@/components/ui/Container";
import { StepArt } from "@/components/graphics/StepArt";

const steps: {
  number: string;
  art: "link" | "audit" | "keep";
  title: string;
  body: string;
}[] = [
  {
    number: "01",
    art: "link",
    title: "Link your accounts",
    body: "Connect your bank or card through your own bank's secure login. Recoup gets read-only access to transactions — enough to spot recurring charges, nothing more. Takes about two minutes.",
  },
  {
    number: "02",
    art: "audit",
    title: "Recoup audits, then acts",
    body: "We scan months of transaction history for every recurring charge, flag the ones worth cutting, and fight for the fix — negotiating a better rate, downgrading a plan, or canceling outright, hold music and retention scripts included.",
  },
  {
    number: "03",
    art: "keep",
    title: "You keep the difference",
    body: "You approve each action before it happens. When something actually saves you money, we take a small cut of one month's savings. Nothing saved means nothing owed.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28">
      <Container>
        <Eyebrow>How it works</Eyebrow>
        <h2 className="mt-4 max-w-xl font-display text-4xl leading-[1.08] text-ink sm:text-[2.75rem]">
          Three steps. No calls for you to make.
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8">
          {steps.map((step) => (
            <div key={step.number} className="border-t-2 border-ink pt-5">
              <div className="flex items-start justify-between gap-4">
                <span className="font-numeral text-sm text-stamp">
                  {step.number}
                </span>
                <StepArt variant={step.art} className="max-w-[130px] sm:max-w-[150px]" />
              </div>
              <h3 className="mt-3 font-display text-xl text-ink">
                {step.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-slate">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
