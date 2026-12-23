import type { CmsStepItem } from "@/lib/cms";

import { Reveal } from "./reveal";
import { StepCard, type Step } from "./step-card";

const fallbackSteps: Step[] = [
  {
    title: "Connect your shop",
    description:
      "Link your chat channels, add your products and stock, and invite your staff with the right roles.",
  },
  {
    title: "Chats become order drafts",
    description:
      "Customers order in Burmese or mixed Burmese-English on Messenger, TikTok or Telegram. After a quiet period, the AI drafts the order.",
  },
  {
    title: "Confirm and run the shop",
    description:
      "Staff review, edit and confirm. Stock, orders and audit logs stay in sync from chat to delivery.",
  },
];

export function HowItWorks({
  steps,
}: {
  steps: CmsStepItem[] | null;
}) {
  const items: Step[] =
    steps && steps.length > 0
      ? steps.map((step) => ({
          title: step.title,
          description: step.description ?? "",
        }))
      : fallbackSteps;

  return (
    <section
      id="how-it-works"
      className="scroll-mt-16 border-t border-line bg-panel/80 backdrop-blur-sm"
    >
      <div className="w-full px-6 py-28 sm:px-12 sm:py-40 lg:px-20">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-4xl uppercase leading-tight sm:text-5xl">
              How it works
            </h2>
          </div>
        </Reveal>

        <div className="mx-auto mt-16 grid max-w-5xl gap-10 md:grid-cols-3 md:gap-8">
          {items.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.12}>
              <StepCard step={step} index={i} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <div className="mt-16 text-center">
            <a
              href="#pricing"
              className="inline-block rounded-md bg-foreground px-7 py-3.5 text-sm font-semibold text-background transition-colors hover:bg-foreground/90"
            >
              See plans
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
