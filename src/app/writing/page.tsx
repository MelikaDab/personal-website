import type { Metadata } from "next";

import { ContentIndex } from "@/components/content-index";
import { PageIntro } from "@/components/page-intro";
import { getCollectionEntries } from "@/lib/content";

export const metadata: Metadata = {
  title: "Writing",
  description: "Poetry, essays, and creative writing.",
};

export default async function WritingPage() {
  const items = await getCollectionEntries("writing");

  return (
    <main className="flex-1">
      <div className="mx-auto w-full max-w-3xl space-y-12 px-6 py-16 sm:px-8 sm:py-20">
        <PageIntro
          title="Writing"
          description="My poetry and prose."
        />
        <ContentIndex collection="writing" items={items} />
      </div>
    </main>
  );
}