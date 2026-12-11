import Link from "next/link";
import PageHero from "@/components/PageHero";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Terms & Conditions", description: "Terms for using the Meliora Beauty website.", path: "/terms" });

export default function Terms() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms & Conditions" crumbs={[{ name: "Terms & Conditions", href: "/terms" }]} />
      <article className="container-site max-w-3xl space-y-6 py-20 leading-relaxed text-espresso/75">
        <p className="text-sm text-espresso/50">Draft for review by {site.legalName}.</p>
        <h2 className="font-serif text-3xl text-espresso">Website information</h2>
        <p>Service descriptions on this site are general information, not medical advice. Treatment suitability is determined during your consultation. Individual results vary.</p>
        <h2 className="font-serif text-3xl text-espresso">Pricing</h2>
        <p>Prices and durations are listed in good faith and may change. The price shown in Square at the time of booking applies.</p>
        <h2 className="font-serif text-3xl text-espresso">Appointments</h2>
        <p>Appointments are subject to our <Link href="/policies" className="underline">appointment policies</Link>, including cancellation and treatment-series terms.</p>
        <h2 className="font-serif text-3xl text-espresso">Third-party services</h2>
        <p>Booking, gift cards and product sales are provided by Square and GlyMed Plus under their own terms.</p>
        <h2 className="font-serif text-3xl text-espresso">Photography</h2>
        <p>Images on this website belong to {site.legalName} and are shared with client permission. Please do not reuse them without consent.</p>
      </article>
    </>
  );
}
