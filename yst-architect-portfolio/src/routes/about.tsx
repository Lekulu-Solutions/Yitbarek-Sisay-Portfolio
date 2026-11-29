import { createFileRoute } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import studio from "@/assets/project_interior.jpg";
import { SectionHeading } from "@/components/site/SectionHeading";

const portrait = "/portrait-new.jpg";
import {
  academicWork,
  experience,
  hobbies,
  languages,
  manualSkills,
  personalSkills,
  profile,
  references,
  software,
} from "@/lib/portfolio";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Yitbarek Sisay, Senior Architect" },
      {
        name: "description",
        content:
          "Profile, experience, software skills and references of Yitbarek Sisay, architect and interior designer from Dilla University.",
      },
      { property: "og:title", content: "About — Yitbarek Sisay, Senior Architect" },
      {
        property: "og:description",
        content: "Experience, skills and references of architect and interior designer Yitbarek Sisay.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function TagList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => (
        <li key={t} className="border border-border px-3 py-1.5 text-sm text-foreground/85">
          {t}
        </li>
      ))}
    </ul>
  );
}

function AboutPage() {
  return (
    <>
      {/* Intro */}
      <section className="relative border-b border-border">
        <div className="grid-lines pointer-events-none absolute inset-0" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-36 md:grid-cols-[1.3fr_1fr] md:px-8 md:pt-44">
          <div className="flex flex-col justify-end">
            <p className="label-tech text-primary">{profile.title}</p>
            <h1 className="headline mt-5 animate-rise text-[clamp(3.5rem,10vw,8.5rem)]">
              Yitbarek
              <br />
              Sisay
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-foreground/85">{profile.summary}</p>
            <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">{profile.statement}</p>
            <p className="label-tech mt-8 text-muted-foreground">{profile.education}</p>
          </div>
          <div className="relative">
            <div className="absolute -right-3 -top-3 h-full w-full bg-primary" />
            <img
              src={portrait}
              alt="Portrait of Yitbarek Sisay"
              width={1448}
              height={2048}
              className="relative aspect-[4/5] w-full object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <SectionHeading index="01" label="Career" title="Experience" />
        <div className="mt-12 border-t border-border">
          {experience.map((e) => (
            <div
              key={e.place}
              className="grid gap-2 border-b border-border py-8 md:grid-cols-[220px_1fr_1fr] md:items-baseline"
            >
              <span className="label-tech text-primary">{e.period}</span>
              <span className="headline text-3xl md:text-4xl">{e.place}</span>
              <span className="text-muted-foreground md:text-right">{e.role}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Software */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 md:grid-cols-[1fr_1.4fr] md:px-8">
          <div>
            <SectionHeading index="02" label="Tools" title={<>Software<br />skills</>} />
            <img src={studio} alt="Interior design project" loading="lazy" className="mt-10 hidden aspect-[4/3] w-full object-cover grayscale md:block" />
          </div>
          <ul className="flex flex-col justify-center gap-6">
            {software.map((s) => (
              <li key={s.name}>
                <div className="flex justify-between">
                  <span className="font-medium">{s.name}</span>
                  <span className="label-tech text-muted-foreground">
                    {s.level >= 80 ? "Advanced" : s.level >= 50 ? "Intermediate" : "Basic"}
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full bg-muted">
                  <div className="h-full bg-primary" style={{ width: `${s.level}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Skills grid */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <SectionHeading index="03" label="Abilities" title="Skills" />
        <div className="mt-12 grid gap-px border border-border bg-border md:grid-cols-2">
          <div className="bg-background p-8">
            <p className="label-tech mb-5 text-primary">Academic work</p>
            <TagList items={academicWork} />
          </div>
          <div className="bg-background p-8">
            <p className="label-tech mb-5 text-primary">Manual skills</p>
            <TagList items={manualSkills} />
          </div>
          <div className="bg-background p-8">
            <p className="label-tech mb-5 text-primary">Personal skills</p>
            <TagList items={personalSkills} />
          </div>
          <div className="bg-background p-8">
            <p className="label-tech mb-5 text-primary">Languages</p>
            <ul className="space-y-4">
              {languages.map((l) => (
                <li key={l.name} className="flex items-baseline justify-between border-b border-border pb-3">
                  <span className="headline text-2xl">{l.name}</span>
                  <span className="label-tech text-muted-foreground">{l.note}</span>
                </li>
              ))}
            </ul>
            <p className="label-tech mb-4 mt-8 text-primary">Outside the studio</p>
            <TagList items={hobbies} />
          </div>
        </div>
      </section>

      {/* References */}
      <section className="border-t border-border bg-card">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8">
          <SectionHeading index="04" label="Who can vouch" title="References" />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {references.map((r) => (
              <div key={r.name} className="flex flex-col border border-border bg-background p-8">
                <p className="label-tech text-primary">{r.org}</p>
                <h3 className="headline mt-6 text-3xl">{r.name}</h3>
                <p className="mt-2 text-muted-foreground">{r.role}</p>
                <a
                  href={`tel:+251${r.phone.slice(1)}`}
                  className="mt-8 flex items-center gap-2 border-t border-border pt-5 hover:text-primary"
                >
                  <Phone className="size-4" /> {r.phone}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
