import type { Metadata } from "next";
import { PageHero } from "@/components/sections/ContentSections";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { CTASection } from "@/components/sections/CTASection";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Strategic, hands-on marketing solutions from Happy Llamas Advertising — presentations, graphic design, web development, social media, events, and Microsoft training.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Expertise"
        title={site.servicesIntro.title}
        description={site.servicesIntro.paragraphs.join(" ")}
      />
      <ServicesGrid showHeading={false} />
      <CTASection />
    </>
  );
}
