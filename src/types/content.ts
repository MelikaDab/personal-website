export type ContentCollection = "projects" | "writing" | "gallery";

export type ContentMeta = {
  title: string;
  date: string;
  summary: string;
  /** First line of a poem body (auto-filled for `tags: [poem]`). */
  excerpt?: string;
  tags?: string[];
  featured?: boolean;
  /** When true, listed first (then sorted by date among pinned items). */
  pinned?: boolean;
  /** Optional hero or cover image path under `public/` */
  coverImage?: string;
  links?: {
    live?: string;
    github?: string;
  };
  /** Optional closing line on writing detail pages (e.g. memorial dedication) */
  dedication?: string;
};

export type ContentEntry = {
  slug: string;
  meta: ContentMeta;
};