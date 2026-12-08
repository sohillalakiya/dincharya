"use client";

import {
  ChevronDownIcon,
  FolderKanbanIcon,
  KeyRoundIcon,
  LogOutIcon,
  MonitorIcon,
  MoonIcon,
  PlaneIcon,
  SettingsIcon,
  ShieldIcon,
  SunIcon,
  UserIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useState } from "react";
import { toast } from "sonner";
import { useVisitCounter } from "@/components/back-button";
import { NotificationBell } from "@/components/bell/bell";
import { Logo } from "@/components/logo";
import { SaveProgress } from "@/components/save-progress";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import type { SwitcherWorkspace } from "@/server/queries/switcher";

export type HeaderUser = { name: string; email: string; isSuperAdmin: boolean };

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase() || "?";
}

/**
 * The header on every app page. Both menus are real menus (Base UI): they close on an outside click,
 * on Escape and after a choice, and they are keyboard navigable.
 */
export function AppHeader({ switcher, user }: { switcher: SwitcherWorkspace[]; user: HeaderUser }) {
  const pathname = usePathname();
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogOut() {
    setLoggingOut(true);
    try {
      const { error } = await authClient.signOut();
      if (error) throw error;
    } catch {
      setLoggingOut(false);
      toast.error("Could not log out. Try again.");
      return;
    }
    // A full page load rather than a client navigation: one request instead of push plus refresh,
    // and it drops every page this person had cached in the browser. `replace`, so Back doesn't
    // return to a signed-in page.
    window.location.replace("/login");
  }

  useVisitCounter();
  const { theme, setTheme } = useTheme();
  const current = switcher.find(({ workspace }) => pathname.startsWith(`/w/${workspace.slug}/`) || pathname === `/w/${workspace.slug}`);
  // The Settings link on the bar: the workspace you are in, if you manage it; elsewhere (Today, My
  // leave), the one workspace you manage, if there is exactly one. A Super Admin of many uses Admin.
  const managed = switcher.filter((entry) => entry.canManage);
  const settingsFor = current ? (current.canManage ? current : null) : managed.length === 1 ? managed[0] : null;
  const settingsBase = settingsFor ? `/w/${settingsFor.workspace.slug}/settings` : null;
  const inSettings = settingsBase !== null && pathname.startsWith(settingsBase);
  // Full-height items on the indigo bar; the current page carries a saffron underline.
  const navLink = (active: boolean) =>
    cn(
      "flex h-full items-center px-3 text-sm font-semibold transition-colors hover:bg-shell-hover hover:text-shell-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-saffron",
      active ? "text-shell-foreground shadow-[inset_0_-3px_0_var(--saffron)]" : "text-shell-muted",
    );
  // Ghost buttons on the bar hover in the bar's own tint instead of the paper `muted`.
  const onShell = "text-shell-foreground hover:bg-shell-hover hover:text-shell-foreground aria-expanded:bg-shell-hover aria-expanded:text-shell-foreground";

  return (
    <header className="sticky top-0 z-30 bg-shell text-shell-foreground">
      <div className="mx-auto flex h-14 w-full max-w-[90rem] items-center justify-between gap-2 px-4 sm:px-6">
        <div className="flex h-full min-w-0 items-center gap-1 sm:gap-4">
          <Logo href="/today" tone="shell" compact className="mr-1 shrink-0 sm:mr-2" />

          <nav aria-label="Main" className="hidden h-full items-stretch sm:flex">
            <Link href="/today" className={navLink(pathname === "/today")} aria-current={pathname === "/today" ? "page" : undefined}>
              Today
            </Link>
          </nav>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="ghost"
                  className={cn("min-w-0 max-w-40 border-white/35 sm:max-w-56 font-semibold hover:border-white/60", onShell)}
                  aria-label="Switch workspace"
                />
              }
            >
              <span className="truncate">{current ? current.workspace.name : "Switch workspace"}</span>
              <ChevronDownIcon data-icon="inline-end" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-72" aria-label="Switch workspace">
              {switcher.length === 0 && (
                <p className="px-2 py-1.5 text-sm text-muted-foreground">No workspaces yet.</p>
              )}
              {switcher.map(({ workspace, projects, canManage }, index) => (
                <DropdownMenuGroup key={workspace.id}>
                  {index > 0 && <DropdownMenuSeparator />}
                  <DropdownMenuLabel className="flex items-center justify-between">
                    <span className="truncate">{workspace.name}</span>
                  </DropdownMenuLabel>
                  {projects.map((project) => (
                    <DropdownMenuItem key={project.id} render={<Link href={`/w/${workspace.slug}/p/${project.key}`} />}>
                      <FolderKanbanIcon />
                      <span className="truncate">
                        {project.name} ({project.key})
                      </span>
                      {project.archivedAt !== null && <span className="ml-auto text-xs text-muted-foreground">archived</span>}
                    </DropdownMenuItem>
                  ))}
                  {projects.length === 0 && <p className="px-2 py-1.5 text-sm text-muted-foreground">No projects.</p>}
                  {canManage && (
                    <DropdownMenuItem
                      render={<Link href={`/w/${workspace.slug}/settings/users`} aria-label={`${workspace.name} settings`} />}
                    >
                      <SettingsIcon />
                      Settings
                    </DropdownMenuItem>
                  )}
                </DropdownMenuGroup>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {settingsBase && settingsFor && (
            <Link
              href={`${settingsBase}/users`}
              className={cn(navLink(inSettings), "gap-1.5 px-2 sm:px-3")}
              aria-current={inSettings ? "page" : undefined}
              aria-label={`${settingsFor.workspace.name} settings`}
            >
              <SettingsIcon className="size-4" aria-hidden="true" />
              <span className="hidden md:inline">Settings</span>
            </Link>
          )}
        </div>

        <div className="flex h-full shrink-0 items-center gap-1">
          {user.isSuperAdmin && (
            <Link
              href="/admin"
              className={cn(navLink(pathname.startsWith("/admin")), "gap-1.5")}
              aria-current={pathname.startsWith("/admin") ? "page" : undefined}
            >
              <ShieldIcon className="size-4" aria-hidden="true" />
              Admin
            </Link>
          )}
          <NotificationBell className={onShell} />

          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button variant="ghost" className={cn("gap-2 px-1.5", onShell)} aria-label="Account" />}
            >
              <span
                aria-hidden="true"
                className="flex size-7 items-center justify-center rounded-full bg-saffron text-xs font-extrabold text-saffron-foreground"
              >
                {initials(user.name)}
              </span>
              <span className="hidden max-w-32 truncate text-sm md:inline">{user.name}</span>
              <ChevronDownIcon aria-hidden="true" className="hidden md:block" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-60">
              <DropdownMenuGroup>
                <DropdownMenuLabel className="font-normal">
                  <p className="truncate text-sm font-medium text-foreground">{user.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{user.email}</p>
                </DropdownMenuLabel>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem render={<Link href="/profile" />}>
                <UserIcon />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem render={<Link href="/leave" />}>
                <PlaneIcon />
                My leave
              </DropdownMenuItem>
              <DropdownMenuItem render={<Link href="/change-password" />}>
                <KeyRoundIcon />
                Change password
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuLabel>Theme</DropdownMenuLabel>
                <DropdownMenuRadioGroup value={theme ?? "system"} onValueChange={(value) => setTheme(String(value))}>
                  <DropdownMenuRadioItem value="light">
                    <SunIcon />
                    Light
                  </DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="dark">
                    <MoonIcon />
                    Dark
                  </DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="system">
                    <MonitorIcon />
                    System
                  </DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              {/* Stays open while it works, so the click shows at once. */}
              <DropdownMenuItem variant="destructive" disabled={loggingOut} closeOnClick={false} onClick={handleLogOut}>
                {loggingOut ? <Spinner /> : <LogOutIcon />}
                {loggingOut ? "Logging out…" : "Log out"}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <SaveProgress />
    </header>
  );
}
