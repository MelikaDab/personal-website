import { readFile } from "node:fs/promises";
import path from "node:path";

import matter from "gray-matter";

/**
 * Raw poem text after frontmatter (not compiled as MDX).
 * Newlines match the source file — one spacing rhythm via `white-space: pre-line`.
 */
export async function getPoemBody(slug: string): Promise<string> {
  "use cache";

  const filePath = path.join(process.cwd(), "content", "writing", `${slug}.mdx`);
  const raw = await readFile(filePath, "utf8");
  const { content } = matter(raw);
  return content.replace(/^\n+/, "").replace(/\n+$/, "");
}

export function isPoemPiece(tags: string[] | undefined): boolean {
  return tags?.includes("poem") ?? false;
}