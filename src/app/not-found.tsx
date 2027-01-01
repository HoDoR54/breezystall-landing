import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center sm:py-32">
      <p className="text-sm font-medium uppercase tracking-widest text-brand-400">
        Error 404
      </p>
      <h1 className="mt-4 font-serif text-5xl uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
        This page took a <em className="italic text-accent-300">wrong turn.</em>
      </h1>
      <p className="mt-8 max-w-lg text-lg leading-8 text-muted">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-md bg-foreground px-7 py-3.5 text-sm font-semibold text-background transition-colors hover:bg-foreground/90"
        >
          Back to home
        </Link>
        <Link
          href="/#demo"
          className="rounded-md border border-line bg-panel px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-brand-500/60 hover:text-brand-400"
        >
          Request a demo
        </Link>
      </div>
    </main>
  );
}
