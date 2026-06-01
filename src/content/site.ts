export type Service = {
  slug: string;
  title: string;
  shortDescription: string;
  description: string[];
  deliverables: string[];
  icon: string;
};

export const site = {
  name: "Happy Llamas Advertising",
  tagline: "Professional. Agile. Adaptable.",
  email: "alexandra.e.niculescu@gmail.com",

  hero: {
    headline: "Happy Llamas Advertising",
    subheadline:
      "A boutique marketing agency built to give small and growing businesses access to senior-level marketing expertise — without corporate layers, inflated budgets, or unnecessary complexity.",
    ctaPrimary: "Book a Discovery Call",
    ctaSecondary: "Request a Consultation",
  },

  intro: {
    paragraphs: [
      "With over 15 years of multinational experience across Europe and North America, including the manufacturing sector, we have led marketing initiatives in competitive, performance-driven environments. Our background spans brand strategy, digital campaigns, website development, SEO integration, product positioning, corporate communications, and structured go-to-market execution.",
      "After years inside large organizations, we chose the solo journey.",
    ],
  },

  whySolo: {
    title: "Why?",
    paragraphs: [
      "Because we saw talented founders and growing businesses trying to navigate increasingly complex markets — without access to strategic guidance. Big agencies were often too expensive or too distant. DIY marketing was overwhelming and inconsistent.",
      "So we built something different.",
      "A boutique model that is agile, personal, and deeply invested in every client. We move quickly. We adapt intelligently. And we deliver structured marketing that supports real business objectives — not just activity for activity's sake.",
    ],
  },

  whyLlamas: {
    title: "Why \"Happy Llamas\"?",
    paragraphs: [
      "Llamas are remarkably adaptable animals. They thrive in changing environments — from mountains to open plains — adjusting quickly while staying calm and steady.",
      "They are observant. Resilient. Forward-moving.",
      "And yes, they have personality.",
      "That's how we approach marketing.",
      "Markets shift. Platforms evolve. Competition grows.",
    ],
    traits: [
      "We adapt fast.",
      "We stay grounded.",
      "We move strategically.",
    ],
    closing:
      "Professional. Agile. Adaptable. Just like a very happy llama.",
  },

  mission: {
    title: "Our Mission",
    body: "To provide small and growing businesses with strategic, senior-level marketing expertise that is practical, measurable, and accessible — helping them compete confidently in complex markets.",
    closing: "We bring clarity to marketing, structure to ideas, and momentum to growth.",
  },

  vision: {
    title: "Our Vision",
    body: "To become a trusted boutique marketing partner for ambitious businesses across North America and beyond — known for agility, strategic thinking, and execution that delivers results.",
    closing:
      "We envision a landscape where small businesses operate with the confidence and clarity of large enterprises — while keeping their authenticity and entrepreneurial spirit.",
  },

  values: [
    {
      title: "Adaptability",
      description:
        "We respond quickly to change without losing strategic direction.",
    },
    {
      title: "Strategic Clarity",
      description:
        "Every project has purpose. Every deliverable supports a defined objective.",
    },
    {
      title: "Partnership",
      description:
        "We work closely with our clients — collaboratively, transparently, and long-term.",
    },
    {
      title: "Results with Integrity",
      description:
        "We combine creativity with measurable performance. No fluff. No overpromising.",
    },
    {
      title: "Professionalism with Personality",
      description:
        "Disciplined, structured, and human. Marketing should feel clear — not chaotic.",
    },
  ],

  cta: {
    title: "Ready to Move Forward?",
    paragraphs: [
      "If your business is growing — or ready to — we'd love to help you build marketing that feels structured, strategic, and sustainable.",
      "Let's simplify your marketing, strengthen your positioning, and create momentum that lasts.",
      "Let's build something steady. And maybe even a little happy.",
    ],
    primary: "Book a Discovery Call",
    secondary: "Request a Consultation",
  },

  servicesIntro: {
    title: "Our Services",
    paragraphs: [
      "At Happy Llamas Advertising, we provide strategic, hands-on marketing solutions designed for small and growing businesses that want clarity, consistency, and measurable results.",
      "As a boutique agency, we work closely with every client — combining senior-level strategy with practical execution.",
    ],
  },

  contact: {
    title: "Let's Connect",
    description:
      "Ready to simplify your marketing, strengthen your positioning, and create momentum that lasts? Reach out and let's start the conversation.",
  },
};

export const services: Service[] = [
  {
    slug: "presentations",
    title: "PowerPoint & Business Presentations",
    shortDescription:
      "Powerful, polished presentations that communicate clearly and convert confidently.",
    description: [
      "We design powerful, polished presentations that communicate clearly and convert confidently.",
      "Whether you need investor pitch decks, corporate presentations, sales presentations, training decks, or conference presentations — we transform complex information into visually engaging, brand-aligned storytelling that leaves a lasting impression.",
    ],
    deliverables: [
      "Investor pitch decks",
      "Corporate presentations",
      "Sales presentations",
      "Training decks",
      "Conference presentations",
    ],
    icon: "presentation",
  },
  {
    slug: "graphic-design",
    title: "Graphic Design & Brand Materials",
    shortDescription:
      "Clean, professional, and cohesive visual assets that make strong brands remembered.",
    description: [
      "Strong brands are remembered.",
      "We create clean, professional, and cohesive visual assets that balance creativity with strategic messaging — so your visuals work as hard as you do.",
    ],
    deliverables: [
      "Brand identity elements",
      "Marketing collateral",
      "Brochures & flyers",
      "Corporate templates",
      "Event materials",
      "Digital assets",
    ],
    icon: "palette",
  },
  {
    slug: "web-seo",
    title: "Website Development & SEO Integration",
    shortDescription:
      "Modern, conversion-focused websites with SEO integrated from day one.",
    description: [
      "Your website is your digital headquarters.",
      "We build modern, user-friendly websites that are strategically structured, conversion-focused, mobile-optimized, and SEO-integrated from day one.",
      "We don't just build websites — we integrate foundational SEO strategies to improve visibility, organic reach, and long-term discoverability. From messaging architecture to keyword positioning, we ensure your site works for growth.",
    ],
    deliverables: [
      "Strategically structured websites",
      "Conversion-focused design",
      "Mobile optimization",
      "SEO integration from day one",
      "Messaging architecture",
      "Keyword positioning",
    ],
    icon: "globe",
  },
  {
    slug: "social-media",
    title: "Social Media Content & Strategy",
    shortDescription:
      "Consistent, intentional visibility that positions your brand with clarity and authority.",
    description: [
      "Visibility requires consistency and intention.",
      "Our focus is not just posting — it's positioning your brand with clarity and authority while building meaningful engagement.",
    ],
    deliverables: [
      "Content planning & calendars",
      "Branded visuals",
      "Caption writing",
      "Campaign strategy",
      "Platform optimization",
    ],
    icon: "share",
  },
  {
    slug: "events",
    title: "Events & Marketing Support",
    shortDescription:
      "Powerful brand moments — from concept to execution.",
    description: [
      "Whether internal or client-facing, events are powerful brand moments.",
      "From concept to execution, we ensure your event aligns with your broader business objectives.",
    ],
    deliverables: [
      "Event branding",
      "Presentation development",
      "Marketing collateral",
      "Promotional strategy",
      "On-site visual materials",
    ],
    icon: "calendar",
  },
  {
    slug: "microsoft-training",
    title: "Operational Excellence: Microsoft Training",
    shortDescription:
      "Comprehensive Microsoft ecosystem training that drives immediate application.",
    description: [
      "Through certified Microsoft trainers, we deliver comprehensive training programs across the full Microsoft ecosystem — designed to help teams work smarter, faster, and more collaboratively.",
      "Our sessions can be tailored for beginner, intermediate, or advanced users, and structured around your organization's real workflows — not generic tutorials.",
      "Whether your team needs to improve presentation standards, optimize data reporting, strengthen collaboration, or streamline internal processes, we provide practical, hands-on training that drives immediate application.",
    ],
    deliverables: [
      "PowerPoint",
      "Excel",
      "Word",
      "Outlook",
      "Teams",
      "SharePoint",
      "OneDrive",
      "Microsoft 365",
      "Other Microsoft business tools",
    ],
    icon: "training",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
