import { cn } from "@/lib/utils";

const TONES = {
  plain: "border-border text-muted-foreground",
  red: "border-destructive text-destructive font-semibold",
  success: "border-success/50 text-success",
  indigo: "border-indigo-ink/40 text-indigo-ink",
  saffron: "border-saffron/70 text-saffron-ink",
} as const;

/**
 * A small printed label with a hairline outline. Calendar red is ink here, never a filled tile: Late,
 * Blocked and Over estimate read in red text and a red outline.
 */
export function InkTag({
  tone = "plain",
  className,
  children,
}: {
  tone?: keyof typeof TONES;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-[1.375rem] shrink-0 items-center gap-1 rounded-[0.25rem] border px-2 text-xs font-medium whitespace-nowrap [&>svg]:size-3.5",
        TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
