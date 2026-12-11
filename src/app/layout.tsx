import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/300-italic.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource-variable/manrope";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/data/site";
import { businessJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Meliora Beauty | Luxury Facials & Advanced Esthetics in Reno, NV",
    template: "%s | Meliora Beauty Reno",
  },
  description: site.description,
  applicationName: site.displayName,
  keywords: [
    "luxury facials Reno NV",
    "advanced esthetician Reno",
    "ProCell Microchanneling Reno",
    "BioRePeel Reno Nevada",
    "Korean Lash Lift Reno",
    "eyelash extensions Reno",
    "Brazilian waxing Reno",
    "GlyMed Plus skincare Reno",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.displayName,
    locale: "en_US",
    title: "Meliora Beauty | The Pursuit of Better",
    description: site.description,
    images: [{ url: "/images/korean-lash-lift-result-1.jpg" }],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#FAF7F2" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd()) }} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
