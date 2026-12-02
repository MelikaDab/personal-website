import { cn } from "@/lib/utils";

type PageIntroProps = {
  title: string;
  description?: string;
  className?: string;
};

export function PageIntro({ title, description, className }: PageIntroProps) {
  return (
    <header className={cn("space-y-3", className)}>
      <h1 className="font-heading text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
        {title}
      </h1>
      {description ? (
        <p className="max-w-prose text-pretty text-lg leading-relaxed text-brand-gray">
          {description}
        </p>
      ) : null}
    </header>
  );
}
