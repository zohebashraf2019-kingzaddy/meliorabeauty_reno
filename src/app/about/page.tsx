import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, GraduationCap, HeartHandshake, Sparkles } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Cassandra Marquez, Advanced Esthetician",
  description: "Meet Cassandra Marquez, founder of Meliora Beauty and licensed advanced esthetician in Reno, NV, and her philosophy: the pursuit of better.",
  path: "/about",
});

const values = [
  { icon: Sparkles, title: "Results-driven luxury", body: "Quality services that feel indulgent and deliver visible, honest results, from facials to waxing to lashes." },
  { icon: GraduationCap, title: "Always learning", body: "Ongoing professional training in new techniques, products and advanced protocols, so every client benefits." },
  { icon: HeartHandshake, title: "Genuine care", body: "Relaxed, beautiful and taken care of, no matter the service. Even an upper-lip wax." },
];

export default function About() {
  return (
    <>
      <section className="relative overflow-hidden bg-sand/40 pb-24 pt-32 sm:pt-40">
        <div className="container-site grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Breadcrumbs items={[{ name: "About Cassandra", href: "/about" }]} />
            <p className="eyebrow mt-8">Meet the Woman Behind Meliora</p>
            <h1 className="display mt-6 text-6xl sm:text-7xl lg:text-8xl">Cassandra <span className="italic text-mocha">Marquez</span></h1>
            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-espresso/60">Founder &amp; Licensed Advanced Esthetician</p>
            <div className="mt-10 space-y-5 text-lg leading-relaxed text-espresso/75">
              <p>Hello, beautiful people! I&apos;m Cassandra Marquez, the founder of Meliora Beauty and a licensed advanced esthetician with a genuine passion for helping others feel confident, beautiful and cared for.</p>
              <p>My journey into the beauty industry began after spending a decade working as a pharmacy technician. Although that career taught me the importance of precision, care and attention to detail, I discovered that my true passion was helping people feel their best through skincare and beauty.</p>
              <p>Throughout my esthetics career, I&apos;ve gained valuable experience working in day spas, independent beauty spaces and professional salons before pursuing my dream of opening my own business.</p>
            </div>
          </div>
          <div className="lg:col-span-6">
            <Reveal className="relative mx-auto aspect-[4/5] max-w-lg overflow-hidden rounded-[240px_240px_32px_32px] border-[12px] border-ivory shadow-2xl shadow-mocha/20">
              <Image src="/images/cassandra-marquez.jpg" alt="Portrait of Cassandra Marquez, founder of Meliora Beauty" fill priority sizes="(min-width:1024px) 42vw, 92vw" className="object-cover object-top" />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="container-site py-24 sm:py-32">
        <div className="mx-auto max-w-3xl space-y-6 text-lg leading-relaxed text-espresso/75">
          <Reveal>
            <p className="display text-4xl !leading-tight text-espresso sm:text-5xl">
              “Meliora was created around a philosophy that means so much to me: <em className="text-mocha">the pursuit of better.</em>”
            </p>
          </Reveal>
          <Reveal delay={0.05}><p>To me, that means continually growing, learning, refining my craft, and providing every client with the highest quality of personalized care.</p></Reveal>
          <Reveal delay={0.05}><p>Whether you&apos;re visiting for an advanced facial, a lash treatment or a simple waxing appointment, my goal is to make you feel comfortable, relaxed, valued and confident in your own skin.</p></Reveal>
          <Reveal delay={0.05}><p>I&apos;m passionate about continuing education and regularly invest in professional training, new treatment techniques, skincare products and advanced protocols to better serve my clients.</p></Reveal>
          <Reveal delay={0.05}><p>Outside the treatment room, I&apos;m a proud mother of two wonderful children and a fur baby. I love spending time with my family, hiking, and game nights with the people closest to me.</p></Reveal>
          <Reveal delay={0.05}><p>Thank you for being part of my journey. I look forward to welcoming you into Meliora Beauty and helping you discover your own pursuit of better.</p></Reveal>
          <Reveal delay={0.05} className="pt-6">
            <p className="text-base text-espresso/60">With love,</p>
            <p className="mt-2 font-serif text-6xl italic text-mocha">Cassandra</p>
            <p className="mt-2 text-sm uppercase tracking-[0.2em] text-espresso/55">Founder, Meliora Beauty</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-espresso py-24 text-ivory sm:py-32">
        <div className="container-site">
          <SectionHeading eyebrow="What guides every appointment" title="Provider. Educator. Human." light />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {values.map(({ icon: Icon, title, body }, i) => (
              <Reveal key={title} delay={i * 0.08} className="rounded-[28px] border border-ivory/10 p-8">
                <Icon className="h-7 w-7 text-gold" />
                <p className="mt-8 font-serif text-3xl">{title}</p>
                <p className="mt-3 leading-relaxed text-ivory/65">{body}</p>
              </Reveal>
            ))}
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[28px]"><Image src="/images/facial-massage.jpg" alt="Cassandra performing a facial" fill sizes="(min-width:768px) 45vw, 92vw" className="object-cover" /></Reveal>
            <Reveal delay={0.1} className="relative aspect-[4/3] overflow-hidden rounded-[28px]"><Image src="/images/advanced-skin-tool.jpg" alt="Hands-on facial sculpting technique" fill sizes="(min-width:768px) 45vw, 92vw" className="object-cover" /></Reveal>
          </div>
          <Reveal className="mt-12 flex flex-wrap gap-3">
            <a href={site.booking} target="_blank" rel="noopener noreferrer" className="btn-gold">Book with Cassandra <ArrowUpRight className="h-4 w-4" /></a>
            <Link href="/services" className="btn-light">Explore Treatments</Link>
          </Reveal>
        </div>
      </section>
      <CTASection />
    </>
  );
}
