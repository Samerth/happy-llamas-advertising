import { DISCOVERY_CALL_LINK, CONSULTATION_LINK } from "@/lib/constants";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { LlamaMark } from "@/components/ui/Icons";

export function Hero() {
  return (
    <section className="gradient-hero relative overflow-hidden">
      <div className="absolute -right-20 top-10 h-72 w-72 rounded-full bg-sage/10 blur-3xl" />
      <div className="absolute -left-10 bottom-0 h-64 w-64 rounded-full bg-amber/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2 lg:px-8 lg:py-32">
        <FadeIn>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-sage">
            Boutique Marketing Agency
          </p>
          <h1 className="font-display text-5xl font-semibold leading-[1.05] text-charcoal sm:text-6xl lg:text-7xl">
            {site.hero.headline}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            {site.hero.subheadline}
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button href={DISCOVERY_CALL_LINK} external>
              {site.hero.ctaPrimary}
            </Button>
            <Button href={CONSULTATION_LINK} variant="outline" external>
              {site.hero.ctaSecondary}
            </Button>
          </div>
        </FadeIn>

        <FadeIn delay={0.2} direction="left" className="flex justify-center lg:justify-end">
          <div className="relative">
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-sage/20 to-amber/20 blur-2xl" />
            <div className="relative flex aspect-square w-full max-w-md items-center justify-center rounded-[2rem] border border-charcoal/8 bg-white/50 p-12 backdrop-blur-sm">
              <LlamaMark className="h-48 w-40 text-sage" />
              <p className="absolute bottom-8 text-center font-display text-lg italic text-charcoal/60">
                {site.tagline}
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
