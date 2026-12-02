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
  const slugs = await getSlugs("gallery");
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const { metadata } = await loadMdxModule("gallery", slug);
    return {
      title: metadata.title,
      description: metadata.summary,
    };
  } catch {
    return { title: "Gallery" };
  }
}

export default function GalleryAlbumPage({ params }: PageProps) {
  return (
    <Suspense fallback={<ContentDetailSkeleton />}>
      <ContentMdxDetail collection="gallery" params={params} />
    </Suspense>
  );
}