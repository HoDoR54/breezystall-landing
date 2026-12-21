export interface FaqItem {
  q: string;
  a: string;
}

export function FaqEntry({
  faq,
  open,
  onToggle,
}: {
  faq: FaqItem;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div className={`bg-panel px-6 py-5 transition-colors ${open ? "bg-panel-2" : ""}`}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full cursor-pointer items-center justify-between gap-4 text-left font-medium text-foreground transition-colors hover:text-brand-400"
      >
        {faq.q}
        <span
          className={`text-accent-400 transition-transform ${open ? "rotate-45" : ""}`}
        >
          +
        </span>
      </button>
      {open && <p className="mt-3 text-base leading-7 text-muted">{faq.a}</p>}
    </div>
  );
}
