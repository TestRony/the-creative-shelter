import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/manrope";
import "@fontsource-variable/caveat";
import "./globals.css";
import { MotionPreferencesBootstrap } from "@/components/animals/MotionPreferencesBootstrap";
import { MotionProvider } from "@/components/animals/MotionProvider";
import { CatCursor } from "@/components/animals/CatCursor";
import { Atmosphere } from "@/components/shell/Atmosphere";
import { Footer } from "@/components/shell/Footer";
import { Navigation } from "@/components/shell/Navigation";
import { RouteTransition } from "@/components/shell/RouteTransition";
import { assetPath, site } from "@/content/site";

const url = site.url ? new URL(site.url) : undefined;

export const metadata: Metadata = {
  metadataBase: url,
  title: { default: `${site.name} — Graphic Design Portfolio`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    title: `${site.name} — Graphic Design Portfolio`,
    siteName: site.name,
    description: site.description,
    url,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
  },
  icons: { icon: assetPath("/shelter-icon.svg") },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const designer = site.designer.name !== "Your Name" ? {
    "@type": "Person",
    name: site.designer.name,
    jobTitle: "Graphic Designer",
    sameAs: site.contact.socials.map(({ href }) => href),
  } : undefined;

  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    description: site.description,
    url: url?.href,
    author: designer,
  };

  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <MotionPreferencesBootstrap />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
        <a className="skip-link" href="#main-content">Skip to content</a>
        <MotionProvider>
          <Navigation />
          {children}
          <Footer />
          <Atmosphere />
          <CatCursor />
          <RouteTransition />
        </MotionProvider>
      </body>
    </html>
  );
}
