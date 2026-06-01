import { Hero } from "@/components/sections/Hero";
import {
  IntroSection,
  WhyLlamasSection,
  MissionVisionSection,
} from "@/components/sections/ContentSections";
import { ValuesGrid } from "@/components/sections/ValuesGrid";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { CTASection } from "@/components/sections/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <IntroSection />
      <WhyLlamasSection />
      <MissionVisionSection compact />
      <ValuesGrid />
      <ServicesGrid limit={6} />
      <CTASection />
    </>
  );
}
