export const CONTACT_EMAIL = "alexandra.e.niculescu@gmail.com";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
] as const;

export function mailtoLink(subject: string) {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
}

export const DISCOVERY_CALL_LINK = mailtoLink(
  "Discovery Call - Happy Llamas Advertising"
);

export const CONSULTATION_LINK = mailtoLink(
  "Consultation Request - Happy Llamas Advertising"
);
