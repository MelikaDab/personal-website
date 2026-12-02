import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import {
  collectionBasePath,
  formatContentDate,
} from "@/lib/content";
import { cn } from "@/lib/utils";
import type { ContentCollection, ContentEntry } from "@/types/content";

type ContentIndexProps = {
  collection: ContentCollection;
  items: ContentEntry[];
};

export function ContentIndex({ collection, items }: ContentIndexProps) {
  const basePath = collectionBasePath[collection];

  if (items.length === 0) {
    return (
      <p className="text-brand-taupe">
        Nothing here yet — add an MDX file under{" "}
        <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
          content/{collection}/
        </code>
        .
      </p>
    );
  }

  return (
    <ul className="space-y-12">
      {items.map(({ slug, meta }) => (
        <li key={slug} className="space-y-3">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <Link
              href={`${basePath}/${slug}`}
              className={cn(
                "font-heading text-foreground underline decoration-brand-plum/40 underline-offset-4 transition-colors hover:decoration-primary",
                collection === "writing"
                  ? "text-base sm:text-lg"
                  : "text-xl",
              )}
            >
              {meta.title}
            </Link>
            <time
              dateTime={meta.date}
              className="text-sm text-brand-taupe"
            >
              {formatContentDate(meta.date)}
            </time>
          </div>
          {collection === "writing" && meta.excerpt ? (
            <p className="max-w-prose text-pretty text-sm leading-relaxed text-brand-gray italic sm:text-base">
              {meta.excerpt}
            </p>
          ) : null}
          {meta.summary ? (
            <p className="max-w-prose text-pretty leading-relaxed text-brand-gray">
              {meta.summary}
            </p>
          ) : null}
          {meta.tags && meta.tags.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {meta.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="font-normal">
                  {tag}
                </Badge>
              ))}
            </div>
          ) : null}
        </li>
      ))}
    </ul>
  );
}