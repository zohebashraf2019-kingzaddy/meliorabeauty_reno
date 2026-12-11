import Link from "next/link";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label="Meliora Beauty, home" className="group flex flex-col leading-none">
      <span className={`font-serif text-[26px] font-medium tracking-[0.22em] sm:text-[28px] ${light ? "text-ivory" : "text-espresso"}`}>
        MELIORA
      </span>
      <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.5em] text-gold">Beauty · Reno</span>
    </Link>
  );
}
