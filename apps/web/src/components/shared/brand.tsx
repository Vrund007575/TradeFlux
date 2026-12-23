import Image from "next/image";
export function Brand({ href = "#top" }: { href?: string }) {
  return (
    <a
      href={href}
      aria-label="TradeFlux home"
      className="inline-flex min-h-11 items-center gap-2 text-[1.5rem] font-bold tracking-[-0.05em] text-navy"
    >
      <Image src="/brand.svg" width={36} height={36} unoptimized alt="" />
      TradeFlux
    </a>
  );
}
