"use client";

import { KanbanSquareIcon, ListTodoIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BackButton } from "@/components/back-button";
import { InkTag } from "@/components/ink-tag";
import { cn } from "@/lib/utils";

/**
 * The bar above every project page (overview, board, work items): where you are (workspace, project)
 * and the project's sections. No heading here: each page keeps its own `<h1>`.
 */
export function ProjectNav({
  wsSlug,
  workspaceName,
  projectKey,
  projectName,
  archived,
}: {
  wsSlug: string;
  workspaceName: string;
  projectKey: string;
  projectName: string;
  archived: boolean;
}) {
  const pathname = usePathname();
  const base = `/w/${wsSlug}/p/${projectKey}`;
  // Without in-app history, Back goes up one level: an item to its list, a section to the project,
  // the project to Today.
  const workItems = `${base}/work-items`;
  const fallback =
    pathname.startsWith(`${workItems}/`) ? workItems : pathname === base ? "/today" : base;
  const links = [
    { href: `${base}/board`, label: "Board", icon: KanbanSquareIcon },
    { href: `${base}/work-items`, label: "Work items", icon: ListTodoIcon },
  ];

  return (
    <div className="border-b bg-background">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-2 py-2 text-sm">
          <BackButton fallback={fallback} />
          <span aria-hidden="true" className="h-4 w-px bg-border" />
          <span className="truncate text-muted-foreground">{workspaceName}</span>
          <span aria-hidden="true" className="text-muted-foreground/60">
            /
          </span>
          <Link
            href={base}
            aria-current={pathname === base ? "page" : undefined}
            className="flex min-w-0 items-center gap-1.5 font-medium hover:underline"
          >
            <span className="truncate">{projectName}</span>
            <span className="font-condensed text-sm font-black tracking-[0.02em] text-muted-foreground">{projectKey}</span>
          </Link>
          {archived && <InkTag>archived</InkTag>}
        </div>

        <nav aria-label="Project" className="-mb-px flex items-center gap-1 self-stretch">
          {links.map(({ href, label, icon: Icon }) => {
            const active = pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-1.5 border-b-2 px-2.5 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:border-border hover:text-foreground",
                )}
              >
                <Icon aria-hidden="true" className="size-4" />
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
