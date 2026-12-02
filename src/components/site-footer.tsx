import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type SiteFooterProps = {
  className?: string;
};

export function SiteFooter({ className }: SiteFooterProps) {
  return (
    <footer
      className={cn("mt-auto border-t border-border/80 bg-background", className)}
    >
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-2 px-6 py-10 text-sm text-foreground sm:px-8">
        <p>
          © {site.copyrightYear} {site.name}
        </p>
      </div>
    </footer>
  );
}
