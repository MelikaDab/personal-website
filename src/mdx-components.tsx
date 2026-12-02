import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

function MdxLink({
  href,
  children,
  className,
}: AnchorHTMLAttributes<HTMLAnchorElement> & { children?: ReactNode }) {
  const hrefStr = href ?? "";
  const isInternal = hrefStr.startsWith("/");

  if (isInternal) {
    return (
      <Link
        href={hrefStr}
        className={cn(
          "text-foreground underline decoration-brand-plum/40 underline-offset-4 transition-colors hover:decoration-primary",
          className,
        )}
      >
        {children}
      </Link>
    );
  }

  return (
    <a
      href={hrefStr}
      className={cn(
        "text-foreground underline decoration-brand-plum/40 underline-offset-4 transition-colors hover:decoration-primary",
        className,
      )}
      target={hrefStr.startsWith("http") ? "_blank" : undefined}
      rel={hrefStr.startsWith("http") ? "noreferrer" : undefined}
    >
      {children}
    </a>
  );
}

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ className, ...props }) => (
      <h1
        className={cn(
          "mt-10 scroll-m-20 font-heading text-3xl font-medium tracking-tight text-foreground first:mt-0",
          className,
        )}
        {...props}
      />
    ),
    h2: ({ className, ...props }) => (
      <h2
        className={cn(
          "mt-10 scroll-m-20 font-heading text-2xl font-medium tracking-tight text-foreground",
          className,
        )}
        {...props}
      />
    ),
    h3: ({ className, ...props }) => (
      <h3
        className={cn(
          "mt-8 scroll-m-20 font-heading text-xl font-medium tracking-tight text-foreground",
          className,
        )}
        {...props}
      />
    ),
    p: ({ className, ...props }) => (
      <p
        className={cn(
          "max-w-prose text-pretty leading-relaxed text-brand-taupe [&:not(:first-child)]:mt-4",
          className,
        )}
        {...props}
      />
    ),
    ul: ({ className, ...props }) => (
      <ul
        className={cn(
          "my-4 ml-6 list-disc text-brand-taupe [&>li]:mt-2",
          className,
        )}
        {...props}
      />
    ),
    ol: ({ className, ...props }) => (
      <ol
        className={cn(
          "my-4 ml-6 list-decimal text-brand-taupe [&>li]:mt-2",
          className,
        )}
        {...props}
      />
    ),
    blockquote: ({ className, ...props }) => (
      <blockquote
        className={cn(
          "mt-6 border-l-2 border-brand-plum/40 pl-4 text-brand-taupe italic",
          className,
        )}
        {...props}
      />
    ),
    hr: ({ className, ...props }) => (
      <hr className={cn("my-10 border-border/80", className)} {...props} />
    ),
    a: ({ className, href, ...props }) => (
      <MdxLink href={href} className={className} {...props} />
    ),
    code: ({ className, ...props }) => (
      <code
        className={cn(
          "rounded-md bg-muted px-1.5 py-0.5 font-mono text-sm text-foreground",
          className,
        )}
        {...props}
      />
    ),
    pre: ({ className, ...props }) => (
      <pre
        className={cn(
          "my-6 overflow-x-auto rounded-lg border border-border/80 bg-card/60 p-4 font-mono text-sm text-foreground",
          className,
        )}
        {...props}
      />
    ),
    ...components,
  };
}