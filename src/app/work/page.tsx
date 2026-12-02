import type { Metadata } from "next";

import { ContentIndex } from "@/components/content-index";
import { PageIntro } from "@/components/page-intro";
import { getCollectionEntries } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work",
  description: "Software engineering projects and case studies.",
};

export default async function WorkPage() {
  const items = await getCollectionEntries("projects");

  return (
    <main className="flex-1">
      <div className="mx-auto w-full max-w-3xl space-y-12 px-6 py-16 sm:px-8 sm:py-20">
        <PageIntro
          title="Work"
          description="Projects, technical writeups, and resume material — written in the same voice and palette as the rest of the site."
        />
        <ContentIndex collection="projects" items={items} />
      </div>
    </main>
  );
}