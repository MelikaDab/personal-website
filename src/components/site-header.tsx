import Link from "next/link";

import { nav } from "@/lib/site";
import { cn } from "@/lib/utils";

type SiteHeaderProps = {
  className?: string;
};

export function SiteHeader({ className }: SiteHeaderProps) {
  return (
    <header
      className={cn(
        "border-b border-border/80 bg-background/90 backdrop-blur-sm",
        className,
      )}
    >
      <div className="mx-auto flex w-full max-w-3xl items-baseline justify-between gap-8 px-6 py-6 sm:px-8">
        <Link
          href="/"
          className="font-heading text-lg tracking-tight text-foreground transition-opacity hover:opacity-80"
        >
          home
        </Link>
        <nav aria-label="Primary" className="flex flex-wrap justify-end gap-x-5 gap-y-2">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-foreground underline decoration-transparent underline-offset-4 transition-[color,text-decoration-color] hover:decoration-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
