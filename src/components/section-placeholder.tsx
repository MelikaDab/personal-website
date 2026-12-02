import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type SectionPlaceholderProps = {
  title: string;
  description: string;
};

export function SectionPlaceholder({
  title,
  description,
}: SectionPlaceholderProps) {
  return (
    <Card className="border-border/80 bg-card/60 shadow-none">
      <CardHeader>
        <CardTitle className="font-heading text-xl font-medium">{title}</CardTitle>
        <CardDescription className="text-base leading-relaxed text-brand-gray">
          {description}
        </CardDescription>
      </CardHeader>
      <CardContent className="text-sm text-foreground">
        Content will live here as MDX collections are added under{" "}
        <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-xs">
          content/
        </code>
        .
      </CardContent>
    </Card>
  );
}
