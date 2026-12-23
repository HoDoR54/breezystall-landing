import type { CmsHome } from "@/lib/cms";

import { HeroReveal } from "./hero-reveal";
import { HeroVisual } from "./hero-visual";

export function Hero({ home }: { home: CmsHome | null }) {
  return (
    <section className="flex min-h-[100svh] items-center pt-16">
      <div className="grid w-full gap-16 px-6 py-24 sm:px-12 sm:py-32 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-24 lg:px-20">
        <div>
          <HeroReveal>
            <h1 className="font-serif text-5xl uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              {home?.headline ?? "Chat orders,"}
              <br />
              <em className="italic text-accent-300">
                {home?.headlineAccent ?? "ready to confirm."}
              </em>
            </h1>
          </HeroReveal>
          <HeroReveal delay={0.15}>
            <p className="mt-8 max-w-lg text-lg leading-8 text-muted">
              {home?.subheadline ??
                "BreezyStall reads your shop's chats in Burmese or mixed Burmese-English, drafts the order, and updates stock when staff confirm."}
            </p>
          </HeroReveal>
          <HeroReveal delay={0.3}>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#demo"
                className="rounded-md bg-foreground px-7 py-3.5 text-sm font-semibold text-background transition-colors hover:bg-foreground/90"
              >
                Request a demo
              </a>
              <a
                href="#features"
                className="rounded-md border border-line bg-panel px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-brand-500/60 hover:text-brand-400"
              >
                See features
              </a>
            </div>
          </HeroReveal>
        </div>

        <HeroReveal delay={0.2} y={40}>
          <HeroVisual
            desktopImageUrl={home?.desktopImageUrl ?? null}
            mobileImageUrl={home?.mobileImageUrl ?? null}
          />
        </HeroReveal>
      </div>
    </section>
  );
}
