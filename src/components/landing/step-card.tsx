export interface Step {
  title: string;
  description: string;
}

export function StepCard({ step, index }: { step: Step; index: number }) {
  return (
    <div className="border-t border-line pt-6">
      <p className="text-sm font-medium text-accent-400/80">Step {index + 1}</p>
      <h3 className="mt-3 font-medium text-foreground">{step.title}</h3>
      <p className="mt-2 text-base leading-7 text-muted">{step.description}</p>
    </div>
  );
}
