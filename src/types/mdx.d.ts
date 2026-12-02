import type { MDXProps } from "mdx/types";

import type { ContentMeta } from "@/types/content";

declare module "*.mdx" {
  export const metadata: ContentMeta;
  export default function MDXContent(props: MDXProps): React.ReactElement;
}

declare module "@content/**/*.mdx" {
  export const metadata: ContentMeta;
  export default function MDXContent(props: MDXProps): React.ReactElement;
}