import type { Metadata } from "next";

import { ContentIndex } from "@/components/content-index";
import { PageIntro } from "@/components/page-intro";
import { getCollectionEntries } from "@/lib/content";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photography and visual projects.",
};

export default async function GalleryPage() {
  const items = await getCollectionEntries("gallery");

  return (
    <main className="flex-1">
      <div className="mx-auto w-full max-w-3xl space-y-12 px-6 py-16 sm:px-8 sm:py-20">
        <PageIntro
          title="Gallery"
          description="Photography series and visual experiments, still on the same soft canvas as code and text."
        />
        <ContentIndex collection="gallery" items={items} />
      </div>
    </main>
  );
}