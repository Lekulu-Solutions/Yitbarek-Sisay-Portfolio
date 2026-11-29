import { Link } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import logoMask from "@/assets/yst_logo_mask.png.asset.json";
import { cn } from "@/lib/utils";

/** The Y.S.T mark, drawn as a mask so it can take any theme color. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="Y.S.T logo"
      className={cn("logo-mask inline-block aspect-[1096/1036] bg-foreground", className)}
      style={{ "--logo-url": `url(${logoMask.url})` } as CSSProperties}
    />
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" className={cn("group flex items-center gap-3", className)} aria-label="Yitbarek Sisay — home">
      <LogoMark className="h-8 transition-colors group-hover:bg-primary" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg uppercase tracking-wide">Yitbarek Sisay</span>
        <span className="label-tech mt-1 text-[0.6rem] text-muted-foreground">Architect</span>
      </span>
    </Link>
  );
}
