import { PricingCard, type Tier } from "./pricing-card";
import { Reveal } from "./reveal";

const tiers: Tier[] = [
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

export function Pricing() {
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

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {tiers.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 0.1}>
              <PricingCard tier={tier} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
