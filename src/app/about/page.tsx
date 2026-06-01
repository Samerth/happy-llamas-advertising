import type { Metadata } from "next";
import {
  PageHero,
  IntroSection,
  WhyLlamasSection,
  MissionVisionSection,
} from "@/components/sections/ContentSections";
import { ValuesGrid } from "@/components/sections/ValuesGrid";
import { CTASection } from "@/components/sections/CTASection";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Happy Llamas Advertising — a boutique marketing agency with 15+ years of multinational experience, built for agile, personal, and strategic client partnerships.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Built Different. Built for You."
        description={site.intro.paragraphs[0]}
      />
      <IntroSection />
      <WhyLlamasSection />
      <MissionVisionSection />
      <ValuesGrid />
      <CTASection />
    </>
  );
}
