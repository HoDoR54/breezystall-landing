import type { CmsPlan } from "@/lib/cms";

import { PricingCard, type Tier } from "./pricing-card";
import { Reveal } from "./reveal";

const fallbackTiers: Tier[] = [
  {
    name: "Starter",
    description: "For a single shop getting started.",
    features: [
      "1 chat channel",
      "AI order drafts",
      "Staff review and confirm",
      "Product catalog and stock sync",
      "Email support",
    ],
    highlighted: false,
  },
  {
    name: "Growth",
    description: "For busy shops that need more control.",
    features: [
      "Multiple chat channels",
      "Multiple staff accounts",
      "Role-based permissions",
      "Audit logs",
      "Product aliases and matching",
      "Priority support",
    ],
    highlighted: true,
    recommended: true,
  },
  {
    name: "Pro",
    description: "For multi-shop owners and growing teams.",
    features: [
      "Unlimited staff accounts",
      "Everything in Growth",
      "Multi-shop management",
      "API access",
      "Sales analytics",
      "Dedicated onboarding",
    ],
    highlighted: false,
  },
];

function centerRecommended(tiers: Tier[]): Tier[] {
  const index = tiers.findIndex((tier) => tier.recommended);
  if (index === -1) return tiers;

  const recommended = tiers[index];
  const rest = tiers.filter((_, i) => i !== index);
  const middle = Math.floor(tiers.length / 2);

  return [...rest.slice(0, middle), recommended, ...rest.slice(middle)];
}

export function Pricing({ plans }: { plans: CmsPlan[] | null }) {
  const tiers: Tier[] = centerRecommended(
    plans && plans.length > 0
      ? plans.map((plan) => ({
          name: plan.name,
          description: plan.description ?? "",
          features: plan.features,
          highlighted: plan.isRecommended,
          recommended: plan.isRecommended,
        }))
      : fallbackTiers
  );

  return (
    <section id="pricing" className="scroll-mt-16 border-t border-line">
      <div className="w-full px-6 py-28 sm:px-12 sm:py-40 lg:px-20">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-4xl uppercase leading-tight sm:text-5xl">
              Plans and pricing
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-muted">
              Every plan starts with a free demo. Pricing is quoted in Kyat
              during onboarding, and you can change plans anytime.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 flex flex-wrap justify-center gap-6">
          {tiers.map((tier, i) => (
            <Reveal
              key={tier.name}
              delay={i * 0.1}
              className={
                tiers.length === 1
                  ? "w-full sm:max-w-md"
                  : "w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
              }
            >
              <PricingCard tier={tier} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
