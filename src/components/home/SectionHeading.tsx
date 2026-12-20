import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type PagePath = "/services" | "/products" | "/gallery" | "/about" | "/contact";

export function SectionHeading({
  eyebrow,
  title,
  children,
  className,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("max-w-xl", className)}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-[2.1rem] sm:text-5xl">{title}</h2>
      {children && <div className="mt-4 text-foreground/80">{children}</div>}
    </div>
  );
}

export function ViewAllLink({ to, children }: { to: PagePath; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="group inline-flex items-center gap-2 border-b border-primary pb-1 text-[0.95rem] font-medium text-primary transition-colors hover:border-espresso hover:text-espresso"
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}
