"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { NotificationBell } from "@/components/bell/bell";
import { authClient } from "@/lib/auth-client";
import type { SwitcherWorkspace } from "@/server/queries/switcher";

/** `isSuperAdmin` only shows the Admin link; `/admin` itself checks the permission on the server. */
export function AppHeader({ switcher, isSuperAdmin }: { switcher: SwitcherWorkspace[]; isSuperAdmin: boolean }) {
  const router = useRouter();

  async function handleLogOut() {
    await authClient.signOut();
    router.push("/login");
  }

  return (
    <header className="flex h-12 items-center justify-between border-b px-4">
      <div className="flex items-center gap-4">
        <Link href="/today" className="font-semibold">
          Dinacharya
        </Link>

        <details className="relative">
          <summary className="cursor-pointer list-none rounded px-2 py-1 text-sm hover:bg-muted">
            Switch workspace
          </summary>
          <div className="absolute left-0 z-10 mt-1 max-h-96 w-72 overflow-auto rounded-md border bg-background p-2 shadow-md">
            {switcher.length === 0 && <p className="px-2 py-1 text-sm text-muted-foreground">No workspaces yet.</p>}
            {switcher.map(({ workspace, projects, canManage }) => (
              <div key={workspace.id} className="mb-2 last:mb-0">
                <div className="flex items-center justify-between px-2 py-1">
                  <p className="text-xs font-semibold uppercase text-muted-foreground">{workspace.name}</p>
                  {canManage && (
                    <Link
                      href={`/w/${workspace.slug}/settings`}
                      aria-label={`${workspace.name} settings`}
                      className="rounded px-1.5 text-xs hover:bg-muted"
                    >
                      Settings
                    </Link>
                  )}
                </div>
                <ul>
                  {projects.map((project) => (
                    <li key={project.id}>
                      <Link
                        href={`/w/${workspace.slug}/p/${project.key}`}
                        className="block rounded px-2 py-1 text-sm hover:bg-muted"
                      >
                        {project.name} ({project.key})
                        {project.archivedAt !== null && (
                          <span className="ml-1 text-xs text-muted-foreground">(archived)</span>
                        )}
                      </Link>
                    </li>
                  ))}
                  {projects.length === 0 && <li className="px-2 py-1 text-sm text-muted-foreground">No projects.</li>}
                </ul>
              </div>
            ))}
          </div>
        </details>
      </div>

      <div className="flex items-center gap-2">
        {isSuperAdmin && (
          <Link href="/admin" className="rounded px-2 py-1 text-sm hover:bg-muted">
            Admin
          </Link>
        )}
        <NotificationBell />

        <details className="relative">
          <summary className="cursor-pointer list-none rounded px-2 py-1 text-sm hover:bg-muted">Account</summary>
          <div className="absolute right-0 z-10 mt-1 w-48 rounded-md border bg-background p-1 shadow-md">
            <Link href="/leave" className="block rounded px-2 py-1.5 text-sm hover:bg-muted">
              My leave
            </Link>
            <a href="/change-password" className="block rounded px-2 py-1.5 text-sm hover:bg-muted">
              Change password
            </a>
            <button
              type="button"
              onClick={handleLogOut}
              className="block w-full rounded px-2 py-1.5 text-left text-sm hover:bg-muted"
            >
              Log out
            </button>
          </div>
        </details>
      </div>
    </header>
  );
}
