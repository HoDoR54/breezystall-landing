"use client";

import { useEffect, useState } from "react";
import type { MouseEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Logo } from "./logo";
import { navLinks as links } from "./nav-links";

// TODO: point auth links at the shop-facing app URL when it exists.
const LOGIN_URL = "/login";

const linkClass =
  "text-sm text-muted transition-colors hover:text-brand-400";

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [pendingScroll, setPendingScroll] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  // Section anchors only exist on the home page. Off it, remember the target
  // and scroll once navigation lands — the URL never carries the hash.
  const scrollToSection = (hash: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setOpen(false);

    if (pathname === "/") {
      document.querySelector(hash)?.scrollIntoView();
      return;
    }

    setPendingScroll(hash);
    router.push("/");
  };

  const sectionHref = (hash: string) =>
    pathname === "/" ? hash : "/";

  useEffect(() => {
    if (pathname !== "/" || pendingScroll === null) return;

    const hash = pendingScroll;
    let attempts = 0;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;

    const tryScroll = () => {
      if (cancelled) return;
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView();
        setPendingScroll(null);
      } else if (++attempts < 30) {
        timer = setTimeout(tryScroll, 100);
      } else {
        setPendingScroll(null);
      }
    };

    tryScroll();
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [pathname, pendingScroll]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = links
      .map((link) => document.querySelector(link.href))
      .filter((el): el is Element => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-line bg-background/75 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="flex h-16 w-full items-center justify-between px-6 sm:px-12 lg:px-20">
        <div className="flex items-center gap-10">
          <Link
            href="/#top"
            className="flex items-center gap-2.5"
            onClick={(e) => {
              if (pathname !== "/") return;
              e.preventDefault();
              setOpen(false);
              document
                .getElementById("top")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <Logo className="h-7 w-7" />
            <span className="font-serif text-xl tracking-wide">BreezyStall</span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={sectionHref(link.href)}
                onClick={scrollToSection(link.href)}
                className={
                  active === link.href
                    ? "text-sm font-medium text-foreground transition-colors hover:text-brand-400"
                    : linkClass
                }
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-8 md:flex">
          <a
            href={sectionHref("#demo")}
            onClick={scrollToSection("#demo")}
            className={linkClass}
          >
            Contact
          </a>
          <a href={LOGIN_URL} className={linkClass}>
            Login
          </a>
        </div>

        <button
          type="button"
          className="rounded-md p-2 text-foreground md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-line/60 bg-background px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={sectionHref(link.href)}
                onClick={scrollToSection(link.href)}
                className={`rounded-md px-3 py-2 text-sm hover:bg-panel hover:text-brand-400 ${
                  active === link.href
                    ? "font-medium text-foreground"
                    : "text-muted"
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={sectionHref("#demo")}
              onClick={scrollToSection("#demo")}
              className="rounded-md px-3 py-2 text-sm text-muted hover:bg-panel hover:text-brand-400"
            >
              Contact
            </a>
            <a
              href={LOGIN_URL}
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-2 text-sm text-muted hover:bg-panel hover:text-brand-400"
            >
              Login
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
