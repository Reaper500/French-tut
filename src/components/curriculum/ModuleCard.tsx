import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronRight } from "lucide-react";

export function ModuleCard({
  href,
  order,
  title,
  description,
}: {
  href: string;
  order: number;
  title: string;
  description: string;
}) {
  return (
    <Link href={href}>
      <Card className="transition-colors hover:border-muted-foreground/40">
        <CardContent className="flex items-center gap-4 py-2">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-medium text-accent-foreground">
            {order + 1}
          </span>
          <div className="flex-1">
            <CardHeader className="p-0">
              <CardTitle className="text-base">{title}</CardTitle>
            </CardHeader>
            <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
          </div>
          <ChevronRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
        </CardContent>
      </Card>
    </Link>
  );
}
