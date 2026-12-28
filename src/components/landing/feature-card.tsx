export interface Feature {
  title: string;
  description: string;
}

export function FeatureCard({ feature }: { feature: Feature }) {
  return (
    <div className="h-full bg-panel p-8 transition-colors hover:bg-panel-2 sm:p-10">
      <h3 className="text-lg font-medium text-foreground">{feature.title}</h3>
      <p className="mt-3 text-base leading-7 text-muted">
        {feature.description}
      </p>
    </div>
  );
}
