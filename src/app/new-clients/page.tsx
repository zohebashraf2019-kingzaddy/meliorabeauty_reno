import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";
import { getService, formatPrice, formatDuration } from "@/data/services";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "New Clients: What to Expect",
  description: "New to Meliora Beauty? Learn what to expect, how booking works, and why the First-Time Client Signature Facial is the perfect start.",
  path: "/new-clients",
});

const steps = [
  ["Explore our treatments", "Browse the service menu or use the treatment finder to see what fits your goals."],
  ["Select your service", "Not sure? The First-Time Client Signature Facial is designed for exactly that."],
  ["Book through Square", "Choose a time that works for you. Square handles confirmations and any deposit."],
  ["Consultation & intake", "We'll talk through your skin, history, routine and goals before we begin."],
  ["Enjoy your treatment", "Relax while your treatment is customized to your skin on the day."],
  ["Aftercare & home care", "Leave with professional aftercare and personalized product recommendations."],
];

export default function NewClients() {
  const f = getService("first-time-signature-facial")!;
  return (
    <>
      <PageHero eyebrow="New Clients" title="Your Beauty Journey Begins Here." intro="Here's exactly what to expect, from booking to aftercare." image="/images/signature-facial.jpg" crumbs={[{ name: "New Clients", href: "/new-clients" }]}>
        <a href={f.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">Book Your First Facial <ArrowUpRight className="h-4 w-4" /></a>
      </PageHero>
      <section className="container-site py-20 sm:py-28">
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={(i % 3) * 0.06} className="card p-8">
              <p className="font-serif text-6xl font-light italic text-gold">0{i + 1}</p>
              <p className="mt-6 font-serif text-3xl">{t}</p>
              <p className="mt-3 leading-relaxed text-espresso/65">{d}</p>
            </Reveal>
          ))}
        </ol>
      </section>
      <section className="bg-espresso py-24 text-ivory sm:py-32">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[32px]">
            <Image src="/images/facial-massage.jpg" alt="First-time client facial" fill sizes="(min-width:1024px) 45vw, 92vw" className="object-cover" />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow !text-nude">Recommended starting point</p>
            <h2 className="display mt-5 text-5xl sm:text-6xl">{f.name}</h2>
            <p className="mt-4 font-serif text-3xl text-nude">{formatPrice(f.price)} · {formatDuration(f.duration)}</p>
            <ul className="mt-8 space-y-4 text-ivory/75">
              <li><strong className="text-ivory">A 10–15 minute consultation</strong> about your skin history, concerns and goals.</li>
              <li><strong className="text-ivory">A customized treatment</strong> with cleansing, exfoliation, extractions when appropriate, mask and massage.</li>
              <li><strong className="text-ivory">Your skincare goals, mapped</strong> with a plan for future visits if you'd like one.</li>
              <li><strong className="text-ivory">Personalized home-care recommendations</strong> to keep results going.</li>
            </ul>
            <a href={f.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-gold mt-10">Book Your First Facial <ArrowUpRight className="h-4 w-4" /></a>
          </Reveal>
        </div>
      </section>
      <section className="container-site py-20">
        <Reveal className="grid gap-6 md:grid-cols-3">
          {[
            ["Before you arrive", "Arrive on time with a clean face if possible. For lash services, skip mascara and eye makeup."],
            ["Just you, please", "To keep the studio calm and private, extra guests and children aren't able to join appointments."],
            ["Know the policies", <>Please review our <Link href="/policies" className="underline">cancellation and booking policies</Link> before your visit.</>],
          ].map(([t, d]) => (
            <div key={t as string} className="rounded-[28px] bg-sand/50 p-8"><p className="font-serif text-2xl">{t}</p><p className="mt-3 text-espresso/65">{d}</p></div>
          ))}
        </Reveal>
        <p className="mt-8 text-sm text-espresso/55">Questions first? Call <a href={site.phoneHref} className="underline">{site.phone}</a>.</p>
      </section>
      <CTASection />
    </>
  );
}
