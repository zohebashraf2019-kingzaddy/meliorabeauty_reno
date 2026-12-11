import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-site flex min-h-[80vh] flex-col items-center justify-center pt-24 text-center">
      <p className="eyebrow">404</p>
      <h1 className="display mt-6 text-6xl sm:text-7xl">This page is still in pursuit of better.</h1>
      <p className="mt-6 text-espresso/60">The page you&apos;re looking for doesn&apos;t exist.</p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">Back Home</Link>
        <Link href="/services" className="btn-outline">View Services</Link>
      </div>
    </section>
  );
}
