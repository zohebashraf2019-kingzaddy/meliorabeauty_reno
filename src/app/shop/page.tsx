import { ArrowUpRight, Droplet, FlaskConical, Sun, Sparkles, Leaf, Shield, Waves, Clock, Heart, Layers } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Shop GlyMed Plus Professional Skincare",
  description: "Shop professional GlyMed Plus skincare through Meliora Beauty's official online store, recommended by Reno esthetician Cassandra Marquez.",
  path: "/shop",
});

const cats = [
  { icon: Droplet, name: "Cleansers" }, { icon: FlaskConical, name: "Serums" }, { icon: Waves, name: "Moisturizers" },
  { icon: Layers, name: "Exfoliants" }, { icon: Leaf, name: "Masks" }, { icon: Sun, name: "Sun Protection" },
  { icon: Sparkles, name: "Acne-Prone Skin" }, { icon: Droplet, name: "Hydration" }, { icon: Clock, name: "Healthy Aging" }, { icon: Shield, name: "Sensitive Skin" },
];

export default function Shop() {
  return (
    <>
      <PageHero eyebrow="GlyMed Plus · Official Meliora Store" title="Professional Skincare. Beautiful Results Beyond the Treatment Room." intro="Continue your skincare journey at home with professional GlyMed Plus products. Discover targeted solutions that complement your in-studio treatments and support your personalized routine." crumbs={[{ name: "Shop Skincare", href: "/shop" }]} image="/images/hydrojelly-mask-treatment.jpg">
        <a href={site.shop} target="_blank" rel="noopener noreferrer" className="btn-primary">Shop Now <ArrowUpRight className="h-4 w-4" /></a>
      </PageHero>
      <section className="container-site py-20 sm:py-28">
        <Reveal><h2 className="display text-4xl sm:text-5xl">Shop by need</h2><p className="mt-3 text-espresso/60">Every category opens Meliora Beauty&apos;s official GlyMed Plus storefront, where you&apos;ll find current products, pricing and availability.</p></Reveal>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {cats.map(({ icon: Icon, name }, i) => (
            <Reveal key={name} delay={(i % 5) * 0.05}>
              <a href={site.shop} target="_blank" rel="noopener noreferrer" className="card group flex h-full flex-col justify-between p-6 transition hover:-translate-y-1 hover:border-gold">
                <Icon className="h-6 w-6 text-gold" aria-hidden />
                <span className="mt-10 flex items-center justify-between font-serif text-2xl">{name} <ArrowUpRight className="h-4 w-4 opacity-0 transition group-hover:opacity-100" /></span>
              </a>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-16 grid items-center gap-8 rounded-[32px] bg-espresso p-10 text-ivory sm:p-14 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Heart className="h-7 w-7 text-gold" />
            <p className="display mt-6 text-4xl sm:text-5xl">Not sure which products are right for your skin?</p>
            <p className="mt-4 text-ivory/70">Ask Cassandra for personalized recommendations at your next appointment, or reach out anytime.</p>
          </div>
          <div className="flex flex-col gap-3">
            <a href={site.phoneHref} className="btn-gold">Call {site.phone}</a>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="btn-light">Message on Instagram</a>
          </div>
        </Reveal>
      </section>
      <CTASection />
    </>
  );
}
