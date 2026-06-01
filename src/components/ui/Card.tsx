import { cn } from "@/lib/utils";

type CardProps = {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
};

export function Card({ children, className, hover = true }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-charcoal/8 bg-white/70 p-6 shadow-sm backdrop-blur-sm",
        hover &&
          "transition-all duration-300 hover:-translate-y-1 hover:border-sage/30 hover:shadow-lg hover:shadow-sage/10",
        className
      )}
    >
      {children}
    </div>
  );
}
