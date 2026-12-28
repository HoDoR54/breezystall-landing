import Link from "next/link";
import { FooterColumn, type FooterLink } from "./footer-column";
import { Logo } from "./logo";

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "How it works", href: "#how-it-works" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "FAQ", href: "#faq" },
      { label: "Request a demo", href: "#demo" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="w-full px-6 pb-10 pt-24 sm:px-12 sm:pt-32 lg:px-20">
        <div className="grid gap-12 md:grid-cols-[1.2fr_repeat(2,1fr)]">
          <div>
            <Link href="/#top" className="flex items-center gap-2.5">
              <Logo className="h-8 w-8" />
              <span className="font-serif text-2xl tracking-wide">BreezyStall</span>
            </Link>
            <p className="mt-4 max-w-xs text-base leading-7 text-muted">
              Chat-to-order for shops on Messenger, TikTok, Telegram and more.
            </p>
          </div>
          {columns.map((col) => (
            <FooterColumn key={col.title} title={col.title} links={col.links} />
          ))}
        </div>
        <div className="mt-16 border-t border-line pt-8 text-center">
          <p className="text-xs text-muted">
            © 2026 BreezyStall. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
