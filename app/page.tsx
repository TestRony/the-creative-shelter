import type { Metadata } from "next";
import { Hero } from "@/components/shell/Hero";
import { AboutSection, ExperienceSection, ServicesSection } from "@/components/editorial/Sections";
import { RoomsSection } from "@/components/projects/RoomsSection";
import { ContactSection } from "@/components/contact/ContactSection";
import { assetPath, site } from "@/content/site";

export const metadata: Metadata = {
  alternates: site.url ? { canonical: site.url } : undefined,
};

export default function Home() {
  const contactEndpoint = process.env.SHELTER_STATIC_EXPORT === "1" ? null : assetPath("/api/contact");

  return (
    <main id="main-content" tabIndex={-1}>
      <Hero />
      <AboutSection />
      <RoomsSection />
      <ServicesSection />
      <ExperienceSection />
      <ContactSection email={site.contact.email} socials={site.contact.socials} endpoint={contactEndpoint} />
    </main>
  );
}
