import { site } from "@/content/site";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LlamaMark } from "@/components/ui/Icons";

export function IntroSection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <FadeIn>
            <SectionHeading
              eyebrow="Who We Are"
              title="Senior-Level Expertise, Boutique Delivery"
            />
            <div className="mt-6 space-y-4 text-muted">
              {site.intro.paragraphs.map((p) => (
                <p key={p.slice(0, 40)} className="leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.15} direction="left">
            <div className="space-y-6 rounded-2xl border border-charcoal/8 bg-white/60 p-8 backdrop-blur-sm">
              <h3 className="font-display text-2xl font-semibold text-charcoal">
                {site.whySolo.title}
              </h3>
              {site.whySolo.paragraphs.map((p) => (
                <p key={p.slice(0, 40)} className="leading-relaxed text-muted">
                  {p}
                </p>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

export function WhyLlamasSection() {
  return (
    <section className="gradient-section py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <FadeIn direction="right" className="order-2 lg:order-1">
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-sage/15 blur-3xl" />
                <LlamaMark className="relative h-56 w-48 text-sage" />
              </div>
            </div>
          </FadeIn>

          <FadeIn className="order-1 lg:order-2">
            <SectionHeading
              eyebrow="Our Story"
              title={site.whyLlamas.title}
            />
            <div className="mt-6 space-y-4 text-muted">
              {site.whyLlamas.paragraphs.map((p) => (
                <p key={p.slice(0, 40)} className="leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
            <ul className="mt-6 space-y-2">
              {site.whyLlamas.traits.map((trait) => (
                <li
                  key={trait}
                  className="flex items-center gap-3 font-medium text-charcoal"
                >
                  <span className="h-2 w-2 rounded-full bg-amber" />
                  {trait}
                </li>
              ))}
            </ul>
            <p className="mt-6 font-display text-xl italic text-sage-dark">
              {site.whyLlamas.closing}
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

export function MissionVisionSection({ compact = false }: { compact?: boolean }) {
  return (
    <section className={compact ? "py-16" : "py-24"}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <FadeIn>
            <div className="h-full rounded-2xl border border-sage/20 bg-sage/5 p-8 lg:p-10">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-sage">
                Purpose
              </p>
              <h2 className="font-display text-3xl font-semibold text-charcoal">
                {site.mission.title}
              </h2>
              <p className="mt-4 leading-relaxed text-muted">{site.mission.body}</p>
              <p className="mt-4 font-medium text-charcoal">{site.mission.closing}</p>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="h-full rounded-2xl border border-amber/20 bg-amber/5 p-8 lg:p-10">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-amber">
                Direction
              </p>
              <h2 className="font-display text-3xl font-semibold text-charcoal">
                {site.vision.title}
              </h2>
              <p className="mt-4 leading-relaxed text-muted">{site.vision.body}</p>
              <p className="mt-4 font-medium text-charcoal">{site.vision.closing}</p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="gradient-hero border-b border-charcoal/5 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn>
          {eyebrow && (
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-sage">
              {eyebrow}
            </p>
          )}
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-tight text-charcoal sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {description && (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              {description}
            </p>
          )}
        </FadeIn>
      </div>
    </section>
  );
}
