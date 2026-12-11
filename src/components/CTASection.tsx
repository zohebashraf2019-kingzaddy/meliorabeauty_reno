import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import Reveal from "./Reveal";
import { site } from "@/data/site";

export default function CTASection({ title = "Begin your pursuit of better.", body = "Book online in minutes, or call the studio and Cassandra will help you choose the right treatment." }: { title?: string; body?: string }) {
  return (
    <section className="container-site py-24 sm:py-32">
      <Reveal className="relative overflow-hidden rounded-[40px] bg-mocha text-ivory grain">
        <div className="absolute inset-y-0 right-0 hidden w-2/5 lg:block">
          <Image src="/images/hydrojelly-mask-treatment.jpg" alt="" fill sizes="40vw" className="object-cover opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-r from-mocha via-mocha/40 to-transparent" />
        </div>
        <div className="relative max-w-2xl px-8 py-16 sm:px-14 sm:py-20">
          <p className="eyebrow !text-nude">Meliora Beauty · Reno</p>
          <h2 className="display mt-5 text-5xl sm:text-6xl">{title}</h2>
          <p className="mt-6 text-lg text-ivory/75">{body}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={site.booking} target="_blank" rel="noopener noreferrer" className="btn bg-ivory text-espresso hover:bg-sand">Book Your Experience <ArrowUpRight className="h-4 w-4" /></a>
            <a href={site.phoneHref} className="btn-light"><Phone className="h-4 w-4" /> {site.phone}</a>
            <Link href="/new-clients" className="btn-light">New Client Guide</Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
