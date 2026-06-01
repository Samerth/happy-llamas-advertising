import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
  external?: boolean;
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  external,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2";

  const variants = {
    primary:
      "bg-sage text-white shadow-lg shadow-sage/25 hover:bg-sage-dark hover:shadow-sage/40 hover:-translate-y-0.5",
    secondary:
      "bg-amber text-charcoal shadow-lg shadow-amber/25 hover:bg-amber-light hover:-translate-y-0.5",
    outline:
      "border-2 border-charcoal/15 bg-white/60 text-charcoal backdrop-blur-sm hover:border-sage hover:bg-white hover:text-sage-dark",
  };

  const classes = cn(base, variants[variant], className);

  if (external || href.startsWith("mailto:")) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
