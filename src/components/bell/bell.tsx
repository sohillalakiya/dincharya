"use client";

import {
  Bell as BellIcon,
  CalendarClock,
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
import { useCallback, useEffect, useRef, useState } from "react";
import type { EodDigestPayload } from "@/lib/notifications";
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

export function NotificationBell() {
  const router = useRouter();
  const { data, setData, refresh } = useNotifications();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(e: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  /** Marks one notification read locally at once, then on the server. */
  async function markOneRead(item: NotificationView) {
    if (item.read) return;
    setData((d) => ({
      unreadCount: Math.max(0, d.unreadCount - 1),
      items: d.items.map((i) => (i.id === item.id ? { ...i, read: true } : i)),
    }));
    await markReadAction({ ids: [item.id] });
  }

  async function openItem(item: NotificationView) {
    setOpen(false);
    await markOneRead(item);
    if (item.link) router.push(item.link);
  }

  async function handleMarkAllRead() {
    setData((d) => ({ unreadCount: 0, items: d.items.map((i) => ({ ...i, read: true })) }));
    await markAllReadAction({});
    await refresh();
  }

  const { unreadCount, items } = data;
  const label = unreadCount > 0 ? `Notifications (${unreadCount} unread)` : "Notifications";

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-label={label}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
        className="relative rounded p-1.5 hover:bg-muted"
      >
        <BellIcon className="size-5" aria-hidden />
        {unreadCount > 0 && (
          <span
            data-testid="bell-count"
            className="absolute -right-1 -top-1 min-w-5 rounded-full bg-destructive px-1 text-center text-xs font-semibold leading-5 text-white"
          >
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Notifications"
          className="absolute right-0 z-20 mt-1 w-96 max-w-[calc(100vw-2rem)] rounded-md border bg-background shadow-md"
        >
          <div className="flex items-center justify-between border-b px-3 py-2">
            <h3 className="text-sm font-semibold">Notifications</h3>
            <button
              type="button"
              onClick={handleMarkAllRead}
              disabled={unreadCount === 0}
              className="rounded px-2 py-0.5 text-xs hover:bg-muted disabled:opacity-50"
            >
              Mark all read
            </button>
          </div>

          <ul className="max-h-[28rem] overflow-auto">
            {items.length === 0 && <li className="px-3 py-4 text-sm text-muted-foreground">No notifications yet.</li>}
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
                  className={`border-b px-3 py-2 last:border-b-0 ${item.read ? "" : "bg-muted/50"}`}
                >
                  <div className="flex items-start gap-2">
                    <Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
                    <button type="button" onClick={() => openItem(item)} className="flex-1 text-left">
                      <span className={`block text-sm ${item.read ? "" : "font-medium"}`}>{item.summary}</span>
                      <span className="block text-xs text-muted-foreground">{formatTime(item.createdAt)}</span>
                    </button>
                    {isDigest && (
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        aria-label={isExpanded ? "Hide digest" : "Show digest"}
                        onClick={() => setExpanded(isExpanded ? null : item.id)}
                        className="rounded p-0.5 hover:bg-muted"
                      >
                        {isExpanded ? <ChevronDown className="size-4" /> : <ChevronRight className="size-4" />}
                      </button>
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
        </div>
      )}
    </div>
  );
}
