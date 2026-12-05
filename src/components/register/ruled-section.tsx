import { cn } from "@/lib/utils";

/**
 * A section of ruled paper (DESIGN.md, "The Space-And-Rule Rule"): its heading and a one-line
 * description stand on a 2px ink rule, and the register or form follows on paper below, with no box.
 * Used by every settings tab, `/admin` and `/leave`, for registers and create forms alike.
 */
export function RuledSection({
  id,
  title,
  description,
  aside,
  level = 2,
  className,
  children,
}: {
  /** The heading's id; the section is labelled by it. */
  id: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Printed at the right end of the heading line, e.g. a back link. */
  aside?: React.ReactNode;
  level?: 2 | 3;
  className?: string;
  children: React.ReactNode;
}) {
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <section aria-labelledby={id} className={cn("flex flex-col", className)}>
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-b-2 border-rule-strong pb-2.5">
        <div className="flex min-w-0 flex-col gap-1">
          <Heading id={id} className={level === 2 ? "text-lg leading-tight font-bold" : "text-[0.9375rem] leading-tight font-bold"}>
            {title}
          </Heading>
          {description && <p className="text-sm text-muted-foreground">{description}</p>}
        </div>
        {aside}
      </div>
      {children}
    </section>
  );
}

/**
 * The closing line of a ruled form: the form's error (if any) at left, its one primary action at right,
 * like Today's Submit plan closing a project section.
 */
export function FormClose({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("flex flex-wrap items-center justify-end gap-x-4 gap-y-3 pt-6", className)}>{children}</div>;
}
