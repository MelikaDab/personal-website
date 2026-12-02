import type { ContentCollection } from "@/types/content";
import type { ContentMeta } from "@/types/content";

type MdxModule = {
  default: React.ComponentType;
  metadata: ContentMeta;
};

export async function loadMdxModule(
  collection: ContentCollection,
  slug: string,
): Promise<MdxModule> {
  switch (collection) {
    case "projects":
      return import(`@content/projects/${slug}.mdx`);
    case "writing":
      return import(`@content/writing/${slug}.mdx`);
    case "gallery":
      return import(`@content/gallery/${slug}.mdx`);
    default: {
      const exhaustive: never = collection;
      throw new Error(`Unknown collection: ${exhaustive}`);
    }
  }
}