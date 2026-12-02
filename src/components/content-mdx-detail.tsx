import Image from "next/image";
import { notFound } from "next/navigation";

import { ContentLinks } from "@/components/content-links";
import { formatContentDate, metaDateToIso } from "@/lib/content";
import { getPoemBody, isPoemPiece } from "@/lib/content/poem-body";
import { loadMdxModule } from "@/lib/content/mdx-imports";
import { PoemBody } from "@/components/poem-body";
import type { ContentCollection } from "@/types/content";
import { cn } from "@/lib/utils";

type ContentMdxDetailProps = {
  collection: ContentCollection;
  params: Promise<{ slug: string }>;
  proseClassName?: string;
};

export async function ContentMdxDetail({
  collection,
  params,
  proseClassName,
}: ContentMdxDetailProps) {
  const { slug } = await params;

  let mod;
  try {
    mod = await loadMdxModule(collection, slug);
  } catch {
    notFound();
  }

  const { metadata, default: MDXContent } = mod;

  const isWriting = collection === "writing";
  const isPoem = isWriting && isPoemPiece(metadata.tags);
  const poemText = isPoem ? await getPoemBody(slug) : null;
  const showLinks =
    collection === "projects" && metadata.links !== undefined;
  const showCover =
    collection === "gallery" && Boolean(metadata.coverImage);

  const dateIso = metaDateToIso(metadata.date as string | Date);

  const writingFooter =
    isWriting ? (
      <footer className="space-y-3 pt-20 sm:pt-28">
        {metadata.dedication ? (
          <p className="text-sm leading-relaxed text-brand-plum/75 italic">
            {metadata.dedication}
          </p>
        ) : null}
        <time dateTime={dateIso} className="text-sm text-brand-plum/55">
          {formatContentDate(metadata.date as string | Date)}
        </time>
      </footer>
    ) : null;

  const dateEl = (
    <time dateTime={dateIso} className="text-sm text-brand-plum/55">
      {formatContentDate(metadata.date as string | Date)}
    </time>
  );

  return (
    <main className="flex-1">
      <div className="mx-auto w-full max-w-3xl space-y-8 px-6 py-16 sm:px-8 sm:py-20">
        <header
          className={cn(
            "space-y-3",
            !isWriting && "border-b border-border/80 pb-8",
          )}
        >
          {!isWriting ? dateEl : null}
          <h1
            className={cn(
              "font-heading font-medium tracking-tight text-foreground",
              isWriting
                ? "text-xl sm:text-2xl"
                : "text-3xl sm:text-4xl",
            )}
          >
            {metadata.title}
          </h1>
          {metadata.summary ? (
            <p className="max-w-prose text-pretty text-lg leading-relaxed text-brand-gray">
              {metadata.summary}
            </p>
          ) : null}
          {showLinks && metadata.links ? (
            <ContentLinks links={metadata.links} />
          ) : null}
        </header>
        {showCover && metadata.coverImage ? (
          <div className="overflow-hidden rounded-lg border border-border/80">
            <Image
              src={metadata.coverImage}
              alt={metadata.title}
              width={1200}
              height={800}
              className="h-auto w-full object-cover"
              sizes="(max-width: 768px) 100vw, 672px"
              priority
            />
          </div>
        ) : null}
        {isPoem && poemText !== null ? (
          <PoemBody text={poemText} />
        ) : (
          <div className={cn("mdx-prose", proseClassName)}>
            <MDXContent />
          </div>
        )}
        {writingFooter}
      </div>
    </main>
  );
}