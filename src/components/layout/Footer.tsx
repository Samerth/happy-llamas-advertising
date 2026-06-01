import Link from "next/link";
import { CONTACT_EMAIL, NAV_LINKS } from "@/lib/constants";
import { services } from "@/content/site";
import { LlamaMark } from "@/components/ui/Icons";

export function Footer() {
  return (
    <footer className="border-t border-charcoal/8 bg-charcoal text-cream">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3">
            <LlamaMark className="h-10 w-9 text-sage-light" />
            <div>
              <p className="font-display text-xl font-semibold">Happy Llamas</p>
              <p className="text-sm text-cream/60">Advertising</p>
            </div>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/70">
            Boutique marketing expertise for small and growing businesses.
            Professional. Agile. Adaptable.
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-4 inline-block text-sm text-amber-light transition-colors hover:text-amber"
          >
            {CONTACT_EMAIL}
          </a>
        </div>

        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-cream/50">
            Navigation
          </p>
          <ul className="space-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-cream/70 transition-colors hover:text-cream"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-cream/50">
            Services
          </p>
          <ul className="space-y-2">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="text-sm text-cream/70 transition-colors hover:text-cream"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-sm text-cream/50 sm:flex-row lg:px-8">
          <p>&copy; {new Date().getFullYear()} Happy Llamas Advertising. All rights reserved.</p>
          <p>Professional. Agile. Adaptable.</p>
        </div>
      </div>
    </footer>
  );
}
