import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import ServiceDirectory from "@/components/ServiceDirectory";
import TreatmentFinder from "@/components/TreatmentFinder";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Service Menu & Pricing",
  description: `All ${services.length} Meliora Beauty treatments in Reno with prices, durations and direct online booking: facials, ProCell, BioRePeel, lash lifts, extensions and waxing.`,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="The Service Menu" title="Every treatment, one tap from booking." intro={`Browse all ${services.length} services with pricing and durations. Each Book button opens that exact treatment in Square, so there's no scrolling through a long menu.`} crumbs={[{ name: "Services", href: "/services" }]}>
        <a href={site.booking} target="_blank" rel="noopener noreferrer" className="btn-primary">Open Booking Portal <ArrowUpRight className="h-4 w-4" /></a>
        <Link href="#finder" className="btn-outline">Help Me Choose</Link>
      </PageHero>
      <section className="container-site py-16 sm:py-24">
        <ServiceDirectory />
      </section>
      <section id="finder" className="scroll-mt-24 bg-espresso py-24 text-ivory grain relative">
        <div className="container-site relative">
          <SectionHeading eyebrow="Treatment Finder" title="Find Your Perfect Treatment." intro="Choose a goal to see treatments worth exploring." light />
          <div className="mt-14"><TreatmentFinder /></div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
