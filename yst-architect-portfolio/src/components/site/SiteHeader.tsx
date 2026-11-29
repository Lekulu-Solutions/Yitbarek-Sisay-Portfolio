import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState } from "react";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const nav = [
  { to: "/projects", label: "Projects" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/70 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <Logo />
        <nav className="hidden items-center gap-10 md:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="label-tech text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "label-tech text-primary" }}
            >
              {n.label}
            </Link>
          ))}
          <Button asChild variant="frame" size="sm">
            <a href="mailto:yitbareksisay7@gmail.com">Start a project</a>
          </Button>
        </nav>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button className="md:hidden" aria-label="Open menu">
              <Menu className="size-6" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="border-border bg-background">
            <SheetTitle className="label-tech text-muted-foreground">Menu</SheetTitle>
            <div className="mt-10 flex flex-col gap-6">
              <Link to="/" onClick={() => setOpen(false)} className="headline text-4xl">
                Home
              </Link>
              {nav.map((n) => (
                <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="headline text-4xl">
                  {n.label}
                </Link>
              ))}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
