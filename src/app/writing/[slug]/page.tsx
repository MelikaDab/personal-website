import type { Metadata } from "next";
import { Suspense } from "react";

import { ContentDetailSkeleton } from "@/components/content-detail-skeleton";
import { ContentMdxDetail } from "@/components/content-mdx-detail";
import { getSlugs } from "@/lib/content";
import { loadMdxModule } from "@/lib/content/mdx-imports";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = await getSlugs("writing");
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const { metadata } = await loadMdxModule("writing", slug);
    return {
      title: metadata.title,
      description: metadata.summary,
    };
  } catch {
    return { title: "Writing" };
  }
}

export default function WritingPiecePage({ params }: PageProps) {
  return (
    <Suspense fallback={<ContentDetailSkeleton />}>
      <ContentMdxDetail collection="writing" params={params} />
    </Suspense>
  );
}