"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export function HeroVisual({
  desktopImageUrl,
  mobileImageUrl,
}: {
  desktopImageUrl?: string | null;
  mobileImageUrl?: string | null;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const desktopRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const wrap = wrapRef.current;
      if (!wrap) return;
      const section = wrap.closest("section");
      const rect = section?.getBoundingClientRect() ?? wrap.getBoundingClientRect();
      const height = section?.offsetHeight ?? window.innerHeight;
      const p = Math.min(1, Math.max(0, -rect.top / height));
      const drift =
        window.innerWidth < 768 ? p * window.innerWidth * 0.9 : 0;

      if (desktopRef.current) {
        desktopRef.current.style.transform = `translate3d(${-drift}px, 0, 0)`;
      }
      if (phoneRef.current) {
        phoneRef.current.style.transform = `translate3d(${drift}px, 0, 0)`;
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={wrapRef} className="relative mt-10 pb-16 sm:mt-0 sm:pb-20">
      {desktopImageUrl && (
        <div ref={desktopRef} className="will-change-transform">
          <Image
            src={desktopImageUrl}
            alt="BreezyStall dashboard on desktop"
            width={1280}
            height={720}
            priority
            className="w-full rounded-2xl border-2 border-white/20"
          />
        </div>
      )}
      {mobileImageUrl && (
        <div
          ref={phoneRef}
          className="absolute bottom-12 right-2 w-28 will-change-transform sm:bottom-14 sm:right-6 sm:w-56 lg:w-64"
        >
          <div className="hero-float">
            <Image
              src={mobileImageUrl}
              alt="BreezyStall app on a phone"
              width={576}
              height={1280}
              className="aspect-[9/20] w-full rounded-2xl border-2 border-white/20 object-cover shadow-2xl shadow-black/60"
            />
          </div>
        </div>
      )}
    </div>
  );
}
