import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Yitbarek Sisay, Architect" },
      {
        name: "description",
        content: "Villas, apartments, schools, hospitals, cultural centers and interiors designed by Yitbarek Sisay.",
      },
      { property: "og:title", content: "Projects — Yitbarek Sisay, Architect" },
      {
        property: "og:description",
        content: "Residential, public and interior design projects by architect Yitbarek Sisay.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <>
      <section className="relative border-b border-border">
        <div className="grid-lines pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-36 md:px-8 md:pb-24 md:pt-44">
          <p className="label-tech text-primary">Portfolio — {projects.length} projects</p>
          <h1 className="headline mt-5 animate-rise text-[clamp(4rem,13vw,11rem)]">Projects</h1>
          <p className="mt-6 max-w-xl text-muted-foreground">
            Academic, freelance and studio work across housing, education, healthcare, culture and interiors.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <div className="flex flex-col gap-24 md:gap-32">
          {projects.map((p, i) => (
            <article
              key={p.slug}
              id={p.slug}
              className={cn(
                "grid items-center gap-8 md:grid-cols-12 md:gap-12",
                i % 2 === 1 && "md:[&>figure]:order-2",
              )}
            >
              <figure className="md:col-span-7">
                <div className="group relative overflow-hidden">
                  <img
                    src={p.image}
                    alt={`${p.title} — ${p.type}`}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <span className="label-tech absolute left-4 top-4 bg-background/80 px-3 py-2 backdrop-blur">
                    {String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                  </span>
                </div>
                {p.gallery && p.gallery.length > 0 ? (
                  <div className="mt-4 grid grid-cols-2 gap-4">
                    {p.gallery.map((g) => (
                      <div key={g.src} className="group relative overflow-hidden">
                        <img
                          src={g.src}
                          alt={`${p.title} — ${g.caption}`}
                          loading="lazy"
                          className="aspect-[16/10] w-full object-cover grayscale-[25%] transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                        />
                        <span className="label-tech absolute bottom-3 left-3 bg-background/80 px-2 py-1 backdrop-blur">
                          {g.caption}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : null}
              </figure>
              <div className="md:col-span-5">
                <p className="label-tech text-primary">{p.type}</p>
                <h2 className="headline mt-4 text-5xl md:text-6xl">{p.title}</h2>
                <p className="mt-6 leading-relaxed text-muted-foreground">{p.summary}</p>
                <dl className="mt-8 grid grid-cols-2 border-t border-border pt-6">
                  <div>
                    <dt className="label-tech text-muted-foreground">Context</dt>
                    <dd className="mt-2">{p.context}</dd>
                  </div>
                  <div>
                    <dt className="label-tech text-muted-foreground">Period</dt>
                    <dd className="mt-2">{p.year}</dd>
                  </div>
                </dl>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-16 md:flex-row md:items-center md:px-8">
          <h2 className="headline text-5xl md:text-6xl">Your project could be next</h2>
          <Button asChild variant="frame" size="xl" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
            <Link to="/contact">
              Start a conversation <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
