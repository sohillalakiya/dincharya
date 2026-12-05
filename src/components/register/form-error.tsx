import { cn } from "@/lib/utils";

/**
 * A form's or row's last error, kept on screen as an alert (the error toast shows it too, but fades).
 * Red ink beside a red margin rule: red is never a fill (DESIGN.md).
 */
export function FormError({ error, className }: { error: string | null; className?: string }) {
  if (!error) return null;
  return (
    <p role="alert" className={cn("border-l-2 border-destructive py-1 pl-3 text-sm text-destructive", className)}>
      {error}
    </p>
  );
}
