export interface Tier {
  name: string;
  description: string;
  features: string[];
  highlighted: boolean;
  recommended?: boolean;
}

export function PricingCard({ tier }: { tier: Tier }) {
  return (
    <div
      className={`flex flex-col rounded-lg border p-7 transition-all duration-300 hover:-translate-y-1 ${
        tier.highlighted
          ? "border-brand-500/60 bg-panel-2"
          : "border-line bg-panel"
      }`}
    >
      {tier.recommended && (
        <span className="mb-3 w-fit rounded-full border border-accent-400/50 px-2.5 py-0.5 text-xs font-medium uppercase tracking-wider text-accent-300">
          Recommended
        </span>
      )}
      <h3 className="font-serif text-2xl">{tier.name}</h3>
      <p className="mt-1 text-base text-muted">{tier.description}</p>
      <ul className="mt-6 flex-1 space-y-3">
        {tier.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5 text-base text-foreground/90">
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-400" />
            {feature}
          </li>
        ))}
      </ul>
    </div>
  );
}
