import { DISCOVERY_CALL_LINK, CONSULTATION_LINK } from "@/lib/constants";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";

export function CTASection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn>
          <div className="relative overflow-hidden rounded-[2rem] bg-charcoal px-8 py-16 text-center sm:px-16">
            <div className="absolute -left-10 top-0 h-40 w-40 rounded-full bg-sage/20 blur-3xl" />
            <div className="absolute -right-10 bottom-0 h-40 w-40 rounded-full bg-amber/20 blur-3xl" />

            <div className="relative">
              <h2 className="font-display text-3xl font-semibold text-cream sm:text-4xl lg:text-5xl">
                {site.cta.title}
              </h2>
              <div className="mx-auto mt-6 max-w-2xl space-y-4 text-cream/75">
                {site.cta.paragraphs.map((p) => (
                  <p key={p} className="leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button href={DISCOVERY_CALL_LINK} external>
                  {site.cta.primary}
                </Button>
                <Button href={CONSULTATION_LINK} variant="secondary" external>
                  {site.cta.secondary}
                </Button>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
