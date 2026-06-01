import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services, getServiceBySlug } from "@/content/site";
import { PageHero } from "@/components/sections/ContentSections";
import { CTASection } from "@/components/sections/CTASection";
import { FadeIn } from "@/components/ui/FadeIn";
import { ServiceIcon } from "@/components/ui/Icons";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: service.title,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const related = services.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow="Service"
        title={service.title}
        description={service.shortDescription}
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <nav className="mb-10 text-sm text-muted">
            <Link href="/services" className="transition-colors hover:text-sage">
              Services
            </Link>
            <span className="mx-2">/</span>
            <span className="text-charcoal">{service.title}</span>
          </nav>

          <div className="grid gap-12 lg:grid-cols-3">
            <FadeIn className="lg:col-span-2">
              <div className="space-y-6 text-muted">
                {service.description.map((p) => (
                  <p key={p.slice(0, 50)} className="text-lg leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>

              {service.slug === "microsoft-training" && (
                <div className="mt-8 rounded-2xl border border-sage/20 bg-sage/5 p-6">
                  <p className="font-display text-lg font-semibold text-charcoal">
                    The result?
                  </p>
                  <ul className="mt-4 space-y-2">
                    {[
                      "Greater productivity.",
                      "Stronger internal alignment.",
                      "Higher professional standards across your organization.",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-charcoal"
                      >
                        <span className="h-2 w-2 rounded-full bg-sage" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="rounded-2xl border border-charcoal/8 bg-white/70 p-8 backdrop-blur-sm">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-sage/10 text-sage">
                  <ServiceIcon icon={service.icon} className="h-7 w-7" />
                </div>
                <h2 className="font-display text-xl font-semibold text-charcoal">
                  What We Deliver
                </h2>
                <ul className="mt-6 space-y-3">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-muted"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>

          {related.length > 0 && (
            <FadeIn className="mt-20">
              <h2 className="font-display text-2xl font-semibold text-charcoal">
                Related Services
              </h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {related.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="rounded-xl border border-charcoal/8 bg-white/60 p-5 transition-all hover:border-sage/30 hover:shadow-lg hover:shadow-sage/10"
                  >
                    <p className="font-display font-semibold text-charcoal">
                      {s.title}
                    </p>
                    <p className="mt-2 text-sm text-muted">{s.shortDescription}</p>
                  </Link>
                ))}
              </div>
            </FadeIn>
          )}
        </div>
      </section>

      <CTASection />
    </>
  );
}
