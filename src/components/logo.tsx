import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * The sunrise mark: a saffron sun half-risen over the horizon. Drawn without rays on purpose, so it
 * never reads as a sunburst emblem. `horizon` is the line's colour, set by the tile it sits on.
 */
export function SunriseMark({ className, horizonClassName }: { className?: string; horizonClassName?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path d="M5.5 15.5a6.5 6.5 0 0 1 13 0Z" className="fill-saffron" />
      <path d="M3 15.5h18" strokeWidth="2.2" strokeLinecap="round" className={cn("stroke-current", horizonClassName)} />
      <path d="M7.5 19h9" strokeWidth="2.2" strokeLinecap="round" className={cn("stroke-current opacity-45", horizonClassName)} />
    </svg>
  );
}

/**
 * The app's mark and name, linking home. The default `/` sends a logged-in user to `/today` and anyone
 * else to `/login`; the app header passes `/today` directly. `tone="shell"` is for the indigo app bar:
 * a paper tile with an indigo horizon (a night-ink tile with a light horizon in dark). Elsewhere the tile is the
 * app bar's indigo with a paper horizon, in both themes, so it never turns into a pale tile in dark.
 */
export function Logo({
  className,
  href = "/",
  tone = "paper",
  compact = false,
}: {
  className?: string;
  href?: string;
  tone?: "paper" | "shell";
  /** Hide the name on phone widths (it stays the link's accessible name). */
  compact?: boolean;
}) {
  return (
    <Link href={href} className={cn("flex items-center gap-2.5 rounded-md text-[1.05rem] font-extrabold tracking-tight", className)}>
      <span
        aria-hidden="true"
        className={cn(
          "flex size-8 items-center justify-center rounded-md",
          tone === "shell" ? "bg-shell-tile text-shell dark:text-shell-foreground" : "bg-shell text-shell-foreground",
        )}
      >
        <SunriseMark className="size-6" />
      </span>
      <span className={cn(compact && "max-sm:sr-only")}>Dinacharya</span>
    </Link>
  );
}
