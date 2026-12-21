import Image from "next/image";

export function Logo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <Image
      src="/images/logo.png"
      alt="BreezyStall logo"
      width={32}
      height={32}
      className={`object-contain ${className}`}
    />
  );
}
