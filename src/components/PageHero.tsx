import Image from "next/image";
import Breadcrumbs from "./Breadcrumbs";

export default function PageHero({
  eyebrow,
  title,
  intro,
  image,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  image?: string;
  crumbs: { name: string; href: string }[];
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-sand/40 pt-32 sm:pt-40">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-nude/25 blur-3xl" />
      <div className="container-site relative grid items-end gap-12 pb-16 lg:grid-cols-12 lg:pb-24">
        <div className={image ? "lg:col-span-7" : "lg:col-span-10"}>
          <Breadcrumbs items={crumbs} />
          <p className="eyebrow mb-6 mt-8">{eyebrow}</p>
          <h1 className="display text-5xl sm:text-6xl lg:text-7xl xl:text-[5.5rem]">{title}</h1>
          {intro && <p className="mt-8 max-w-2xl text-lg leading-relaxed text-espresso/70">{intro}</p>}
          {children && <div className="mt-10 flex flex-wrap gap-3">{children}</div>}
        </div>
        {image && (
          <div className="relative lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-full border-[10px] border-ivory shadow-2xl shadow-mocha/10">
              <Image src={image} alt="" fill priority sizes="(min-width:1024px) 38vw, 90vw" className="object-cover" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
