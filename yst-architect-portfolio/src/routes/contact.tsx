import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { LogoMark } from "@/components/site/Logo";
import { profile } from "@/lib/portfolio";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Yitbarek Sisay, Architect" },
      {
        name: "description",
        content: "Get in touch with architect Yitbarek Sisay about a new building or interior design project.",
      },
      { property: "og:title", content: "Contact — Yitbarek Sisay, Architect" },
      {
        property: "og:description",
        content: "Start a conversation with Yitbarek Sisay about your architecture or interior project.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [name, setName] = useState("");
  const [project, setProject] = useState("");
  const [message, setMessage] = useState("");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`New project enquiry${project ? ` — ${project}` : ""}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section className="relative">
      <div className="grid-lines pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-7xl gap-16 px-5 pb-24 pt-36 md:grid-cols-2 md:px-8 md:pt-44">
        <div>
          <p className="label-tech text-primary">Contact</p>
          <h1 className="headline mt-5 animate-rise text-[clamp(3.5rem,9vw,7.5rem)]">
            Let's talk
            <br />
            about your
            <br />
            <span className="text-primary-glow">space</span>
          </h1>
          <div className="mt-12 space-y-6">
            <a href={`mailto:${profile.email}`} className="flex items-center gap-4 text-lg hover:text-primary">
              <Mail className="size-5 text-primary" /> {profile.email}
            </a>
            <a href={profile.phoneHref} className="flex items-center gap-4 text-lg hover:text-primary">
              <Phone className="size-5 text-primary" /> {profile.phone}
            </a>
            <p className="flex items-center gap-4 text-lg text-muted-foreground">
              <MapPin className="size-5 text-primary" /> {profile.location}
            </p>
          </div>
          <LogoMark className="mt-16 h-24 bg-primary" />
        </div>

        <form onSubmit={onSubmit} className="self-end border border-border bg-card p-8 md:p-10">
          <p className="label-tech text-muted-foreground">Project enquiry</p>
          <div className="mt-8 space-y-6">
            <label className="block">
              <span className="label-tech text-muted-foreground">Your name</span>
              <Input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-2 h-12 rounded-none border-0 border-b border-input bg-transparent px-0 text-base shadow-none focus-visible:ring-0 focus-visible:border-primary"
              />
            </label>
            <label className="block">
              <span className="label-tech text-muted-foreground">Project type</span>
              <Input
                placeholder="House, apartment, interior…"
                value={project}
                onChange={(e) => setProject(e.target.value)}
                className="mt-2 h-12 rounded-none border-0 border-b border-input bg-transparent px-0 text-base shadow-none focus-visible:ring-0 focus-visible:border-primary"
              />
            </label>
            <label className="block">
              <span className="label-tech text-muted-foreground">Tell me about it</span>
              <Textarea
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-2 rounded-none border-0 border-b border-input bg-transparent px-0 text-base shadow-none focus-visible:ring-0 focus-visible:border-primary"
              />
            </label>
          </div>
          <Button type="submit" variant="hero" size="xl" className="mt-10 w-full">
            Send by email <ArrowRight />
          </Button>
          <p className="mt-4 text-xs text-muted-foreground">Opens your email app with the message ready to send.</p>
        </form>
      </div>
    </section>
  );
}
