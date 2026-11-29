import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

export function ProjectCard({ project, index, className }: { project: Project; index: number; className?: string }) {
  return (
    <article className={cn("group relative overflow-hidden bg-card", className)}>
      <img
        src={project.image}
        alt={`${project.title} — ${project.type}`}
        loading="lazy"
        className="h-full w-full object-cover grayscale-[35%] transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
      />
      <div className="bg-card-fade absolute inset-0" />
      <div className="absolute inset-x-0 top-0 flex justify-between p-5">
        <span className="label-tech text-foreground/80">{String(index + 1).padStart(2, "0")}</span>
        <span className="label-tech text-foreground/80">{project.context}</span>
      </div>
      <div className="absolute inset-x-0 bottom-0 p-5 md:p-7">
        <p className="label-tech text-primary-glow">{project.type}</p>
        <div className="mt-2 flex items-end justify-between gap-4">
          <h3 className="headline text-3xl md:text-4xl">{project.title}</h3>
          <ArrowUpRight className="size-6 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
        </div>
      </div>
    </article>
  );
}
