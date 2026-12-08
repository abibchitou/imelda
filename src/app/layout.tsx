import type { Metadata, Viewport } from "next";
import { MotionProvider } from "@/components/animations/MotionProvider";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/layout/Footer";
import { siteConfig } from "@/data/site-config";
import "@fontsource-variable/manrope/index.css";
import "@fontsource/cormorant-garamond/latin-400.css";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-400-italic.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#F3F0EB",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "Imelda BATAMOUSSI — Scénariste · Autrice",
    template: "%s | Imelda BATAMOUSSI",
  },
  description:
    "Portfolio professionnel d'Imelda BATAMOUSSI, scénariste béninoise formée à l'ISMA (bourse Netflix). Cinéma, séries, animation, podcasts et photographie narrative.",
  keywords: [
    "Imelda BATAMOUSSI",
    "scénariste béninoise",
    "autrice",
    "ISMA",
    "cinéma béninois",
    "scénario",
    "série",
    "podcast",
    "photographie narrative",
  ],
  authors: [{ name: "Imelda BATAMOUSSI" }],
  openGraph: {
    title: "Imelda BATAMOUSSI — Scénariste · Autrice",
    description: siteConfig.tagline,
    url: siteConfig.siteUrl,
    siteName: "Imelda BATAMOUSSI",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Imelda BATAMOUSSI — Scénariste · Autrice",
    description: siteConfig.tagline,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Imelda BATAMOUSSI",
  jobTitle: "Scénariste",
  url: siteConfig.siteUrl,
  sameAs: siteConfig.socials.map((s) => s.href).filter(Boolean),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-paper font-sans text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-[0.2em] focus:text-paper"
        >
          Aller au contenu
        </a>
        <MotionProvider>
          <Navbar />
          <main id="contenu" className="min-h-screen">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
