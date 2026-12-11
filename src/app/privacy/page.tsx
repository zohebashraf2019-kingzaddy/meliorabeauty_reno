import PageHero from "@/components/PageHero";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Privacy Policy", description: "How Meliora Beauty handles information submitted through this website.", path: "/privacy" });

export default function Privacy() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" crumbs={[{ name: "Privacy Policy", href: "/privacy" }]} />
      <article className="container-site max-w-3xl space-y-6 py-20 leading-relaxed text-espresso/75">
        <p className="text-sm text-espresso/50">Draft for review by {site.legalName}.</p>
        <h2 className="font-serif text-3xl text-espresso">Information we collect</h2>
        <p>When you use our contact form, we collect the name, email, phone number, service interest and message you choose to share, solely to respond to your inquiry. Please do not submit medical or sensitive health information through the form.</p>
        <h2 className="font-serif text-3xl text-espresso">Bookings, payments and purchases</h2>
        <p>Appointments and gift cards are handled by Square, and skincare purchases by GlyMed Plus. This website does not collect or store payment card information. Those services&apos; own privacy policies apply when you use them.</p>
        <h2 className="font-serif text-3xl text-espresso">How we use information</h2>
        <p>We use your information only to reply to you and provide the services you request. We do not sell your personal information.</p>
        <h2 className="font-serif text-3xl text-espresso">Contact</h2>
        <p>Questions about privacy? Call {site.phone} or visit us at {site.address.street}, {site.address.city}, {site.address.region} {site.address.postalCode}.</p>
      </article>
    </>
  );
}
