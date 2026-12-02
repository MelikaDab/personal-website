import Link from "next/link";

import type { ContentMeta } from "@/types/content";

type ContentLinksProps = {
  links: NonNullable<ContentMeta["links"]>;
};

export function ContentLinks({ links }: ContentLinksProps) {
  const items = [
    { href: links.live, label: "Live site" },
    { href: links.github, label: "Source" },
  ].filter((item): item is { href: string; label: string } =>
    Boolean(item.href),
  );

  if (items.length === 0) return null;

  return (
    <ul className="flex flex-wrap gap-4 text-sm">
      {items.map((item) => (
        <li key={item.label}>
          <Link
            href={item.href}
            className="text-foreground underline decoration-brand-plum/40 underline-offset-4 transition-colors hover:decoration-primary"
            target="_blank"
            rel="noreferrer"
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}