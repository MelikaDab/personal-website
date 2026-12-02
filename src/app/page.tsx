import Link from "next/link";
import Image from "next/image";

import { Separator } from "@/components/ui/separator";

const highlights = [
  {
    href: "/work",
    label: "Work",
    blurb: "Software projects, case studies, and things I have shipped.",
  },
  {
    href: "/writing",
    label: "Writing",
    blurb: "Poems, essays, and notes — same calm page as everything else.",
  },
  {
    href: "/gallery",
    label: "Gallery",
    blurb: "Photography and visual work, presented quietly.",
  },
] as const;

export default function Home() {
  return (
    <main className="flex-1">
      <div className="mx-auto w-full max-w-3xl px-6 py-16 sm:px-8 sm:py-20">
        <section className="space-y-6 flex flex-row justify-between" >
          <div>
            <h4 className="font-heading text-lg font-medium tracking-tight text-foreground sm:text-5xl">
              hi!
            </h4>
            <p className="max-w-prose text-pretty text-base leading-relaxed text-brand-taupe">
              I&apos;m Melika.
            </p>
          </div>
          <Image src="/melika.jpeg" alt="Melika" width={400} height={400} />
        </section>

        <Separator className="my-14 bg-border/80" />

        <section aria-labelledby="explore-heading" className="space-y-8">
          <h2
            id="explore-heading"
            className="font-heading text-2xl font-medium tracking-tight"
          >
            Explore
          </h2>
          <ul className="space-y-10">
            {highlights.map((item) => (
              <li key={item.href} className="space-y-2">
                <Link
                  href={item.href}
                  className="font-heading text-xl text-foreground underline decoration-brand-plum/40 underline-offset-4 transition-colors hover:decoration-primary"
                >
                  {item.label}
                </Link>
                <p className="max-w-prose text-pretty leading-relaxed text-brand-gray">
                  {item.blurb}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
