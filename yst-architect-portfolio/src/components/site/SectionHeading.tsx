import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  index,
  label,
  title,
  className,
}: {
  index: string;
  label: string;
  title: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-5", className)}>
      <div className="flex items-center gap-4">
        <span className="label-tech text-primary">{index}</span>
        <span className="h-px w-12 bg-primary" />
        <span className="label-tech text-muted-foreground">{label}</span>
      </div>
      <h2 className="headline text-5xl md:text-7xl">{title}</h2>
    </div>
  );
}
