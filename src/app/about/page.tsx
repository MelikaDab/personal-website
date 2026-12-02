import type { Metadata } from "next";

import { PageIntro } from "@/components/page-intro";
import { SectionPlaceholder } from "@/components/section-placeholder";

export const metadata: Metadata = {
  title: "About",
  description: "Bio, resume, and contact.",
};

export default function AboutPage() {
  return (
    <main className="flex-1">
      <div className="mx-auto w-full max-w-3xl space-y-12 px-6 py-16 sm:px-8 sm:py-20">
        <PageIntro
          title="About"
          description="Short bio, downloadable resume, and ways to reach me."
        />
        <SectionPlaceholder
          title="Resume & bio"
          description="On-page resume sections and a PDF in public/ will live here."
        />
      </div>
    </main>
  );
}
