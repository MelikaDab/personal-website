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
  const slugs = await getSlugs("projects");
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const { metadata } = await loadMdxModule("projects", slug);
    return {
      title: metadata.title,
      description: metadata.summary,
    };
  } catch {
    return { title: "Work" };
  }
}

export default function ProjectPage({ params }: PageProps) {
  return (
    <Suspense fallback={<ContentDetailSkeleton />}>
      <ContentMdxDetail collection="projects" params={params} />
    </Suspense>
  );
}