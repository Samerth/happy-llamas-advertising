import Link from "next/link";
import { site, services } from "@/content/site";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceIcon } from "@/components/ui/Icons";

type ServicesGridProps = {
  limit?: number;
  showHeading?: boolean;
};

export function ServicesGrid({ limit, showHeading = true }: ServicesGridProps) {
  const items = limit ? services.slice(0, limit) : services;

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {showHeading && (
          <FadeIn>
            <SectionHeading
              eyebrow="What We Do"
              title={site.servicesIntro.title}
              description={site.servicesIntro.paragraphs[0]}
            />
          </FadeIn>
        )}

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((service, i) => (
            <FadeIn key={service.slug} delay={i * 0.08}>
              <Link href={`/services/${service.slug}`} className="group block h-full">
                <Card className="flex h-full flex-col">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-sage/10 text-sage">
                    <ServiceIcon icon={service.icon} className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-charcoal">
                    {service.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {service.shortDescription}
                  </p>
                  <span className="mt-6 inline-flex items-center text-sm font-semibold text-sage transition-colors group-hover:text-sage-dark">
                    Learn more
                    <svg
                      className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </span>
                </Card>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
