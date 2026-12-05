import { cn } from "@/lib/utils";

/** A form's or row's last error, kept on screen as an alert (the error toast shows it too, but fades). */
export function FormError({ error, className }: { error: string | null; className?: string }) {
  if (!error) return null;
  return (
    <p role="alert" className={cn("rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive", className)}>
      {error}
    </p>
  );
}
