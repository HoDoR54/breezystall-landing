import Image from "next/image";

export function HeroVisual() {
  return (
    <div className="relative pb-16 sm:pb-20">
      <Image
        src="/images/desktop.jpg"
        alt="BreezyStall dashboard on desktop"
        width={1280}
        height={720}
        priority
        className="w-full rounded-2xl border-2 border-white/20"
      />
      <div className="hero-float absolute bottom-0 right-2 w-36 sm:right-6 sm:w-56 lg:w-64">
        <Image
          src="/images/phone.jpg"
          alt="BreezyStall app on a phone"
          width={576}
          height={1280}
          className="aspect-[9/20] w-full rounded-2xl border-2 border-white/20 object-cover shadow-2xl shadow-black/60"
        />
      </div>
    </div>
  );
}
