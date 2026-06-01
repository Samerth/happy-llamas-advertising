import { site } from "@/content/site";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ValuesGrid() {
  return (
    <section className="gradient-section py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="What Guides Us"
            title="Our Values"
            align="center"
            className="mx-auto"
          />
        </FadeIn>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {site.values.map((value, i) => (
            <FadeIn key={value.title} delay={i * 0.08}>
              <Card className="h-full">
                <div className="mb-3 h-1 w-10 rounded-full bg-amber" />
                <h3 className="font-display text-xl font-semibold text-charcoal">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {value.description}
                </p>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
