import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

import matter from "gray-matter";

import type {
  ContentCollection,
  ContentEntry,
  ContentMeta,
} from "@/types/content";

const CONTENT_ROOT = path.join(process.cwd(), "content");

function normalizeDate(value: unknown): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }

  if (typeof value === "string") {
    const trimmed = value.trim();
    if (trimmed) return trimmed;
  }

  return "1970-01-01";
}

/** First non-empty poem line, skipping stanza numbers like `1.` */
export function extractPoemPreviewLine(body: string): string {
  for (const line of body.replace(/^\n+/, "").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    if (/^\d+\.$/.test(trimmed)) continue;
    return trimmed;
  }
  return "";
}

/** Index sneak peek: drop trailing punctuation, end with `...` */
export function formatPoemPreviewForIndex(line: string): string {
  const stripped = line.replace(/[.,;:!?…'"”’)\]}—–\-]+$/u, "").trimEnd();
  return stripped ? `${stripped} ...` : line;
}

function parseMeta(data: Record<string, unknown>, slug: string): ContentMeta {
  const title = typeof data.title === "string" ? data.title : slug;
  const date = normalizeDate(data.date);
  const summary = typeof data.summary === "string" ? data.summary : "";

  const tags = Array.isArray(data.tags)
    ? data.tags.filter((t): t is string => typeof t === "string")
    : undefined;

  const featured = typeof data.featured === "boolean" ? data.featured : undefined;
  const pinned = typeof data.pinned === "boolean" ? data.pinned : undefined;
  const coverImage =
    typeof data.coverImage === "string" ? data.coverImage : undefined;

  let links: ContentMeta["links"];
  if (data.links && typeof data.links === "object" && data.links !== null) {
    const raw = data.links as Record<string, unknown>;
    links = {
      live: typeof raw.live === "string" ? raw.live : undefined,
      github: typeof raw.github === "string" ? raw.github : undefined,
    };
  }

  const dedication =
    typeof data.dedication === "string" ? data.dedication.trim() : undefined;

  return {
    title,
    date,
    summary,
    tags,
    featured,
    pinned,
    coverImage,
    links,
    dedication: dedication || undefined,
  };
}

export function metaDateToIso(date: string | Date): string {
  if (date instanceof Date) {
    return date.toISOString().slice(0, 10);
  }
  if (date.length >= 10) {
    return date.slice(0, 10);
  }
  return date;
}

export async function getCollectionEntries(
  collection: ContentCollection,
): Promise<ContentEntry[]> {
  "use cache";

  const dir = path.join(CONTENT_ROOT, collection);
  const files = (await readdir(dir)).filter((file) => file.endsWith(".mdx"));

  const entries = await Promise.all(
    files.map(async (file) => {
      const slug = file.replace(/\.mdx$/, "");
      const raw = await readFile(path.join(dir, file), "utf8");
      const { data, content } = matter(raw);
      const meta = parseMeta(data, slug);

      if (meta.tags?.includes("poem")) {
        const firstLine = extractPoemPreviewLine(content);
        if (firstLine) {
          meta.excerpt = formatPoemPreviewForIndex(firstLine);
        }
      }

      return {
        slug,
        meta,
      };
    }),
  );

  return entries.sort((a, b) => {
    const aPinned = a.meta.pinned ? 1 : 0;
    const bPinned = b.meta.pinned ? 1 : 0;
    if (aPinned !== bPinned) {
      return bPinned - aPinned;
    }
    return (
      new Date(b.meta.date).getTime() - new Date(a.meta.date).getTime()
    );
  });
}

export async function getSlugs(collection: ContentCollection): Promise<string[]> {
  const entries = await getCollectionEntries(collection);
  return entries.map((entry) => entry.slug);
}

export async function getFeaturedEntries(
  collection: ContentCollection,
  limit = 3,
): Promise<ContentEntry[]> {
  const entries = await getCollectionEntries(collection);
  const featured = entries.filter((entry) => entry.meta.featured);
  const source = featured.length > 0 ? featured : entries;
  return source.slice(0, limit);
}

export function formatContentDate(date: string | Date): string {
  let iso: string;

  if (date instanceof Date) {
    iso = `${date.toISOString().slice(0, 10)}T12:00:00.000Z`;
  } else if (date.length === 10 && !date.includes(" ")) {
    iso = `${date}T12:00:00.000Z`;
  } else {
    iso = date;
  }

  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export const collectionBasePath: Record<
  ContentCollection,
  "/work" | "/writing" | "/gallery"
> = {
  projects: "/work",
  writing: "/writing",
  gallery: "/gallery",
};