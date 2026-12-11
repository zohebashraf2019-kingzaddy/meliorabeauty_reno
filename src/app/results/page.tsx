import PageHero from "@/components/PageHero";
import Gallery from "@/components/Gallery";
import BeforeAfter from "@/components/BeforeAfter";
import CTASection from "@/components/CTASection";
import { gallery, beforeAfter } from "@/data/gallery";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";
import {  } from "lucide-react";
import Instagram from "@/components/InstagramIcon";

export const metadata = pageMeta({
  title: "Results Gallery: Lash Lifts, Facials & More",
  description: "Real, unretouched Korean lash lift results and behind-the-scenes facial moments from Meliora Beauty in Reno, NV.",
  path: "/results",
  image: "/images/korean-lash-lift-result-1.jpg",
});

export default function Results() {
  return (
    <>
      <PageHero eyebrow="Results & Transformations" title="Real clients. Real results." intro="Every photo and video here comes from the Meliora treatment room, unretouched and clearly labeled." crumbs={[{ name: "Results", href: "/results" }]}>
        <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="btn-outline"><Instagram className="h-4 w-4" /> More on Instagram</a>
      </PageHero>
      <section className="container-site py-20 sm:py-28">
        {beforeAfter.length > 0 && (
          <div className="mb-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {beforeAfter.map((b) => <BeforeAfter key={b.id} before={b.before} after={b.after} label={`${b.label} · ${b.source}`} />)}
          </div>
        )}
        <Gallery items={gallery} />
        <p className="mt-10 rounded-2xl bg-sand/50 p-5 text-sm text-mocha">
          Individual results may vary depending on skin condition, treatment plan and other individual factors. Photos are shared with client permission and are not altered to change treatment outcomes.
        </p>
      </section>
      <CTASection />
    </>
  );
}
