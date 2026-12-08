"use client";

import { useEffect, useRef, useState } from "react";
import { ClockIcon } from "lucide-react";
import { formatClock, formatTime } from "@/lib/format";
import { cn } from "@/lib/utils";

/**
 * The leaf's "Now" time. It starts from the server's `now`, so the first render matches the HTML, then
 * keeps itself current while the page stays open.
 */
export function LeafNow({ initial, timeZone, className }: { initial: string; timeZone: string; className?: string }) {
  const [now, setNow] = useState(() => new Date(initial));

  useEffect(() => {
    const tick = () => setNow(new Date());
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <time dateTime={now.toISOString()} className={className}>
      {formatTime(now, timeZone)}
    </time>
  );
}

/**
 * The small live clock beside Today's date (user's call, 2026-12-08), in the workspace's timezone. Like
 * `LeafNow` it starts from the server's `now`; it ticks every second, so the first client render's
 * seconds may differ from the HTML, which `suppressHydrationWarning` allows.
 */
export function LiveClock({ initial, timeZone, className }: { initial: string; timeZone: string; className?: string }) {
  const [now, setNow] = useState(() => new Date(initial));

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className={cn("inline-flex items-center gap-1.5 text-sm text-muted-foreground tabular-nums", className)}>
      <ClockIcon aria-hidden="true" className="size-3.5" />
      <time dateTime={now.toISOString()} suppressHydrationWarning aria-label="Current time">
        {formatClock(now, timeZone)}
      </time>
    </span>
  );
}

/**
 * A leaf status line that settles like an ink stamp when its value changes, for example when a plan is
 * submitted and the page refreshes. The first render never animates.
 */
export function LeafStamp({ value, className, children }: { value: string; className?: string; children: React.ReactNode }) {
  const previous = useRef(value);
  const [stamped, setStamped] = useState(false);

  useEffect(() => {
    if (previous.current === value) return;
    previous.current = value;
    setStamped(false);
    const frame = window.requestAnimationFrame(() => setStamped(true));
    return () => window.cancelAnimationFrame(frame);
  }, [value]);

  return <span className={cn(className, stamped && "leaf-stamp")}>{children}</span>;
}
