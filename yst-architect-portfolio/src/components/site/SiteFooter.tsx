import { Link } from "@tanstack/react-router";
import { LogoMark } from "./Logo";
import { profile } from "@/lib/portfolio";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div>
          <LogoMark className="h-16 bg-primary" />
          <p className="mt-6 max-w-sm text-sm text-muted-foreground">
            {profile.subtitle}. Designing homes, interiors and public buildings with care for the people who use them.
          </p>
        </div>
        <div className="space-y-3">
          <p className="label-tech text-muted-foreground">Contact</p>
          <a href={`mailto:${profile.email}`} className="block hover:text-primary">
            {profile.email}
          </a>
          <a href={profile.phoneHref} className="block hover:text-primary">
            {profile.phone}
          </a>
          <p className="text-muted-foreground">{profile.location}</p>
        </div>
        <div className="space-y-3">
          <p className="label-tech text-muted-foreground">Pages</p>
          <Link to="/projects" className="block hover:text-primary">Projects</Link>
          <Link to="/about" className="block hover:text-primary">About</Link>
          <Link to="/contact" className="block hover:text-primary">Contact</Link>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-5 py-6 md:flex-row md:px-8">
          <p className="label-tech text-muted-foreground">© {new Date().getFullYear()} {profile.name}</p>
          <p className="label-tech text-muted-foreground">Y.S.T — Architecture & Interiors</p>
        </div>
      </div>
    </footer>
  );
}
