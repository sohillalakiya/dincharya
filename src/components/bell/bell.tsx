"use client";

import {
  Bell as BellIcon,
  CalendarClock,
  CheckCheck,
  CalendarX,
  ChevronDown,
  ChevronRight,
  CircleCheck,
  ClipboardList,
  MessageSquare,
  OctagonAlert,
  UserPlus,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import type { EodDigestPayload } from "@/lib/notifications";
import { useAction } from "@/lib/use-action";
import { cn } from "@/lib/utils";
import { markAllReadAction, markReadAction } from "@/server/actions/notifications";
import type { NotificationList, NotificationView } from "@/server/queries/notifications";
import { DigestSections } from "./digest-sections";

const POLL_MS = 30_000;

const ICONS: Record<string, typeof BellIcon> = {
  plan_missing: CalendarX,
  plan_reminder: CalendarClock,
  eod_digest: ClipboardList,
  blocker_raised: OctagonAlert,
  blocker_resolved: CircleCheck,
  work_item_assigned: UserPlus,
  work_item_noted: MessageSquare,
};

function formatTime(iso: string): string {
  return new Date(iso).toLocaleString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
}

/**
 * Polls `GET /api/notifications` every 30 seconds while the tab is visible, and once more as soon as
 * it becomes visible again. A hidden tab does not poll, so an idle open tab does not keep the
 * database awake.
 */
function useNotifications() {
  const [data, setData] = useState<NotificationList>({ unreadCount: 0, items: [] });

  const refresh = useCallback(async () => {
    const list = await fetchNotifications();
    if (list) setData(list);
  }, []);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | null = null;
    let cancelled = false;

    function poll() {
      void fetchNotifications().then((list) => {
        if (list && !cancelled) setData(list);
      });
    }
    function start() {
      if (timer === null) timer = setInterval(poll, POLL_MS);
    }
    function stop() {
      if (timer !== null) clearInterval(timer);
      timer = null;
    }
    function onVisibilityChange() {
      if (document.visibilityState === "visible") {
        poll();
        start();
      } else {
        stop();
      }
    }

    poll();
    if (document.visibilityState === "visible") start();
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      cancelled = true;
      stop();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return { data, setData, refresh };
}

/** One `GET /api/notifications`; `null` when it fails (offline, server restarting, logged out), so the caller keeps its last list. */
async function fetchNotifications(): Promise<NotificationList | null> {
  try {
    const res = await fetch("/api/notifications", { cache: "no-store" });
    return res.ok ? ((await res.json()) as NotificationList) : null;
  } catch {
    return null;
  }
}

/**
 * The header's bell: a Base UI popover, so it closes on an outside click and on Escape and returns
 * focus to the bell. The panel keeps `role="dialog"` named "Notifications" (Base UI gives the role;
 * the name is set here) for the specs and screen readers. `className` styles the trigger
 * for the indigo app bar it sits on.
 */
export function NotificationBell({ className }: { className?: string }) {
  const router = useRouter();
  const { data, setData, refresh } = useNotifications();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const { run, submitting } = useAction();

  /** Marks one notification read locally at once, then on the server; resyncs from the server if that fails. */
  async function markOneRead(item: NotificationView) {
    if (item.read) return;
    setData((d) => ({
      unreadCount: Math.max(0, d.unreadCount - 1),
      items: d.items.map((i) => (i.id === item.id ? { ...i, read: true } : i)),
    }));
    const result = await markReadAction({ ids: [item.id] });
    if (!result.ok) await refresh();
  }

  async function openItem(item: NotificationView) {
    setOpen(false);
    await markOneRead(item);
    if (item.link) router.push(item.link);
  }

  async function handleMarkAllRead() {
    // No page refresh: only the bell's own list changes, and it reloads itself below.
    const result = await run(() => markAllReadAction({}), { success: "All notifications marked as read", refresh: false });
    if (!result.ok) return;
    setData((d) => ({ unreadCount: 0, items: d.items.map((i) => ({ ...i, read: true })) }));
    await refresh();
  }

  const { unreadCount, items } = data;
  const label = unreadCount > 0 ? `Notifications (${unreadCount} unread)` : "Notifications";

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger render={<Button variant="ghost" size="icon" aria-label={label} className={cn("relative", className)} />}>
        <BellIcon className="size-5" aria-hidden />
        {unreadCount > 0 && (
          <span
            data-testid="bell-count"
            className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[0.65rem] leading-none font-semibold text-white ring-2 ring-shell dark:text-background"
          >
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </PopoverTrigger>

      <PopoverContent
        aria-label="Notifications"
        align="end"
        sideOffset={8}
        className="w-96 max-w-[calc(100vw-2rem)] gap-0 overflow-hidden rounded-xl p-0 shadow-lg"
      >
        <div className="flex items-center justify-between gap-2 border-b px-4 py-3">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-semibold">Notifications</h2>
            {unreadCount > 0 && (
              <Badge variant="secondary" className="tabular-nums">
                {unreadCount} new
              </Badge>
            )}
          </div>
          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={handleMarkAllRead}
            disabled={unreadCount === 0}
            loading={submitting}
          >
            {!submitting && <CheckCheck aria-hidden />}
            Mark all read
          </Button>
        </div>

        {items.length === 0 ? (
          <Empty className="py-10">
            <EmptyHeader>
              <EmptyTitle>You&apos;re all caught up</EmptyTitle>
              <EmptyDescription>No notifications yet.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <ul className="max-h-[min(28rem,calc(100vh-8rem))] overflow-y-auto overscroll-contain">
            {items.map((item) => {
              const Icon = ICONS[item.type] ?? BellIcon;
              const isDigest = item.type === "eod_digest";
              const isExpanded = expanded === item.id;
              return (
                <li
                  key={item.id}
                  data-testid="notification-item"
                  data-type={item.type}
                  data-read={item.read}
                  className={cn("border-b px-3 py-2.5 transition-colors last:border-b-0", !item.read && "bg-primary/[0.04]")}
                >
                  <div className="flex items-start gap-2.5">
                    <span
                      aria-hidden
                      className={cn(
                        "mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg",
                        item.read ? "bg-muted text-muted-foreground" : "bg-primary/10 text-primary",
                      )}
                    >
                      <Icon className="size-4" />
                    </span>
                    <button
                      type="button"
                      onClick={() => openItem(item)}
                      className="-mx-1 min-w-0 flex-1 rounded-md px-1 text-left outline-none hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                      <span className={cn("block text-sm", item.read ? "text-muted-foreground" : "font-medium text-foreground")}>
                        {item.summary}
                      </span>
                      {item.detail && <span className="line-clamp-2 block text-xs text-muted-foreground">{item.detail}</span>}
                      <span className="block text-xs text-muted-foreground">{formatTime(item.createdAt)}</span>
                    </button>
                    {!item.read && <span aria-hidden className="mt-2 size-2 shrink-0 rounded-full bg-primary" />}
                    {isDigest && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-xs"
                        aria-expanded={isExpanded}
                        aria-label={isExpanded ? "Hide digest" : "Show digest"}
                        onClick={() => setExpanded(isExpanded ? null : item.id)}
                      >
                        {isExpanded ? <ChevronDown /> : <ChevronRight />}
                      </Button>
                    )}
                  </div>
                  {isDigest && isExpanded && (
                    <DigestSections
                      payload={item.payload as EodDigestPayload}
                      onNavigate={() => {
                        setOpen(false);
                        void markOneRead(item);
                      }}
                    />
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </PopoverContent>
    </Popover>
  );
}
