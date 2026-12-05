import { SunriseIcon } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * The app's mark and name, linking home. The default `/` sends a logged-in user to `/today` and anyone
 * else to `/login`; the app header passes `/today` directly.
 */
export function Logo({ className, href = "/" }: { className?: string; href?: string }) {
  return (
    <Link href={href} className={cn("flex items-center gap-2 rounded-md font-semibold tracking-tight", className)}>
      <span aria-hidden="true" className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <SunriseIcon className="size-4" />
      </span>
      <span>Dinacharya</span>
    </Link>
  );
}
