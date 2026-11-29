import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LogoMark } from "@/components/site/Logo";
import { ProjectCard } from "@/components/site/ProjectCard";
import { SectionHeading } from "@/components/site/SectionHeading";
import { heroImage, profile, projects, services, software } from "@/lib/portfolio";

const portrait = "/portrait-new.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Yitbarek Sisay — Senior Architect & Interior Designer" },
      {
        name: "description",
        content:
          "Architecture and interior design by Yitbarek Sisay (Y.S.T): homes, apartments, schools, hospitals and cultural buildings.",
      },
      { property: "og:title", content: "Yitbarek Sisay — Senior Architect & Interior Designer" },
      {
        property: "og:description",
        content: "Architecture and interior design portfolio of Yitbarek Sisay, Ethiopia.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const featuredLayout = [
  { i: 0, span: "md:col-span-7", height: "md:h-[560px]" },
  { i: 1, span: "md:col-span-5", height: "md:h-[560px]" },
  { i: 3, span: "md:col-span-5", height: "md:h-[460px]" },
  { i: 2, span: "md:col-span-7", height: "md:h-[460px]" },
];

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[100svh] flex-col overflow-hidden">
        <img
          src={heroImage}
          alt="Gedeo Cultural Center — aerial view of the entrance canopy, glass dome and fountain plaza"
          width={1837}
          height={856}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="bg-hero-fade absolute inset-0" />
        <div className="grid-lines pointer-events-none absolute inset-0 opacity-60" />

        <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-5 pb-10 pt-28 md:px-8">
          <p className="label-tech animate-rise text-hero-shadow text-foreground/80">
            {profile.title} — {profile.location}
          </p>
          <h1 className="headline text-hero-shadow mt-5 animate-rise text-[clamp(3.5rem,11vw,10rem)] [animation-delay:120ms]">
            Spaces that
            <br />
            <span className="text-primary-glow">listen</span> first
          </h1>

          <div className="mt-10 grid gap-6 md:grid-cols-[auto_1fr_auto] md:items-end">
            <div className="animate-rise bg-overlay/90 p-6 backdrop-blur [animation-delay:240ms] md:w-72">
              <p className="label-tech text-muted-foreground">Practising since</p>
              <p className="headline mt-2 text-6xl">2014</p>
              <p className="mt-2 text-sm text-muted-foreground">Freelance architect · Elevate Interior Design</p>
            </div>
            <p className="text-hero-shadow max-w-md animate-rise text-base text-foreground/85 [animation-delay:320ms] md:justify-self-center">
              Architecture and interiors shaped around each client's particular needs — from hand sketch to
              photoreal render.
            </p>
            <div className="flex animate-rise gap-3 [animation-delay:400ms]">
              <Button asChild variant="hero" size="xl">
                <Link to="/projects">
                  View projects <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>

          <div className="mt-10 flex items-center gap-3 text-muted-foreground">
            <ArrowDown className="size-4 animate-bounce" />
            <span className="label-tech">Scroll</span>
          </div>
        </div>
      </section>

      {/* Discipline strip */}
      <section className="border-y border-border bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-10 gap-y-3 px-5 py-5 md:px-8">
          {["Residential", "Apartments", "Schools", "Hospitals", "Cultural Centers", "Interiors"].map((t) => (
            <span key={t} className="headline text-xl md:text-2xl">
              {t}
            </span>
          ))}
        </div>
      </section>

      {/* Intro */}
      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-24 md:grid-cols-[1fr_1.2fr] md:px-8 md:py-32">
        <div className="relative">
          <div className="absolute -left-3 -top-3 h-full w-full border border-primary" />
          <img
            src={portrait}
            alt="Portrait of Yitbarek Sisay"
            loading="lazy"
            width={1448}
            height={2048}
            className="relative aspect-[4/5] w-full object-cover object-top grayscale"
          />
          <div className="absolute -bottom-6 right-6 bg-background p-4">
            <LogoMark className="h-14 bg-primary" />
          </div>
        </div>
        <div className="flex flex-col justify-center">
          <SectionHeading index="01" label="Profile" title={<>Architect &amp;<br />interior designer</>} />
          <p className="mt-8 text-lg leading-relaxed text-foreground/85">{profile.summary}</p>
          <p className="mt-5 leading-relaxed text-muted-foreground">{profile.statement}</p>
          <dl className="mt-10 grid grid-cols-3 border-t border-border pt-8">
            <div>
              <dt className="label-tech text-muted-foreground">Since</dt>
              <dd className="headline mt-2 text-4xl">2014</dd>
            </div>
            <div>
              <dt className="label-tech text-muted-foreground">Typologies</dt>
              <dd className="headline mt-2 text-4xl">6+</dd>
            </div>
            <div>
              <dt className="label-tech text-muted-foreground">Software</dt>
              <dd className="headline mt-2 text-4xl">{software.length}</dd>
            </div>
          </dl>
          <Button asChild variant="frame" size="lg" className="mt-10 self-start">
            <Link to="/about">
              Full profile <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>

      {/* Selected work */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading index="02" label="Selected work" title="Projects" />
            <Link to="/projects" className="label-tech flex items-center gap-2 text-primary hover:text-primary-glow">
              All projects <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-12">
            {featuredLayout.map(({ i, span, height }) => {
              const project = projects[i];
              if (!project) return null;
              return (
                <Link key={project.slug} to="/projects" className={span}>
                  <ProjectCard project={project} index={i} className={`aspect-[4/3] md:aspect-auto ${height}`} />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="border-t border-border bg-card">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
          <SectionHeading index="03" label="What I do" title="Services" />
          <div className="mt-14 grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <div
                key={s.no}
                className="group border-b border-r border-border p-8 transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <span className="label-tech text-primary group-hover:text-primary-foreground">{s.no}</span>
                <h3 className="headline mt-16 text-3xl">{s.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground group-hover:text-primary-foreground/85">
                  {s.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden border-t border-border">
        <div className="grid-lines pointer-events-none absolute inset-0" />
        <div className="relative mx-auto flex max-w-7xl flex-col items-start gap-10 px-5 py-24 md:flex-row md:items-end md:justify-between md:px-8 md:py-32">
          <div>
            <p className="label-tech text-primary">Have a project in mind?</p>
            <h2 className="headline mt-5 text-6xl md:text-8xl">
              Let's build
              <br />
              something lasting
            </h2>
          </div>
          <div className="flex flex-col gap-3">
            <Button asChild variant="hero" size="xl">
              <Link to="/contact">
                Get in touch <ArrowRight />
              </Link>
            </Button>
            <a href={`mailto:${profile.email}`} className="label-tech text-muted-foreground hover:text-foreground">
              {profile.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
