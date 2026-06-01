import type { Metadata } from "next";
import { PageHero } from "@/components/sections/ContentSections";
import { CTASection } from "@/components/sections/CTASection";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";
import { CONTACT_EMAIL, DISCOVERY_CALL_LINK, CONSULTATION_LINK } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Happy Llamas Advertising. Book a discovery call or request a consultation to build structured, strategic marketing for your business.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={site.contact.title}
        description={site.contact.description}
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <FadeIn>
              <div className="space-y-6">
                {site.cta.paragraphs.map((p) => (
                  <p key={p.slice(0, 40)} className="text-lg leading-relaxed text-muted">
                    {p}
                  </p>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="rounded-2xl border border-charcoal/8 bg-white/70 p-8 backdrop-blur-sm lg:p-10">
                <h2 className="font-display text-2xl font-semibold text-charcoal">
                  Start the Conversation
                </h2>
                <p className="mt-4 text-muted">
                  Choose how you&apos;d like to connect. We&apos;ll respond promptly
                  to discuss your marketing needs.
                </p>

                <div className="mt-8 flex flex-col gap-4">
                  <Button href={DISCOVERY_CALL_LINK} external className="w-full">
                    Book a Discovery Call
                  </Button>
                  <Button
                    href={CONSULTATION_LINK}
                    variant="secondary"
                    external
                    className="w-full"
                  >
                    Request a Consultation
                  </Button>
                </div>

                <div className="mt-10 border-t border-charcoal/8 pt-8">
                  <p className="text-sm font-semibold uppercase tracking-wider text-muted">
                    Email
                  </p>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="mt-2 inline-block text-lg font-medium text-sage transition-colors hover:text-sage-dark"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
